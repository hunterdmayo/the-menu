# The Menu 🍅

A shared weeknight cookbook, dinner calendar and grocery list for two people. The static site lives in `docs/`. Supabase provides email/password accounts, PostgreSQL and a private recipe photo bucket. No build step or running app server is needed.

## Preview

Open [docs/index.html](docs/index.html) locally with both values in [config.js](docs/config.js) blank. The sample recipes live only in memory. Pick a dinner for Saturday, open Groceries, check off what you already have and use **Copy for Shipt**. Paste the result into your Shipt chat to review the order. The site never places an order.

For a local HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` from the repository root and visit [localhost](http://127.0.0.1:8000/).

## Connect a household

1. Create a dedicated [Supabase project](https://supabase.com/dashboard). Save the database password in a password manager. Use the public schema for the Data API and leave menu_private outside the exposed schemas.
2. In SQL Editor, run [01-schema.sql](db/01-schema.sql) once, then [02-app.sql](db/02-app.sql) once. If the first script has already run, skip it. The second adds the membership check, ingredient checkbox operation and private photo bucket. For iPhone widgets, run [03-widget.sql](db/03-widget.sql) once after both scripts. Skip [optional-sample.sql](db/optional-sample.sql) unless you want seven example recipes and a December 2026 test week in an empty database.
3. In Authentication, turn off public sign-ups. Under Users, create one confirmed email/password user per household member using addresses you control. Give each user a unique password. These are app users, separate from project administrators.
4. In a private SQL Editor query, copy the commented membership INSERT from the end of 01-schema.sql. Uncomment it and substitute the two Auth user UUIDs. Run it, then run the commented SELECT to verify seats 1 and 2. Keep the populated query out of Git.
5. In the project's Connect dialog, copy the project URL and **publishable** key. Set `url` to the https project origin without a trailing slash and `publishableKey` to the sb_publishable_ value in docs/config.js. This file is public. Never enter a database password, secret key, service_role key or personal access token. The site switches to sign-in mode when configured.
6. On GitHub, open [Settings → Pages](https://github.com/hunterdmayo/the-menu/settings/pages). Choose **Deploy from a branch**, **main**, **/docs**, then **Save**. After deployment the expected address is [The Menu](https://hunterdmayo.github.io/the-menu/). Use that address for the Supabase Auth Site URL. Keep other projects on the same GitHub Pages origin trusted, since browser storage is shared by origin.
7. In two separate browser profiles, sign in as the two members. Add a temporary recipe in one, use **Refresh menu** in the other, schedule it and check two different ingredients. Confirm both changes after refreshing. Confirm signed-out visitors see only the login form. A signed-in user without a seat should see an access message.

## Daily use

- Weeks start Monday in America/Chicago. Tap a dish for its recipe. The pencil changes the scheduled dinner.
- Recipe edits apply to all dates. Changing ingredients clears checkmarks for that recipe. Archive recipes to hide them from the picker while keeping scheduled meals.
- Extra groceries belong to a week. Replacing a meal leaves extras alone. Ingredient lines retain the original quantities for review in Shipt.
- The app refreshes on a return to the tab when no form or search is in progress. Use **Refresh menu** for changes made on another phone. Avoid editing the same recipe simultaneously.
- Photos accept JPEG, PNG and WebP up to 6 MB. Replacing a photo leaves the old object in private storage for manual cleanup.

## Paste from Dot

1. Open [Paste from Dot](https://hunterdmayo.github.io/the-menu/#dot) or **Recipes → Add recipe → Paste from Dot**. Copy the prompt into a ChatGPT conversation with a recipe photo, screenshot or URL. Reuse that chat for future recipes. If Dot can't read the page, send screenshots or text.
2. Copy the returned code block. Tap **+ Add Recipe** on the widget or reopen Paste from Dot. Tap **Paste & review** and allow pasting if asked. You can also paste manually into the box and tap **Review recipe**.
3. Check the original quantities and steps, enter any missing time and correct every `[check]` marker. Choose **Save recipe**. A draft stays in the open dialog until you save or close it.

The browser parses the recipe locally. Only the fields you save go into the cookbook. No ChatGPT account connection, paid API key or website scraping is needed.

## iPhone widget

Each person follows these steps with their own account. Use [iPhone setup](https://hunterdmayo.github.io/the-menu/#widget) or **Set up iPhone widget** under the website preview.

1. Tap **Copy script**. In [Scriptable](https://apps.apple.com/us/app/scriptable/id1405459188), tap **+**, paste and name the script **The Menu**. The site fills in the public settings in [TheMenu.js](docs/TheMenu.js).
2. Back in setup, **Create widget key** and **Copy widget key**. Run the script and paste the key into the secure prompt. Keep the key private. Copying something else afterward clears it from your clipboard.
3. Add a large Scriptable widget to your Home Screen. Touch and hold it, select **Edit Widget** and choose **The Menu** for **Script**.

A dated row opens that day's current recipe or the weekly menu. **+ Add Recipe** opens the signed-in paste screen. The widget requests a refresh after 20 minutes. iOS determines the actual time. Run the script to preview the latest menu.

Scriptable stores a read-only key in Keychain. The database keeps its hash. Each key can fetch only this week's seven dates, meal names and today's date. Website sign-in is required for recipes, groceries and edits. **Disconnect my widget** revokes your key. Creating another key replaces the last one for that account. To update the script, replace its contents from **Copy script** and reuse the saved key.

## Try an agent

Read [AGENTS.md](AGENTS.md) for the project conventions. The [check-menu skill](.agents/skills/check-menu/SKILL.md) runs local checks and a grocery review. In Codex try `$check-menu`. In Claude Code try `/check-menu`. The [menu-reviewer agent](.claude/agents/menu-reviewer.md) can inspect code in Claude Code without editing it.

First exercise — Ask the reviewer “If I schedule the same dinner twice, check off one onion and change only the second dinner to leftovers, what reaches Shipt?” Then run the skill. A checked ingredient from the first dinner stays excluded. No ingredients from the replaced dinner remain, and weekly extras stay on the list.

With Node.js 20 or newer, run the checks directly from the repository root.

```sh
node --check docs/app.js
node --test tests/*.test.cjs
```

## Dependencies

The browser bundle is @supabase/supabase-js 2.120.1, copied from dist/umd/supabase.js with its [MIT license](docs/vendor/SUPABASE-LICENSE.txt). The Fraunces and DM Sans font files include their licenses in docs/fonts. No external script or font host is required.
