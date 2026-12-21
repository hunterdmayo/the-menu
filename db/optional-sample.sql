-- The Menu | Optional demo data copied from the approved mockup.
-- Run after TheMenu.sql in the Supabase SQL Editor on an empty project.
-- This loads sample recipes and a fixed example week, December 21-27, 2026.
-- Skip this script to start with your own recipes. No accounts are added.
begin;
do $$
begin
  if exists (select 1 from public.recipes)
     or exists (select 1 from public.meal_plan)
     or exists (select 1 from public.grocery_extras) then
    raise exception 'Demo skipped. The Menu already contains data.';
  end if;
end;
$$;

insert into public.recipes(name, total_minutes, icon, ingredients, instructions)
values
  ('Chicken fajitas', 30, 'taco',
   array['1 lb chicken breast', '2 bell peppers', '1 yellow onion', '1 packet fajita seasoning', '8 flour tortillas'],
   'Slice the chicken and vegetables. Sauté the chicken with the seasoning until cooked through. Soften the vegetables in the skillet and serve with warm tortillas.'),
  ('Spaghetti Bolognese', 40, 'pasta',
   array['1 lb ground beef', '1 yellow onion', '1 jar marinara', '12 oz spaghetti'],
   'Brown the beef with chopped onion. Stir in the sauce and simmer while the pasta cooks. Toss together.'),
  ('Honey garlic salmon', 25, 'fish',
   array['4 salmon fillets', '2 tbsp honey', '2 cloves garlic', '2 tbsp soy sauce', '1 cup jasmine rice'],
   'Cook the rice. Stir together honey, minced garlic and soy sauce. Brush over salmon and roast until cooked through. Serve with rice.'),
  ('Homemade pizza', 30, 'pizza',
   array['1 ball pizza dough', '½ cup pizza sauce', '8 oz mozzarella', '1 bunch basil'],
   'Stretch the dough. Top with sauce and cheese and bake according to the dough instructions. Finish with basil.'),
  ('Sunday pot roast', 480, 'pot',
   array['3 lb chuck roast', '1 yellow onion', '4 carrots', '1 lb potatoes', '2 cups beef stock'],
   'Place the vegetables, beef and stock in a slow cooker. Cook on low until fork tender.'),
  ('Korean beef bowls', 20, 'pasta',
   array['1 lb ground beef', '1 cup jasmine rice', '2 tbsp soy sauce', '2 cloves garlic', '1 tbsp brown sugar'],
   'Cook the rice. Brown the beef with minced garlic. Add soy sauce and sugar, then spoon over rice.'),
  ('Black bean tacos', 15, 'taco',
   array['1 can black beans', '8 flour tortillas', '1 avocado', '1 lime'],
   'Warm the beans and tortillas. Fill with beans, sliced avocado and a squeeze of lime.');

insert into public.meal_plan(meal_date, recipe_id)
select d.meal_date, r.id from (values
  (date '2026-12-21','Chicken fajitas'),
  (date '2026-12-22','Spaghetti Bolognese'),
  (date '2026-12-23','Honey garlic salmon'),
  (date '2026-12-27','Sunday pot roast')
) as d(meal_date, recipe_name)
join public.recipes r on r.name = d.recipe_name;

insert into public.meal_plan(meal_date, custom_meal)
values ('2026-12-24', 'Leftovers'), ('2026-12-25', 'Eating out');
-- Saturday is deliberately left open.
commit;
