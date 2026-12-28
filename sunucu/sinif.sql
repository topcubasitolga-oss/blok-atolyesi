create schema if not exists ozel;
revoke all on schema ozel from public, anon, authenticated;

create table ozel.sinif(
  id bigint generated always as identity primary key,
  kod text not null unique, ad text not null, anahtar text not null,
  odev jsonb not null default '[]', acik boolean not null default true,
  acilis timestamptz not null default now(), son timestamptz not null default now());
create table ozel.ogrenci(
  id bigint generated always as identity primary key,
  sinif bigint not null references ozel.sinif on delete cascade,
  takma text not null, anah text not null, resim text, veri jsonb not null default '{}',
  dene int not null default 0, kilit timestamptz,
  acilis timestamptz not null default now(), son timestamptz not null default now(),
  unique(sinif,anah));
create table ozel.oturum(ozet text primary key, ogrenci bigint not null references ozel.ogrenci on delete cascade, acilis timestamptz not null default now());
create index on ozel.oturum(ogrenci);
create table ozel.eser(
  id bigint generated always as identity primary key,
  ogrenci bigint not null references ozel.ogrenci on delete cascade,
  ad text not null, oyun text not null, acilis timestamptz not null default now());
create index on ozel.eser(ogrenci);
alter table ozel.sinif enable row level security;
alter table ozel.ogrenci enable row level security;
alter table ozel.oturum enable row level security;
alter table ozel.eser enable row level security;

create function ozel.ozetle(t text) returns text language sql immutable set search_path='' as $$select encode(sha256(convert_to(t,'UTF8')),'hex')$$;
create function ozel.rast(n int) returns text language sql volatile set search_path='' as $$
  select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789',1+get_byte(extensions.gen_random_bytes(1),0)%31,1),'') from generate_series(1,n)$$;
create function ozel.sade(t text,n int) returns text language sql immutable set search_path='' as $$select left(btrim(regexp_replace(coalesce(t,''),'[[:space:][:cntrl:]<>]+',' ','g')),n)$$;
create function ozel.kucuk(t text) returns text language sql immutable set search_path='' as $$select lower(translate(t,'İI','iı'))$$;
create function ozel.bul(p_kod text,p_anahtar text) returns bigint language plpgsql stable set search_path='' as $$
declare i bigint; begin
  select id into i from ozel.sinif where kod=upper(p_kod) and anahtar=ozel.ozetle(upper(regexp_replace(coalesce(p_anahtar,''),'[^A-Za-z0-9]','','g')));
  if i is null then raise exception 'giris_yok'; end if; return i; end$$;

-- öğretmen sınıf açar; anahtar yalnızca burada bir kez döner, veritabanında özeti durur
create function public.sinif_ac(p_ad text) returns jsonb language plpgsql security definer set search_path='' as $$
declare k text; a text; n text:=ozel.sade(p_ad,40); begin
  if n='' then raise exception 'ad_yok'; end if;
  delete from ozel.sinif where son<now()-interval '1 year';
  if (select count(*) from ozel.sinif where acilis>now()-interval '1 day')>=100 then raise exception 'cok_sinif'; end if;
  a:=ozel.rast(12);
  loop k:=ozel.rast(6); exit when not exists(select 1 from ozel.sinif where kod=k); end loop;
  insert into ozel.sinif(kod,ad,anahtar) values(k,n,ozel.ozetle(a));
  return jsonb_build_object('kod',k,'anahtar',a,'ad',n); end$$;

create function public.sinif_bak(p_kod text) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('ad',ad,'acik',acik) from ozel.sinif where kod=upper(btrim(p_kod))$$;

create function public.sinif_katil(p_kod text,p_takma text,p_resim text) returns jsonb language plpgsql security definer set search_path='' as $$
declare s ozel.sinif; o ozel.ogrenci; t text:=ozel.sade(p_takma,16); j text; begin
  select * into s from ozel.sinif where kod=upper(btrim(p_kod));
  if s.id is null then return jsonb_build_object('hata','kod_yok'); end if;
  if t='' or p_resim is null or p_resim!~'^[a-z]{2,20}$' then return jsonb_build_object('hata','eksik'); end if;
  select * into o from ozel.ogrenci where sinif=s.id and anah=ozel.kucuk(t) for update;
  if o.id is null then
    if not s.acik then return jsonb_build_object('hata','kapali'); end if;
    if (select count(*) from ozel.ogrenci where sinif=s.id)>=60 then return jsonb_build_object('hata','dolu'); end if;
    insert into ozel.ogrenci(sinif,takma,anah,resim) values(s.id,t,ozel.kucuk(t),p_resim) on conflict do nothing returning * into o;
    if o.id is null then return jsonb_build_object('hata','resim'); end if;
  elsif o.kilit>now() then return jsonb_build_object('hata','bekle');
  elsif o.resim is null then update ozel.ogrenci set resim=p_resim,dene=0,kilit=null where id=o.id;
  elsif o.resim<>p_resim then
    update ozel.ogrenci set dene=case when dene>=4 then 0 else dene+1 end,kilit=case when dene>=4 then now()+interval '5 minutes' end where id=o.id;
    return jsonb_build_object('hata','resim');
  else update ozel.ogrenci set dene=0,kilit=null where id=o.id; end if;
  j:=encode(extensions.gen_random_bytes(24),'hex');
  insert into ozel.oturum values(ozel.ozetle(j),o.id);
  delete from ozel.oturum where ogrenci=o.id and ozet not in(select ozet from ozel.oturum where ogrenci=o.id order by acilis desc limit 5);
  update ozel.sinif set son=now() where id=s.id;
  return jsonb_build_object('jeton',j,'id',o.id,'takma',o.takma,'sinif',s.ad,'kod',s.kod,'odev',s.odev,'veri',o.veri); end$$;

