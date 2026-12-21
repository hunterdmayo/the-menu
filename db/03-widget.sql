-- Optional, after 02-app.sql. One revocable widget key per household seat.
begin;

create table menu_private.widget_keys (
  user_id uuid primary key references menu_private.members(user_id) on delete cascade,
  key_hash text not null unique check (key_hash ~ '^[0-9a-f]{64}$')
);
alter table menu_private.widget_keys enable row level security;
revoke all on menu_private.widget_keys from public, anon, authenticated;
grant select, insert, update, delete on menu_private.widget_keys to authenticated;
create policy own_widget on menu_private.widget_keys for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (select public.is_menu_member()));

-- The website sends only the digest. Passing null disconnects this account.
create function public.set_menu_widget_key(p_hash text) returns void
language plpgsql security invoker set search_path = '' as $$
begin
  if not public.is_menu_member() then
    raise insufficient_privilege;
  end if;
  if p_hash is null then
    delete from menu_private.widget_keys where user_id = auth.uid();
  else
    insert into menu_private.widget_keys(user_id, key_hash) values(auth.uid(), p_hash)
      on conflict(user_id) do update set key_hash = excluded.key_hash;
  end if;
end;
$$;
revoke all on function public.set_menu_widget_key(text) from public, anon, authenticated;
grant execute on function public.set_menu_widget_key(text) to authenticated;

-- Only this private helper can read the schedule on a widget's behalf.
-- No supplied date, arbitrary query, recipe contents or shopping data.
create function menu_private.widget_schedule(p_key text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'America/Chicago')::date;
  monday date := today - (extract(isodow from today)::int - 1);
begin
  if p_key is null or p_key !~ '^[0-9a-f]{64}$' then return null; end if;
  if not exists (
    select 1 from menu_private.widget_keys
    where key_hash = encode(sha256(convert_to(p_key, 'UTF8')), 'hex')
  ) then return null; end if;
  return (
    select jsonb_build_object('today', today, 'days',
      jsonb_agg(jsonb_build_object(
        'date', monday + d, 'title', coalesce(r.name, m.custom_meal)
      ) order by d))
    from generate_series(0,6) as days(d)
    left join public.meal_plan m on m.meal_date = monday + d
    left join public.recipes r on r.id = m.recipe_id
  );
end;
$$;
revoke all on function menu_private.widget_schedule(text) from public, anon, authenticated;
grant execute on function menu_private.widget_schedule(text) to anon;

-- Parse this reference at creation time so anon needs no schema or table access.
-- Keep VOLATILE so PostgREST accepts POST only. The key travels in the body.
create function public.menu_widget_week(p_key text) returns jsonb
language sql volatile security invoker set search_path = ''
begin atomic
  select menu_private.widget_schedule(p_key);
end;
revoke all on function public.menu_widget_week(text) from public, anon, authenticated;
grant execute on function public.menu_widget_week(text) to anon;
commit;
