-- Projeler: girişli çocuğun projeleri sunucuda durur, girdiği her cihazda açılır.
-- Ses kayıtları gönderilmez. Çocuk başına en çok 60 proje ve 6 MB; tek proje en çok 700 KB.
alter table ozel.sinif add column tek boolean not null default false;   -- sınıfsız, tek kişilik hesap
create table ozel.proje(
  id bigint generated always as identity primary key,
  ogrenci bigint not null references ozel.ogrenci on delete cascade,
  kim text not null, ad text not null, ozet jsonb not null default '{}', veri text not null,
  surum int not null default 1, acilis timestamptz not null default now(), son timestamptz not null default now(),
  unique(ogrenci,kim));
alter table ozel.proje enable row level security;

create function ozel.kimlik(p_jeton text) returns bigint language sql stable set search_path='' as $$
  select ogrenci from ozel.oturum where ozet=ozel.ozetle(p_jeton)$$;

create function public.proje_liste(p_jeton text) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare i bigint:=ozel.kimlik(p_jeton); begin
  if i is null then return jsonb_build_object('hata','yok'); end if;
  return jsonb_build_object('liste',coalesce((select jsonb_agg(jsonb_build_object('kim',kim,'ad',ad,'ozet',ozet,'surum',surum,'t',son) order by son desc) from ozel.proje where ogrenci=i),'[]')); end$$;

create function public.proje_al(p_jeton text,p_kim text) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare i bigint:=ozel.kimlik(p_jeton); begin
  if i is null then return jsonb_build_object('hata','yok'); end if;
  return coalesce((select jsonb_build_object('kim',kim,'ad',ad,'veri',veri,'surum',surum) from ozel.proje where ogrenci=i and kim=p_kim),jsonb_build_object('hata','silinmis')); end$$;

-- p_surum: çocuğun elindeki sürüm (yeni projede 0). Başka cihazda ilerlemişse üstüne yazılmaz, 'eski' döner.
create function public.proje_yaz(p_jeton text,p_kim text,p_ad text,p_ozet jsonb,p_veri text,p_surum int) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.kimlik(p_jeton); q ozel.proje; n text:=coalesce(nullif(ozel.sade(p_ad,30),''),'Projem'); begin
  if i is null then return jsonb_build_object('hata','yok'); end if;
  if p_kim is null or p_kim!~'^[a-z0-9]{8,24}$' or p_ozet is null or jsonb_typeof(p_ozet)<>'object' or length(p_ozet::text)>3000 or coalesce(left(p_veri,1),'')<>'{' then return jsonb_build_object('hata','gecersiz'); end if;
  if length(p_veri)>700000 then return jsonb_build_object('hata','buyuk'); end if;
  perform 1 from ozel.ogrenci where id=i for update;
  select * into q from ozel.proje where ogrenci=i and kim=p_kim;
  if q.id is not null and q.surum<>coalesce(p_surum,0) then return jsonb_build_object('hata','eski','surum',q.surum); end if;
  if q.id is null and coalesce(p_surum,0)>0 then return jsonb_build_object('hata','silinmis'); end if;
  if q.id is null and (select count(*) from ozel.proje where ogrenci=i)>=60 then return jsonb_build_object('hata','dolu'); end if;
  if (select coalesce(sum(length(veri)),0) from ozel.proje where ogrenci=i and kim<>p_kim)+length(p_veri)>6000000 then return jsonb_build_object('hata','dolu'); end if;
  insert into ozel.proje(ogrenci,kim,ad,ozet,veri) values(i,p_kim,n,p_ozet,p_veri)
    on conflict(ogrenci,kim) do update set ad=excluded.ad,ozet=excluded.ozet,veri=excluded.veri,surum=ozel.proje.surum+1,son=now() returning * into q;
  update ozel.ogrenci set son=now() where id=i;
  return jsonb_build_object('surum',q.surum); end$$;

