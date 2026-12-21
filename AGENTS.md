# Working on The Menu

The Menu is a shared dinner planner for one household. Use plain JavaScript, HTML and CSS in docs/. GitHub Pages serves that folder directly. There is no build or application server.

- Keep the Cookbook design, Blue Willow colors and smiling tomato. Test at a phone width.
- Use America/Chicago calendar dates. Monday starts each week. A missing row means unplanned.
- Preserve ingredient lines and quantities in the Shipt text. Checkmarks apply to one dinner. Keep unrelated weekly extras when a meal changes.
- Use the browser publishable key and the signed-in user's session. Never put credentials, real household data or filled-in membership SQL in Git. Keep row policies in force.
- Put database changes for existing installs in a new numbered SQL file under db/.
- Run node --test tests/menu.test.cjs and node --check docs/app.js after changes. Use the check-menu skill for a focused review.
