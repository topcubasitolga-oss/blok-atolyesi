-- Kurumların teklif başvuruları. Ana sayfadaki form yalnızca yazar; tablo dışarıdan okunamaz.
create table ozel.teklif(
  id bigint generated always as identity primary key,
  kurum text not null, ad text not null, iletisim text not null, ogrenci text not null default '',
  zaman timestamptz not null default now());
alter table ozel.teklif enable row level security;
create index on ozel.teklif(zaman);

create function public.teklif_gonder(p_kurum text,p_ad text,p_iletisim text,p_ogrenci text default '') returns jsonb language plpgsql security definer set search_path='' as $$
declare k text:=ozel.sade(p_kurum,120); a text:=ozel.sade(p_ad,80); i text:=ozel.sade(p_iletisim,120); o text:=ozel.sade(p_ogrenci,30); begin
  if length(k)<2 or length(a)<2 then raise exception 'eksik'; end if;
  -- e-posta ya da en az yedi rakamlı telefon
  if not (i ~ '^[^@ ]+@[^@ ]+\.[^@ ]+$' or length(regexp_replace(i,'[^0-9]','','g'))>=7) then raise exception 'iletisim'; end if;
  -- aynı başvuru bir gün içinde yinelenirse yeniden yazılmaz
  if exists(select 1 from ozel.teklif t where t.kurum=k and t.iletisim=i and t.zaman>now()-interval '1 day') then return jsonb_build_object('tamam',true); end if;
  -- taşkın koruması: saatte en çok 40 başvuru
  if (select count(*) from ozel.teklif t where t.zaman>now()-interval '1 hour')>=40 then raise exception 'cok'; end if;
  insert into ozel.teklif(kurum,ad,iletisim,ogrenci) values(k,a,i,o);
  return jsonb_build_object('tamam',true); end$$;
revoke execute on function public.teklif_gonder(text,text,text,text) from public, authenticated;
grant execute on function public.teklif_gonder(text,text,text,text) to anon;
