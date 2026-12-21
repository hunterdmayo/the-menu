'use strict'

const $ = (s) => document.querySelector(s),
  view = $('#view'),
  modal = $('#modal'),
  side = $('#side')
const logo =
  '<svg viewBox="0 0 64 64" aria-hidden="true" style="stroke:none"><path fill="#E23D28" d="M31 19C16 14 2 22 2 37C2 48 8 55 15 55C19 60 27 62 32 56C38 62 46 60 50 54C58 54 63 46 62 35C61 22 47 14 31 19Z"/><path fill="#345428" d="M31 16C30 9 34 2 40 3C47 4 45 11 41 10C39 10 39 8 41 8C44 6 40 4 37 7Q34 10 35 17C40 12 47 17 54 13Q52 20 44 20Q49 23 48 28Q39 24 35 21Q33 24 25 29Q25 24 28 21Q16 25 12 15Q16 18 22 16Q18 14 19 10Q23 13 31 16Z"/><path d="M8 34Q9 26 19 24Q10 31 9 35Z" fill="#FFF7DB"/><g fill="#FFA887"><ellipse cx="19" cy="43" rx="3.6" ry="2.65"/><ellipse cx="46" cy="43" rx="3.6" ry="2.65"/></g><g fill="#441C15"><circle cx="22" cy="37" r="2.45"/><circle cx="42" cy="37" r="2.45"/></g><path d="M28.5 40C29 45.5 35 45.5 35.5 40" fill="none" stroke="#441C15" stroke-width="2.25" stroke-linecap="round"/></svg>'
const colors = {
  taco: ['#DFEBFC', '#325E9E'],
  pasta: ['#FFE3D7', '#A94F30'],
  fish: ['#D2EEEF', '#20646E'],
  plate: ['#E7E9F9', '#555D92'],
  out: ['#F9EDCC', '#8B5C25'],
  pizza: ['#FFE3D7', '#A94F30'],
  pot: ['#D7EAF6', '#325583'],
}
$('#brand').innerHTML = logo + 'The Menu'
const icons = {
  plan: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2m-8 3h2',
  book: 'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-4-2-10 1v14',
  cart: 'M3 9h18l-2 11H5zM7 9l3-6m7 6-3-6M9 13v3m6-3v3',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  plus: 'M5 12h14M12 5v14',
  close: 'M6 6l12 12M6 18 18 6',
  edit: 'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',
  taco: 'M2 17q1-10 9-10 7 0 9 10zM6 9q-2-5 4-4 3-4 6 1 6-1 5 5 3 5-1 6M8 13h.1m4-3h.1m3 4h.1',
  pasta:
    'M3 12h18q-1 8-9 8t-9-8M5 12q1-7 7-6t7 6M8 12q1-5 4-4t4 4m-4 0q0-3 2-6l6-4M15 8l6-4',
  fish: 'M7 12q7-10 15 0-8 10-15 0zm0 0-5-5v10zM16 8q-3 4 0 8m2-4h.15',
  pot: 'M4 10h16v6q0 4-4 4H8q-4 0-4-4zM2 10h20M4 13H1m19 0h3M5 10q2-5 7-5t7 5M10 5V3h4v2',
  plate:
    'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  out: 'M4 3v6q0 3 3 3t3-3V3M7 3v18m12 0V3q-5 3-5 11h5',
  pizza: 'M4 6q7-6 16 0l-8 16zM5 9q7-5 14 0M10 11h.15m4 2h.15m-3 3h.15',
  copy: 'M8 8h12v13H8zM15 5V3H4v13h1',
}
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  icons[k] +
  '"/></svg>'
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';')
function art(k) {
  let [b, f] = colors[k]
  return (
    '<span class="art" style="--bg:' +
    b +
    ';--fg:' +
    f +
    '">' +
    icon(k) +
    '</span>'
  )
}
const sample = [
  [
    'Chicken fajitas',
    30,
    'taco',
    [
      '1 lb chicken breast',
      '2 bell peppers',
      '1 yellow onion',
      '1 packet fajita seasoning',
      '8 flour tortillas',
    ],
    'Slice the chicken and vegetables. Sauté the chicken with the seasoning until cooked through. Soften the vegetables in the skillet and serve with warm tortillas.',
  ],
  [
    'Spaghetti Bolognese',
    40,
    'pasta',
    ['1 lb ground beef', '1 yellow onion', '1 jar marinara', '12 oz spaghetti'],
    'Brown the beef with chopped onion. Stir in the sauce and simmer while the pasta cooks. Toss together.',
  ],
  [
    'Honey garlic salmon',
    25,
    'fish',
    [
      '4 salmon fillets',
      '2 tbsp honey',
      '2 cloves garlic',
      '2 tbsp soy sauce',
      '1 cup jasmine rice',
    ],
    'Cook the rice. Stir together honey, minced garlic and soy sauce. Brush over salmon and roast until cooked through. Serve with rice.',
  ],
  [
    'Homemade pizza',
    30,
    'pizza',
    [
      '1 ball pizza dough',
      '½ cup pizza sauce',
      '8 oz mozzarella',
      '1 bunch basil',
    ],
    'Stretch the dough. Top with sauce and cheese and bake according to the dough instructions. Finish with basil.',
  ],
  [
    'Sunday pot roast',
    480,
    'pot',
    [
      '3 lb chuck roast',
      '1 yellow onion',
      '4 carrots',
      '1 lb potatoes',
      '2 cups beef stock',
    ],
    'Place the vegetables, beef and stock in a slow cooker. Cook on low until fork tender.',
  ],
  [
    'Korean beef bowls',
    20,
    'pasta',
    [
      '1 lb ground beef',
      '1 cup jasmine rice',
      '2 tbsp soy sauce',
      '2 cloves garlic',
      '1 tbsp brown sugar',
    ],
    'Cook the rice. Brown the beef with minced garlic. Add soy sauce and sugar, then spoon over rice.',
  ],
  [
    'Black bean tacos',
    15,
    'taco',
    ['1 can black beans', '8 flour tortillas', '1 avocado', '1 lime'],
    'Warm the beans and tortillas. Fill with beans, sliced avocado and a squeeze of lime.',
  ],
]
const dayNames = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
const cfg = window.MENU_CONFIG
const demo = cfg?.url === '' && cfg?.publishableKey === ''
let db = null,
  recipes = [],
  weeks = {},
  index = 0,
  page = 0,
  rows = [],
  extraRows = [],
  busy = false,
  ready = false,
  base = monday(localDay())
