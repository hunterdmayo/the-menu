---
name: check-menu
description: Check The Menu after changing dinner scheduling, recipe editing, shopping lists, access controls, or the mobile layout. Use for a pre-commit review or when asked to check the menu.
---

Read AGENTS.md. Review the affected code and any uncommitted diff. Use only the sample household.

1. Run `node --check docs/app.js` and `node --test tests/menu.test.cjs` at the repo root. If behavior changed, identify a regression test that would have failed before the fix.
2. For calendar or grocery changes, trace a recipe scheduled twice, one checked ingredient, an extra item and a replacement with Leftovers. Verify which lines reach Copy for Shipt.
3. For UI changes, open docs/index.html locally with both config values empty. Check the flow at 390px and desktop widths when a browser is available. If configured for a real project, use a temporary copy with empty config instead.
4. For data changes, review the policies for anonymous visitors, signed-in nonmembers and both household members. Keep private data out of logs. Do not run migrations against a live project as part of this check.

Report what passed, what you could not run, and any regression with a file, reproduction and suggested fix. Keep the review read-only unless asked for a change.