create function public.proje_sil(p_jeton text,p_kim text) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.kimlik(p_jeton); begin
  if i is null then return jsonb_build_object('hata','yok'); end if;
  delete from ozel.proje where ogrenci=i and kim=p_kim; return jsonb_build_object('tamam',true); end$$;

-- sınıfı olmayan çocuk: ad ve e-posta istemeyen hesap; kod burada üretilir, sonraki girişler sinif_katil ile
create function public.hesap_ac(p_takma text,p_resim text) returns jsonb language plpgsql security definer set search_path='' as $$
declare k text; r jsonb; begin
  if ozel.sade(p_takma,16)='' or p_resim is null or p_resim!~'^[a-z]{2,20}$' then return jsonb_build_object('hata','eksik'); end if;
  delete from ozel.sinif where son<now()-interval '1 year';
  if (select count(*) from ozel.sinif where tek and acilis>now()-interval '1 day')>=400 then return jsonb_build_object('hata','cok_hesap'); end if;
  loop k:=ozel.rast(6); exit when not exists(select 1 from ozel.sinif where kod=k); end loop;
  insert into ozel.sinif(kod,ad,anahtar,tek) values(k,'CodePars hesabım',ozel.ozetle(ozel.rast(24)),true);
  r:=public.sinif_katil(k,p_takma,p_resim);
  update ozel.sinif set acik=false where kod=k;   -- başkası bu koda katılamaz
  return r; end$$;
create function public.hesap_sil(p_jeton text) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.kimlik(p_jeton); begin
  delete from ozel.sinif s using ozel.ogrenci o where o.id=i and s.id=o.sinif and s.tek;
  return jsonb_build_object('tamam',found); end$$;

create or replace function public.sinif_bak(p_kod text) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('ad',ad,'acik',acik,'tek',tek) from ozel.sinif where kod=upper(btrim(p_kod))$$;

-- öğretmen: öğrencinin projelerini görür, açar
create function public.panel_projeler(p_kod text,p_anahtar text,p_id bigint) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.bul(p_kod,p_anahtar); begin
  return coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'ad',p.ad,'t',p.son) order by p.son desc) from ozel.proje p join ozel.ogrenci o on o.id=p.ogrenci where o.id=p_id and o.sinif=i),'[]'); end$$;
create function public.panel_proje(p_kod text,p_anahtar text,p_id bigint) returns jsonb language plpgsql security definer set search_path='' as $$
declare i bigint:=ozel.bul(p_kod,p_anahtar); begin
  return (select jsonb_build_object('ad',p.ad,'takma',o.takma,'veri',p.veri) from ozel.proje p join ozel.ogrenci o on o.id=p.ogrenci where p.id=p_id and o.sinif=i); end$$;
-- sınıf açma sınırı kişisel hesapları saymaz
create or replace function public.sinif_ac(p_ad text) returns jsonb language plpgsql security definer set search_path='' as $$
declare k text; a text; n text:=ozel.sade(p_ad,40); begin
  if n='' then raise exception 'ad_yok'; end if;
  delete from ozel.sinif where son<now()-interval '1 year';
  if (select count(*) from ozel.sinif where not tek and acilis>now()-interval '1 day')>=100 then raise exception 'cok_sinif'; end if;
  a:=ozel.rast(12);
  loop k:=ozel.rast(6); exit when not exists(select 1 from ozel.sinif where kod=k); end loop;
  insert into ozel.sinif(kod,ad,anahtar) values(k,n,ozel.ozetle(a));
  return jsonb_build_object('kod',k,'anahtar',a,'ad',n); end$$;

revoke execute on all functions in schema ozel from public, anon, authenticated;
do $$declare f text; begin for f in select p.oid::regprocedure::text from pg_proc p where p.pronamespace='public'::regnamespace and p.proname in('proje_liste','proje_al','proje_yaz','proje_sil','hesap_ac','hesap_sil','sinif_bak','sinif_ac','panel_projeler','panel_proje') loop
  execute 'revoke execute on function '||f||' from public, authenticated'; execute 'grant execute on function '||f||' to anon'; end loop; end$$;