create function public.sinif_esitle(p_jeton text,p_veri jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint; s ozel.sinif; begin
  select ogrenci into i from ozel.oturum where ozet=ozel.ozetle(p_jeton);
  if i is null then return jsonb_build_object('hata','yok'); end if;
  if p_veri is not null then
    if jsonb_typeof(p_veri)<>'object' or length(p_veri::text)>40000 then return jsonb_build_object('hata','buyuk'); end if;
    update ozel.ogrenci set veri=p_veri,son=now() where id=i; end if;
  select x.* into s from ozel.sinif x join ozel.ogrenci o on o.sinif=x.id where o.id=i;
  update ozel.sinif set son=now() where id=s.id and son<now()-interval '1 day';
  return jsonb_build_object('odev',s.odev,'sinif',s.ad); end$$;

create function public.sinif_gonder(p_jeton text,p_ad text,p_oyun text) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint; begin
  select ogrenci into i from ozel.oturum where ozet=ozel.ozetle(p_jeton);
  if i is null then return jsonb_build_object('hata','yok'); end if;
  if length(coalesce(p_oyun,'')) not between 10 and 12000 or p_oyun!~'^[A-Za-z0-9_-]+$' then return jsonb_build_object('hata','buyuk'); end if;
  insert into ozel.eser(ogrenci,ad,oyun) values(i,coalesce(nullif(ozel.sade(p_ad,30),''),'Oyun'),p_oyun);
  delete from ozel.eser where ogrenci=i and id not in(select id from ozel.eser where ogrenci=i order by id desc limit 5);
  update ozel.ogrenci set son=now() where id=i;
  return jsonb_build_object('tamam',true); end$$;

create function public.panel_bak(p_kod text,p_anahtar text,p_sonra timestamptz default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.bul(p_kod,p_anahtar); begin
  return (select jsonb_build_object('ad',s.ad,'kod',s.kod,'odev',s.odev,'acik',s.acik,'simdi',now(),
    'liste',coalesce((select jsonb_agg(o.id order by o.id) from ozel.ogrenci o where o.sinif=i),'[]'),
    'ogrenci',coalesce((select jsonb_agg(jsonb_build_object('id',o.id,'takma',o.takma,'veri',o.veri,'son',o.son,'acilis',o.acilis,
      'eser',coalesce((select jsonb_agg(jsonb_build_object('id',e.id,'ad',e.ad,'t',e.acilis) order by e.id desc) from ozel.eser e where e.ogrenci=o.id),'[]')) order by o.id)
      from ozel.ogrenci o where o.sinif=i and (p_sonra is null or o.son>p_sonra)),'[]')) from ozel.sinif s where s.id=i); end$$;

create function public.panel_eser(p_kod text,p_anahtar text,p_id bigint) returns text language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.bul(p_kod,p_anahtar); begin
  return (select e.oyun from ozel.eser e join ozel.ogrenci o on o.id=e.ogrenci where e.id=p_id and o.sinif=i); end$$;

create function public.panel_yap(p_kod text,p_anahtar text,p_is text,p_id bigint default null,p_deger jsonb default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.bul(p_kod,p_anahtar); t text; begin
  if p_is='odev' then
    if jsonb_typeof(p_deger)<>'array' or jsonb_array_length(p_deger)>5 or length(p_deger::text)>300 then raise exception 'gecersiz'; end if;
    update ozel.sinif set odev=p_deger where id=i;
  elsif p_is='acik' then update ozel.sinif set acik=(p_deger#>>'{}')::boolean where id=i;
  elsif p_is='ogrenci_sil' then delete from ozel.ogrenci where id=p_id and sinif=i;
  elsif p_is='resim_sil' then update ozel.ogrenci set resim=null,dene=0,kilit=null,son=now() where id=p_id and sinif=i;
  elsif p_is='takma' then t:=ozel.sade(p_deger#>>'{}',16); if t='' then raise exception 'gecersiz'; end if;
    if exists(select 1 from ozel.ogrenci where sinif=i and anah=ozel.kucuk(t) and id<>p_id) then return jsonb_build_object('hata','var'); end if;
    update ozel.ogrenci set takma=t,anah=ozel.kucuk(t),son=now() where id=p_id and sinif=i;
  elsif p_is='sinif_sil' then delete from ozel.sinif where id=i;
  else raise exception 'gecersiz'; end if;
  return jsonb_build_object('tamam',true); end$$;

revoke execute on all functions in schema ozel from public, anon, authenticated;
do $$declare f text; begin for f in select p.oid::regprocedure::text from pg_proc p where p.pronamespace='public'::regnamespace and (p.proname like 'sinif\_%' or p.proname like 'panel\_%') loop
  execute 'revoke execute on function '||f||' from public, authenticated'; execute 'grant execute on function '||f||' to anon'; end loop; end$$;
