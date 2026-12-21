-- Run once after 01-schema.sql in the same Supabase SQL Editor.
begin;
-- The invoker can only see their own membership through the table policy.
create function public.is_menu_member() returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists(select 1 from menu_private.members where user_id = auth.uid())
$$;
revoke all on function public.is_menu_member() from public, anon, authenticated;
grant execute on function public.is_menu_member() to authenticated;

-- Reject a stale tap if the ingredient list has changed. Serialize changes
-- to one meal so two phones can check different ingredients concurrently.
create function public.set_menu_check(
  p_date date, p_recipe uuid, p_ingredients text[], p_line integer, p_checked boolean
) returns boolean language plpgsql security invoker set search_path = '' as $$
declare present integer[];
begin
  perform 1 from public.recipes where id = p_recipe and ingredients = p_ingredients for share;
  if not found then return false; end if;
  select checked_lines into present from public.meal_plan
    where meal_date = p_date and recipe_id = p_recipe for update;
  if not found or p_checked is null or p_line is null or p_line < 0
      or p_line >= cardinality(p_ingredients) then return false; end if;
  update public.meal_plan set checked_lines =
    case when p_checked then array_append(present,p_line)
         else array_remove(present,p_line) end where meal_date = p_date;
  return found;
end;
$$;
revoke all on function public.set_menu_check(date,uuid,text[],integer,boolean)
  from public, anon, authenticated;
grant execute on function public.set_menu_check(date,uuid,text[],integer,boolean)
  to authenticated;

-- Photos are optional. Only the two seated accounts may read or add them.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('menu-photos','menu-photos',false,6291456,array['image/jpeg','image/png','image/webp']);
create policy menu_photo_read on storage.objects for select to authenticated
  using (bucket_id='menu-photos' and (select public.is_menu_member()));
create policy menu_photo_add on storage.objects for insert to authenticated
  with check (bucket_id='menu-photos' and (select public.is_menu_member()));
commit;