const emptyWeek = () => ({ days: Array(7).fill(null), extras: [], skip: {} })
const week = () => (weeks[index] ??= emptyWeek())
const iso = (i) => plusDays(base, index * 7 + i)
const date = (i) => new Date(iso(i) + 'T12:00:00')
const list = () => groceryLines(week(), recipes, dayNames)
function range() {
  const a = date(0),
    b = date(6),
    month = (d) => d.toLocaleString('en-US', { month: 'short' })
  return (
    month(a) +
    ' ' +
    a.getDate() +
    ' – ' +
    (a.getMonth() === b.getMonth() ? '' : month(b) + ' ') +
    b.getDate()
  )
}
function meal(i) {
  const r = week().days[i]
  return typeof r === 'number'
    ? recipes[r]
    : r
      ? { name: r, k: r === 'Eating out' ? 'out' : 'plate' }
      : null
}
function status(text, warn = false) {
  const s = $('#status')
  s.textContent = text
  s.className = warn ? 'warn' : ''
}
function showError(err) {
  console.warn('The Menu', err.code || err.name || 'request failed')
  const msg =
    err.ui ||
    'Could not save or refresh. Check your connection and refresh before retrying.'
  if (modal.open) {
    let p = modal.querySelector('.problem')
    if (!p) {
      p = document.createElement('p')
      p.className = 'problem'
      modal.prepend(p)
    }
    p.textContent = msg
    modal.scrollTop = 0
  } else status(msg, true)
}
const problem = (ui) => Object.assign(new Error(ui), { ui })
async function result(request) {
  const { data, error } = await request
  if (error) throw error
  return data
}
function fromRow(r) {
  return {
    id: r.id,
    name: r.name,
    min: r.total_minutes,
    k: r.icon,
    items: r.ingredients,
    steps: r.instructions,
    servings: r.servings,
    archived: r.archived,
    path: r.photo_path,
  }
}
function artFor(r) {
  return r.photo
    ? '<img class="photo" alt="" src="' + esc(r.photo) + '">'
    : art(r.k)
}
async function refresh() {
  if (!demo) {
    const start = iso(0)
    const [cards, plans, extras] = await Promise.all([
      result(db.from('recipes').select('*').order('name').order('id')),
      result(
        db
          .from('meal_plan')
          .select('*')
          .gte('meal_date', start)
          .lt('meal_date', iso(7)),
      ),
      result(
        db
          .from('grocery_extras')
          .select('*')
          .eq('week_start', start)
          .order('created_at'),
      ),
    ])
    const next = cards.map(fromRow),
      state = emptyWeek()
    const photos = next.filter((r) => r.path)
    let photoIssue = false
    if (photos.length) {
      try {
        const links = await result(
          db.storage.from('menu-photos').createSignedUrls(
            photos.map((r) => r.path),
            3600,
          ),
        )
        photos.forEach((r, i) => {
          r.photo = links[i]?.signedUrl
          if (!r.photo) photoIssue = true
        })
      } catch {
        photoIssue = true
      }
    }
    plans.forEach((p) => {
      const i = dayNames.findIndex((_, n) => iso(n) === p.meal_date)
      if (i < 0) return
      if (!p.recipe_id) {
        state.days[i] = p.custom_meal
        return
      }
      const r = next.findIndex((x) => x.id === p.recipe_id)
      if (r < 0) throw problem('Recipe list changed. Please refresh.')
      state.days[i] = r
      p.checked_lines.forEach((j) => {
        state.skip[i + '-' + r + '-' + j] = true
      })
    })
    extras.forEach((e, i) => {
      state.extras.push(e.item)
      state.skip['e' + i] = e.checked
    })
    weeks[index] = state
    recipes = next
    rows = plans
    extraRows = extras
    status(
      photoIssue ? 'Some photos are unavailable. Refresh to try again.' : '',
      photoIssue,
    )
  }
  ready = true
  render()
}
async function run(action) {
  if (busy) return
  busy = true
  for (const p of [view, side, modal, $('nav'), $('footer')]) p.inert = true
  try {
    await action()
  } catch (err) {
    showError(err)
  } finally {
    busy = false
    for (const p of [view, side, modal, $('nav'), $('footer')]) p.inert = false
  }
}
async function changeWeek(target) {
  const old = index
  index = target
  try {
    await refresh()
  } catch (err) {
    index = old
    throw err
  }
}
async function assign(i, v, showPlan = false) {
  if (demo) {
    week().days[i] = v
    Object.keys(week().skip)
      .filter((k) => k.startsWith(i + '-'))
      .forEach((k) => delete week().skip[k])
  } else {
    const d = iso(i),
      old = rows.find((p) => p.meal_date === d)
    const values = {
      recipe_id: typeof v === 'number' ? recipes[v].id : null,
      custom_meal: typeof v === 'string' ? v : null,
    }
    if (old) {
      let op = (
        v === null
          ? db.from('meal_plan').delete()
          : db.from('meal_plan').update(values)
      ).eq('meal_date', d)
      op = old.recipe_id
        ? op.eq('recipe_id', old.recipe_id)
        : op.eq('custom_meal', old.custom_meal)
      if (!(await result(op.select('meal_date'))).length)
        throw problem(
          'Dinner changed on another device. Close this panel and refresh.',
        )
    } else if (v !== null) {
      await result(db.from('meal_plan').insert({ meal_date: d, ...values }))
    }
  }
  modal.close()
  if (showPlan) {
    page = 0
    window.scrollTo(0, 0)
  }
  await refresh()
}
async function markChecked(key, checked) {
  if (demo) week().skip[key] = checked
  else if (key.startsWith('e')) {
    await result(
      db
        .from('grocery_extras')
        .update({ checked })
        .eq('id', extraRows[Number(key.slice(1))].id)
        .select()
        .single(),
    )
  } else {
    const [i, r, j] = key.split('-').map(Number)
    const ok = await result(
      db.rpc('set_menu_check', {
        p_date: iso(i),
        p_recipe: recipes[r].id,
        p_ingredients: recipes[r].items,
        p_line: j,
        p_checked: checked,
      }),
    )
    if (!ok) {
      await refresh()
      throw problem('That dinner changed. Review its ingredients again.')
    }
  }
  await refresh()
}
async function addExtra(item) {
  if (!item) return
  if (demo) week().extras.push(item)
  else
    await result(db.from('grocery_extras').insert({ week_start: iso(0), item }))
  $('#extra').reset()
  await refresh()
}
async function removeExtra(i) {
  if (demo) {
    const w = week()
    w.extras.splice(i, 1)
    for (let k = i; k < w.extras.length; k++)
      w.skip['e' + k] = w.skip['e' + (k + 1)]
    delete w.skip['e' + w.extras.length]
  } else
    await result(db.from('grocery_extras').delete().eq('id', extraRows[i].id))
  await refresh()
}
function controls() {
  return (
    '<div class="tools"><button class="circle" aria-label="Previous week" data-do="prev">' +
    icon('left') +
    '</button><button class="circle" aria-label="Next week" data-do="next">' +
    icon('right') +
    '</button></div>'
  )
}
function button(a, cls, txt) {
  return '<button class="' + cls + '" data-do="' + a + '">' + txt + '</button>'
}
function info(m) {
  return (
    artFor(m) +
    '<span class="name">' +
    esc(m.name) +
    (m.min
      ? '<span class="sub">' +
        (m.min % 60 === 0 ? m.min / 60 + ' hr' : m.min + ' min') +
        '</span>'
      : '') +
    '</span>'
  )
}
function render() {
  document.body.classList.remove('login')
  $('nav').hidden = false
  side.hidden = false
  $('footer').innerHTML = demo
    ? '<span>Preview · Reloading clears changes</span>'
    : button('reload', 'textaction', 'Refresh menu') +
      button('out', 'textaction', 'Sign out')
  if (demo) status('Preview only · Changes stay in this tab until you reload.')

  $('nav').innerHTML = ['Weekly menu', 'Recipes', 'Groceries']
    .map((s, i) =>
      button(
        'page:' + i,
        i === page ? 'active' : '',
        icon(['plan', 'book', 'cart'][i]) + s,
      ),
    )
    .join('')
  const heading = (tag, title, actions) =>
    '<div class="spread heading"><div><div class="eyebrow">' +
    tag +
    '</div><h1>' +
    title +
    '</h1></div>' +
    actions +
    '</div>'
  if (page === 0) {
    view.innerHTML =
      heading('Dinner menu · ' + date(0).getFullYear(), range(), controls()) +
      '<div class="menu week">' +
      dayNames
        .map((d, i) => {
          let m = meal(i),
            id = week().days[i]
          return (
            '<div class="entry' +
            (iso(i) === localDay() ? ' today' : '') +
            '"><div class="day"><small>' +
            d.slice(0, 3) +
            '</small>' +
            date(i).getDate() +
            '</div>' +
            button(
              typeof id === 'number' ? 'recipe:' + id : 'pick:' + i,
              'dish',
              m ? info(m) : '<span class="empty">Choose a dinner</span>',
            ) +
            '<button class="icon" aria-label="Choose dinner for ' +
            d +
            '" data-do="pick:' +
            i +
            '">' +
            icon(m ? 'edit' : 'plus') +
            '</button></div>'
          )
        })
        .join('') +
      '</div>' +
      button('page:2', 'primary wide', icon('cart') + 'Review groceries')
  } else if (page === 1) {
    view.innerHTML =
      heading(
        'Family cookbook',
        'Recipes',
        button('new', 'primary', icon('plus') + 'Add recipe'),
      ) +
      '<input class="search" type="search" aria-label="Search recipes" placeholder="Search by recipe or ingredient"><div class="catalog"></div>'
    if (recipes.some((r) => r.archived))
      view.insertAdjacentHTML(
        'beforeend',
        button('history', 'textaction wide', 'Archived recipes'),
      )
    const showCatalog = (v = '') => {
      $('.catalog').innerHTML =
        recipes
          .map((r, i) =>
            !r.archived &&
            [r.name, ...r.items]
              .join(' ')
              .toLowerCase()
              .includes(v.toLowerCase().trim())
              ? button('recipe:' + i, 'recipe', info(r))
              : '',
          )
          .join('') || '<p>No recipes found.</p>'
    }
    showCatalog()
    $('.search').oninput = (e) => showCatalog(e.target.value)
  } else {
    const a = list(),
      count = a.filter(([key]) => !week().skip[key]).length
    view.innerHTML =
      heading(range(), 'Groceries', controls()) +
      '<p class="note">Check off what you have. Only unchecked items go on the list for Shipt.</p><div id="summary"><span>' +
      count +
      ' of ' +
      a.length +
      ' needed</span>' +
      button('copy', 'primary', icon('copy') + 'Copy for Shipt') +
      '</div><form class="row" id="extra"><input name="item" aria-label="Extra grocery" placeholder="Add milk, coffee, paper towels…" required maxlength="120"><button class="alt">Add</button></form><div class="panel">' +
      (a
        .map(
          ([key, v, d]) =>
            (key.startsWith('e') ? '<div class="row extrarow">' : '') +
            '<label class="check"><input type="checkbox" data-skip="' +
            key +
            '" ' +
            (week().skip[key] ? 'checked' : '') +
            '><span>' +
            esc(v) +
            '</span><small class="sub">' +
            d.slice(0, 3) +
            '</small></label>' +
            (key.startsWith('e')
              ? '<button class="icon" aria-label="Remove extra" data-do="remove:' +
                key.slice(1) +
                '">' +
                icon('close') +
                '</button></div>'
              : ''),
        )
        .join('') ||
        '<p class="note">Plan dinner or add a grocery below.</p>') +
      '</div>'
    $('[data-do=copy]').disabled = !count
    $('#extra').onsubmit = (e) => {
      e.preventDefault()
      const v = e.target.item.value.trim()
      if (v) run(() => addExtra(v))
    }
  }
  if (iso(0) !== monday(localDay()) && page !== 1)
    view.insertAdjacentHTML(
      'beforeend',
      button('today', 'textaction wide', 'Return to this week'),
    )
  const num = week().days.filter((r) => typeof r === 'number').length

  side.innerHTML =
    '<div class="eyebrow">iPhone widget preview</div><div class="widget"><div class="spread"><h2>What’s for dinner?</h2>' +
    logo +
    '</div>' +
    dayNames
      .map(
        (d, i) =>
          '<div class="wday ' +
          (iso(i) === localDay() ? 'current' : '') +
          '"><b>' +
          d.slice(0, 3).toUpperCase() +
          '</b><span>' +
          esc(meal(i)?.name || 'Unplanned') +
          '</span></div>',
      )
      .join('') +
    button('dot', 'widgetAdd', '+ Add Recipe') +
    '</div><p>' +
    range() +
    '</p>' +
    (demo ? '' : button('widget', 'textaction wide', 'Set up iPhone widget')) +
    '<div class="next"><h3>' +
    num +
    ' ' +
    (num === 1 ? 'recipe' : 'recipes') +
    ' this week</h3><p>' +
    (page === 2
      ? 'Copy the unchecked items and paste them into your Shipt chat.'
      : 'Choose a meal to read the recipe. Use the pencil to change dinner.') +
    '</p>' +
    button(
      page === 0 ? 'page:1' : 'page:0',
      'alt wide',
      page === 0 ? 'Browse recipes' : 'Back to weekly menu',
    ) +
    '</div>'
}
function popup(title, body) {
  modal.innerHTML =
    '<div class="spread"><h2>' +
    esc(title) +
    '</h2><button class="circle" data-do="close" aria-label="Close">' +
    icon('close') +
    '</button></div>' +
    body
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function pick(i) {
  popup(
    dayNames[i] + ' dinner',
    '<div class="row">' +
      button('set:' + i + ':L', 'alt', 'Leftovers') +
      button('set:' + i + ':O', 'alt', 'Eating out') +
      button('set:' + i + ':X', 'icon', 'Clear') +
      '</div>' +
      recipes
        .map((r, n) =>
          r.archived ? '' : button('set:' + i + ':' + n, 'choice', info(r)),
        )
        .join('') +
      '<form id="custom" class="row" style="margin-top:16px"><input aria-label="Custom dinner" name="meal" placeholder="Custom dinner" required maxlength="70"><button class="primary">Save</button></form>',
  )
  $('#custom').onsubmit = (e) => {
    e.preventDefault()
    let s = e.target.meal.value.trim()
    if (s) run(() => assign(i, s))
  }
}
function recipe(i) {
  const r = recipes[i]
  popup(
    r.name,
    (r.photo
      ? '<img alt="" class="dialogPhoto" src="' + esc(r.photo) + '">'
      : '') +
      '<div class="row">' +
      art(r.k) +
      r.min +
      ' min' +
      (r.servings ? ' · Serves ' + r.servings : '') +
      '</div><h3 style="margin-top:20px">Ingredients</h3><ul>' +
      r.items.map((x) => '<li>' + esc(x) + '</li>').join('') +
      '</ul><h3>Method</h3><p class="detail">' +
      esc(r.steps) +
      '</p>' +
      (r.archived
        ? ''
        : button('schedule:' + i, 'primary wide', 'Add to ' + range())) +
      button('edit:' + i, 'alt wide', 'Edit recipe') +
      button(
        'archive:' + i,
        'textaction wide',
        r.archived ? 'Restore recipe' : 'Archive recipe',
      ),
  )
}
async function copyValue(target, value, name) {
  try {
    await navigator.clipboard.writeText(value)
    target.textContent = name + ' copied'
  } catch {
    const field = document.createElement('textarea')
    field.readOnly = true
    field.value = value
    field.setAttribute('aria-label', name + ' to copy')
    target.after(field)
    target.textContent = 'Select and copy below'
    target.disabled = true
    field.focus()
    field.select()
  }
}

const dotPanel = `<details id="dot">
  <summary>Paste from Dot</summary>
  <p>Send Dot this prompt with a recipe photo or link. You can reuse the same chat for your next recipe.</p>
  <button class="alt wide" id="copyPrompt">Copy prompt</button>
  <label>Recipe block from Dot<textarea id="dotText" rows="4" spellcheck="false" autocapitalize="off" placeholder="Paste Dot’s answer here"></textarea></label>
  <p id="dotError" role="alert"></p>
  <button id="reviewDot" class="primary wide">Review recipe</button>
</details>
<p id="draftNote" class="note" role="status" hidden></p>`

function setupDot() {
  $('#copyPrompt').onclick = (e) =>
    copyValue(e.currentTarget, dotPrompt, 'Prompt')
  const form = $('#add')
  // Hide the manual form while pasting so a draft cannot be saved by accident.
  $('#dot').ontoggle = (e) => {
    form.hidden = e.target.open
  }
  const input = $('#dotText')
  const review = $('#reviewDot')
  const error = $('#dotError')
  input.oninput = () => {
    error.textContent = ''
    review.textContent =
      input.value.trim() || !navigator.clipboard?.readText
        ? 'Review recipe'
        : 'Paste & review'
  }
  input.oninput()
  review.onclick = async () => {
    let text = input.value.trim()
    if (!text && navigator.clipboard?.readText) {
      try {
        text = await navigator.clipboard.readText()
      } catch {
        error.textContent =
          'Tap the text box, paste the recipe, then tap Review recipe.'
        input.focus()
        return
      }
      if (!input.isConnected || !modal.open) return
    }
    let draft
    try {
      draft = parseDot(text)
    } catch (err) {
      error.textContent = err.message
      return
    }
    const fields = Object.keys(draft).map((name) => form.elements[name])
    if (
      fields.some((field) => field.value !== field.defaultValue) &&
      !confirm('Replace the details you entered with this draft?')
    )
      return
    for (const field of fields) field.value = draft[field.name]
    const notes = [
      'Check quantities and steps against the original before saving.',
    ]
    if (!draft.mins) notes.push('Enter the total time in minutes.')
    if (draft.title.length > 100)
      notes.push('Shorten the name to 100 characters.')
    if (/\[check\]/i.test(Object.values(draft).join(' ')))
      notes.push('Resolve each [check] marker.')
    if (recipes.some((r) => r.name.toLowerCase() === draft.title.toLowerCase()))
      notes.push(
        'A recipe with this name already exists. Saving will add another copy.',
      )
    input.value = text
    input.oninput()
    $('#draftNote').textContent = notes.join(' ')
    $('#draftNote').hidden = false
    $('#dot').open = false
    form.hidden = false
    modal.scrollTop = 0
  }
}

function edit(i) {
  const r = recipes[i]
  popup(
    r ? 'Edit recipe' : 'Add recipe',
    `${r ? '' : dotPanel}<form id="add">
 <label>Recipe name<input name="title" maxlength="100" required value="${esc(r?.name || '')}"></label>
 <div class="row"><label>Minutes<input name="mins" type="number" min="1" max="1440" value="${r?.min || 30}" required></label>
 <label>Servings<input name="serves" type="number" min="1" max="9999" value="${r?.servings || ''}"></label></div>
 <label>Ingredients, one per line<textarea name="ingredients" rows="5" required>${esc(r?.items.join('\n') || '')}</textarea></label>
 <label>Instructions<textarea name="steps" rows="4" required>${esc(r?.steps || '')}</textarea></label>
 <label>Illustration<select name="icon">${Object.keys(colors)
   .map(
     (k) =>
       '<option ' +
       (k === (r?.k || 'pot') ? 'selected' : '') +
       '>' +
       k +
       '</option>',
   )
   .join('')}</select></label>
 ${demo ? '' : '<label>Photo · JPEG, PNG or WebP up to 6 MB<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label>'}
 <button class="wide primary">Save recipe</button></form>`,
  )
  if (!r) setupDot()
  $('#add').onsubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    run(async () => {
      const val = (k) => f.get(k).trim()
      const data = {
        name: val('title'),
        total_minutes: +val('mins'),
        servings: +val('serves') || null,
        ingredients: val('ingredients')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        instructions: val('steps'),
        icon: val('icon'),
      }
      if (!data.name || !data.ingredients.length || !data.instructions)
        throw problem(
          'Enter a name, at least one ingredient and cooking instructions.',
        )
      if (data.name.length > 100)
        throw problem('Shorten the recipe name to 100 characters.')
      if (
        !r &&
        /\[check\]/i.test(
          [data.name, ...data.ingredients, data.instructions].join(' '),
        )
      )
        throw problem(
          'Check the original and replace each [check] marker before saving.',
        )
      let id = r?.id ?? crypto.randomUUID()
      if (demo) {
        if (r) {
          if (JSON.stringify(r.items) !== JSON.stringify(data.ingredients)) {
            for (const w of Object.values(weeks))
              for (const k of Object.keys(w.skip))
                if (k.split('-')[1] === String(i)) delete w.skip[k]
          }
          Object.assign(r, fromRow({ ...data, id, archived: r.archived }))
        } else recipes.push(fromRow({ ...data, id }))
      } else {
        const file = f.get('photo')
        if (file?.size) {
          const ext = {
            'image/jpeg': 'jpg',
            'image/png': 'png',
            'image/webp': 'webp',
          }[file.type]
          if (!ext || file.size > 6291456)
            throw problem('Choose a JPEG, PNG or WebP photo up to 6 MB.')
          data.photo_path = crypto.randomUUID() + '.' + ext
          await result(
            db.storage
              .from('menu-photos')
              .upload(data.photo_path, file, { contentType: file.type }),
          )
        }
        await result(
          (r
            ? db.from('recipes').update(data).eq('id', id)
            : db.from('recipes').insert({ ...data, id })
          )
            .select('id')
            .single(),
        )
      }
      modal.close()
      await refresh()
      const pos = recipes.findIndex((x) => x.id === id)
      if (pos >= 0) recipe(pos)
    })
  }
}
async function archive(i) {
  const r = recipes[i]
  if (demo) r.archived = !r.archived
  else
    await result(
      db
        .from('recipes')
        .update({ archived: !r.archived })
        .eq('id', r.id)
        .select('id')
        .single(),
    )
  modal.close()
  await refresh()
}
async function widgetSetup() {
  const response = await fetch('./TheMenu.js')
  if (!response.ok) throw problem('Could not download the widget. Try again.')
  const script = (await response.text())
    .replace('__SITE__', new URL('.', location.href).href)
    .replace('__DATABASE__', cfg.url)
    .replace('__PUBLISHABLE__', cfg.publishableKey)
  if (!ready) return
  popup(
    'iPhone widget',
    `
    <div id="pairing">
      <h3>1. Add the script</h3>
      <p>In <a href="https://apps.apple.com/us/app/scriptable/id1405459188" target="_blank" rel="noopener noreferrer">Scriptable</a>, tap <b>+</b>, paste the script and name it <b>The Menu</b>. Come back here before running it.</p>
      <button class="primary wide" id="copyScript">Copy script</button>
      <h3>2. Connect this phone</h3>
      <p>Each of you should sign in with your own account. Creating a key replaces your previous key. It can only read this week’s dinner names and dates.</p>
      <div id="keyActions"><button class="alt wide" id="createKey">Create widget key</button></div>
      <h3>3. Put it on your Home Screen</h3>
      <p>Run <b>The Menu</b> in Scriptable and paste the key when prompted. Add a <b>large Scriptable widget</b> to your Home Screen. Touch and hold it, choose <b>Edit Widget</b>, then set <b>Script</b> to <b>The Menu</b>.</p>
      <button class="textaction wide" id="disconnect">Disconnect my widget</button>
    </div>`,
  )
  const actions = $('#keyActions')
  const create = actions.innerHTML
  $('#copyScript').onclick = (e) => copyValue(e.currentTarget, script, 'Script')
  const hex = (bytes) =>
    Array.from(bytes, (x) => x.toString(16).padStart(2, '0')).join('')
  actions.onclick = (e) => {
    if (e.target.id !== 'createKey') return
    run(async () => {
      const key = hex(crypto.getRandomValues(new Uint8Array(32)))
      const hash = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(key),
      )
      await result(
        db.rpc('set_menu_widget_key', { p_hash: hex(new Uint8Array(hash)) }),
      )
      if (!actions.isConnected) return
      actions.innerHTML =
        '<button class="primary wide" id="copyKey">Copy widget key</button><p role="status">Keep this key private. Copy it before closing this window.</p>'
      $('#copyKey').onclick = (ev) => copyValue(ev.currentTarget, key, 'Key')
    })
  }
  $('#disconnect').onclick = () => {
    if (
      !confirm(
        'Disconnect your widget? Your partner’s widget will keep working.',
      )
    )
      return
    run(async () => {
      await result(db.rpc('set_menu_widget_key', { p_hash: null }))
      actions.innerHTML =
        create + '<p role="status">Your widget is disconnected.</p>'
    })
  }
}

