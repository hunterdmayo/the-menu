-- The Menu | Supabase schema v1 | one shared kitchen
-- Run once in the SQL Editor of a new Supabase project. The transaction
-- stops on a name conflict. It does not replace tables or add sample data.
-- After setup, follow the commented access instructions at the end.
begin;

-- Only the project administrator assigns the two seats. This schema stays
-- outside the Data API. Authenticated users can see only their own seat.
create schema menu_private;
revoke all on schema menu_private from public, anon, authenticated;
grant usage on schema menu_private to authenticated;

create table menu_private.members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  seat smallint not null unique check (seat in (1, 2))
);
alter table menu_private.members enable row level security;
revoke all on menu_private.members from public, anon, authenticated;
grant select on menu_private.members to authenticated;
create policy see_own_seat on menu_private.members for select to authenticated
  using (user_id = (select auth.uid()));

-- 1. Recipe cards. Keep amounts, units and preparation in each original
-- ingredient line. JavaScript receives ingredients as an array of strings.
create table public.recipes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (name ~ '[^[:space:]]'),
  total_minutes integer not null check (total_minutes between 1 and 1440),
  servings integer check (servings > 0),
  ingredients text[] not null check (
    cardinality(ingredients) > 0 and array_ndims(ingredients) = 1
    and array_lower(ingredients, 1) = 1
    and array_position(ingredients, null::text) is null
    and array_position(ingredients, '') is null
  ),
  instructions text not null check (instructions ~ '[^[:space:]]'),
  icon text not null default 'pot'
    check (icon in ('taco','pasta','fish','pot','pizza','plate','out')),
  photo_path text,  -- optional object path in a future private Storage bucket
  archived boolean not null default false, -- hide from picker, preserve old dinners
  created_at timestamptz not null default now()
);

-- 2. One dinner per local calendar date. Delete the row to clear a night.
-- A recipe can occur on any number of dates. A planned recipe must be
-- unscheduled or replaced before it can be permanently deleted.
create table public.meal_plan (
  meal_date date primary key,
  recipe_id uuid references public.recipes(id) on delete restrict,
  custom_meal text check (custom_meal ~ '[^[:space:]]'),
  checked_lines integer[] not null default '{}',
  constraint one_dinner check (num_nonnulls(recipe_id, custom_meal) = 1),
  constraint valid_checks check (
    cardinality(checked_lines) = 0 or
    (recipe_id is not null and array_ndims(checked_lines) = 1
     and array_position(checked_lines, null::integer) is null
     and 0 <= all(checked_lines))
  )
);
create index meal_plan_recipe_idx on public.meal_plan(recipe_id);

-- 3. User-added items belong to a Monday-Sunday week independently of meals.
create table public.grocery_extras (
  id uuid primary key default gen_random_uuid(),
  week_start date not null check (extract(isodow from week_start) = 1),
  item text not null check (item ~ '[^[:space:]]'),
  checked boolean not null default false,
  created_at timestamptz not null default now()
);
create index grocery_extras_week_idx on public.grocery_extras(week_start);

-- checked_lines uses ZERO-based JavaScript indices. Reset only the affected
-- dinner when switching recipes. Reject out-of-range checkboxes.
create function menu_private.validate_checks()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  line_count integer;
begin
  if tg_op = 'UPDATE' then
    if new.recipe_id is distinct from old.recipe_id then
      new.checked_lines := '{}';
    end if;
  end if;
  if cardinality(new.checked_lines) > 0 then
    select cardinality(r.ingredients) into line_count
      from public.recipes r where r.id = new.recipe_id;
    if line_count is null or line_count <= any(new.checked_lines) then
      raise exception 'Check only existing recipe lines' using errcode = '23514';
    end if;
    new.checked_lines := array(
      select distinct n from unnest(new.checked_lines) as u(n) order by n
    );
  end if;
  return new;
end;
$$;
create trigger validate_meal_checks before insert or update on public.meal_plan
  for each row execute function menu_private.validate_checks();

-- An ingredient edit can change what line 0 means. Reset affected checkboxes
-- on all dates using this recipe. Name or method edits preserve them.
create function menu_private.reset_checks()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  update public.meal_plan set checked_lines = '{}'
    where recipe_id = new.id and cardinality(checked_lines) > 0;
  return new;
end;
$$;
create trigger reset_recipe_checks after update of ingredients on public.recipes
  for each row when (old.ingredients is distinct from new.ingredients)
  execute function menu_private.reset_checks();
revoke execute on function menu_private.validate_checks(),
  menu_private.reset_checks() from public, anon, authenticated;

-- Supabase access. Both members can maintain all three shared tables.
-- An authenticated account with no seat cannot read or change household data.
alter table public.recipes enable row level security;
alter table public.meal_plan enable row level security;
alter table public.grocery_extras enable row level security;

revoke all on public.recipes, public.meal_plan, public.grocery_extras
  from public, anon, authenticated;
grant select, insert, update, delete
  on public.recipes, public.meal_plan, public.grocery_extras to authenticated;

create policy kitchen_members on public.recipes for all to authenticated
  using (exists (select 1 from menu_private.members where user_id = (select auth.uid())))
  with check (exists (select 1 from menu_private.members where user_id = (select auth.uid())));
create policy kitchen_members on public.meal_plan for all to authenticated
  using (exists (select 1 from menu_private.members where user_id = (select auth.uid())))
  with check (exists (select 1 from menu_private.members where user_id = (select auth.uid())));
create policy kitchen_members on public.grocery_extras for all to authenticated
  using (exists (select 1 from menu_private.members where user_id = (select auth.uid())))
  with check (exists (select 1 from menu_private.members where user_id = (select auth.uid())));

commit;

-- NEXT | Access starts closed. Create the two accounts in Supabase Auth.
-- In a separate SQL Editor query, replace the placeholders with their User
-- UIDs, remove the leading comment markers and run the following INSERT.
-- Keep the populated query private.
--
-- insert into menu_private.members (seat, user_id) values
--   (1, 'FIRST_AUTH_USER_UUID'),
--   (2, 'SECOND_AUTH_USER_UUID');
--
-- Verify from the SQL Editor:
-- select seat, user_id from menu_private.members order by seat;
-- Test the app using signed-in sessions. The SQL Editor owner bypasses RLS.
--
-- APP | Use the publishable key with Supabase Auth. Keep secret keys out of
-- GitHub, widgets and the browser. Store dates as Austin-local YYYY-MM-DD.
-- Read meal_plan for [Monday, next Monday), embedding recipes by recipe_id.
-- Filter archived = false in the picker only. Keep archived recipes visible
-- when loading existing calendar entries.
-- Upsert on meal_date, always sending both recipe_id and custom_meal with
-- the unused one explicitly null. A custom label contributes no ingredients.
-- Use recipe.ingredients.filter((_, i) => !meal.checked_lines.includes(i)).
-- Append unchecked grocery_extras for the Monday in question.
-- For concurrent edits, update checks only if meal_date, recipe_id and the
-- previous checked_lines still match. If zero rows match, reload and reapply
-- the intended change only after verifying the meal and line are unchanged.