modal.addEventListener('close', () => {
  if (!modal.open && $('#pairing')) modal.replaceChildren()
})

function addFromDot() {
  page = 1
  render()
  edit()
  $('#dot').open = true
}

// Widget links contain only a date or action. Resolve them after sign-in.
async function openMenuLink() {
  const hash = location.hash
  if (
    hash !== '#dot' &&
    hash !== '#widget' &&
    !/^#dinner=\d{4}-\d{2}-\d{2}$/.test(hash)
  )
    return
  history.replaceState(null, '', location.pathname + location.search)
  if (hash === '#dot') return addFromDot()
  if (hash === '#widget') return widgetSetup()
  const date = hash.slice(8)
  const day = dayNames.findIndex((_, i) => iso(i) === date)
  const choice = week().days[day]
  if (typeof choice === 'number') recipe(choice)
}

async function copy() {
  const text = shiptText(list(), week().skip)
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    $('#notice').textContent = 'Copied · Paste into your Shipt chat'
    setTimeout(() => ($('#notice').textContent = ''), 3000)
  } catch {
    popup(
      'Copy for Shipt',
      '<p class="note">Select and copy this shopping list.</p><textarea aria-label="Shopping list" readonly rows="12">' +
        esc(text) +
        '</textarea>',
    )
    $('dialog textarea').select()
  }
}
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-do]')
  if (!target || busy) return
  const [a, b, c] = target.dataset.do.split(':'),
    i = Number(b)
  switch (a) {
    case 'widget':
      run(widgetSetup)
      break
    case 'page':
      page = i
      render()
      window.scrollTo(0, 0)
      break
    case 'prev':
    case 'next':
      run(() => changeWeek(index + (a === 'prev' ? -1 : 1)))
      break
    case 'today':
      run(async () => {
        const old = base
        base = monday(localDay())
        try {
          await changeWeek(0)
        } catch (err) {
          base = old
          throw err
        }
      })
      break
    case 'close':
      modal.close()
      break
    case 'pick':
      pick(i)
      break
    case 'recipe':
      recipe(i)
      break
    case 'dot':
      addFromDot()
      break
    case 'new':
      edit()
      break
    case 'edit':
      edit(i)
      break
    case 'archive':
      run(() => archive(i))
      break
    case 'history':
      popup(
        'Archived recipes',
        recipes
          .map((r, n) =>
            r.archived ? button('recipe:' + n, 'choice', info(r)) : '',
          )
          .join(''),
      )
      break
    case 'set':
      run(() =>
        assign(
          i,
          c === 'L'
            ? 'Leftovers'
            : c === 'O'
              ? 'Eating out'
              : c === 'X'
                ? null
                : +c,
        ),
      )
      break
    case 'schedule':
      popup(
        range(),
        dayNames
          .map((d, j) =>
            button(
              'replace:' + j + ':' + i,
              'choice',
              d + ' · ' + esc(meal(j)?.name || 'Unplanned'),
            ),
          )
          .join(''),
      )
      break
    case 'replace':
      run(() => assign(i, +c, true))
      break
    case 'copy':
      copy()
      break
    case 'remove':
      run(() => removeExtra(i))
      break
    case 'reload':
      run(refresh)
      break
    case 'retry':
      run(startSession)
      break
    case 'out':
      run(async () => {
        const { error } = await db.auth.signOut({ scope: 'local' })
        if (error) throw error
        login()
      })
      break
  }
})
document.addEventListener('change', (e) => {
  const k = e.target.dataset.skip
  if (k) {
    const checked = e.target.checked
    e.target.checked = !checked
    run(async () => {
      await markChecked(k, checked)
      $('[data-skip="' + k + '"]')?.focus({ preventScroll: true })
    })
  }
})
function hideMenu() {
  ready = false
  page = 0
  index = 0
  weeks = {}
  recipes = []
  rows = []
  extraRows = []
  modal.close()
  modal.innerHTML = ''
  side.hidden = true
  side.innerHTML = ''
  $('nav').hidden = true
  $('footer').innerHTML = ''
  $('#notice').textContent = ''
  document.body.classList.add('login')
  status('')
}
function login() {
  hideMenu()
  view.innerHTML =
    '<form class="panel" id="login"><div class="eyebrow">Family cookbook</div><h1>Welcome back</h1><label>Email<input type="email" name="email" autocomplete="username" required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><button class="primary wide">Sign in</button><p class="note">Use your household account.</p></form>'
  $('#login').onsubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    run(async () => {
      const { error } = await db.auth.signInWithPassword({
        email: f.get('email').trim(),
        password: f.get('password'),
      })
      if (error)
        throw problem(
          'Could not sign in. Check your email, password and connection.',
        )
      await startSession()
    })
  }
}
async function startSession() {
  hideMenu()
  view.innerHTML = '<p>Opening your menu…</p>'
  try {
    const { data, error } = await db.auth.getSession()
    if (error || !data.session) return login()
    if (!(await result(db.rpc('is_menu_member'))))
      throw problem(
        'This account has no household seat. Check the two user IDs in Supabase.',
      )
    base = monday(localDay())
    await refresh()
  } catch (err) {
    hideMenu()
    view.innerHTML =
      '<div class="panel"><h2>Menu unavailable</h2><p class="note">' +
      esc(err.ui || 'Check your connection and database setup.') +
      '</p>' +
      button('retry', 'primary wide', 'Try again') +
      button('out', 'textaction wide', 'Sign out') +
      '</div>'
  }
  if (ready) await openMenuLink()
}
function boot() {
  if (demo) {
    recipes = sample.map(([name, min, k, items, steps], id) => ({
      id,
      name,
      min,
      k,
      items,
      steps,
    }))
    week().days = [0, 1, 2, 'Leftovers', 'Eating out', null, 4]
    ready = true
    render()
    return
  }
  if (
    !cfg ||
    !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url) ||
    !/^sb_publishable_[\w-]+$/.test(cfg.publishableKey) ||
    !window.supabase
  ) {
    hideMenu()
    view.textContent =
      'Check the Supabase project URL and publishable key in config.js.'
    return
  }
  db = window.supabase.createClient(cfg.url, cfg.publishableKey, {
    auth: { detectSessionInUrl: false },
  })
  db.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') login()
  })
  run(startSession)
  window.addEventListener('hashchange', () => {
    if (!ready || !location.hash) return
    run(async () => {
      modal.close()
      page = 0
      base = monday(localDay())
      await changeWeek(0)
      await openMenuLink()
    })
  })
  document.addEventListener('visibilitychange', () => {
    if (
      document.visibilityState === 'visible' &&
      ready &&
      !modal.open &&
      !document.querySelector('input:focus,textarea:focus') &&
      !$('.search')?.value &&
      !$('#extra input')?.value
    )
      run(refresh)
  })
}
boot()
