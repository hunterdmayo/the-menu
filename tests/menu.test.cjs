const test = require('node:test')
const assert = require('node:assert/strict')
const {
  localDay,
  monday,
  plusDays,
  groceryLines,
  shiptText,
} = require('../docs/menu-core.js')
const names = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
const recipes = [
  { items: ['1 yellow onion', '1 lb chicken breast'] },
  { items: ['4 rolls'] },
]
function example() {
  return {
    days: [0, 0, 'Leftovers', 'Eating out', null, 1, 'Custom'],
    extras: ['Coffee'],
  }
}
test('Austin uses local midnight in summer and winter', () => {
  assert.equal(localDay(new Date('2027-01-04T05:50:00Z')), '2027-01-03')
  assert.equal(localDay(new Date('2027-07-05T05:10:00Z')), '2027-07-05')
})
test('Week starts on Monday across New Year and daylight saving changes', () => {
  assert.equal(monday('2027-01-03'), '2026-12-28')
  assert.equal(monday('2027-01-04'), '2027-01-04')
  assert.equal(plusDays('2027-03-08', 7), '2027-03-15')
  assert.equal(plusDays('2027-11-08', -7), '2027-11-01')
})
test('Custom nights and empty days contribute no groceries', () => {
  assert.deepEqual(
    groceryLines(example(), recipes, names).map((x) => x[2]),
    ['Monday', 'Monday', 'Tuesday', 'Tuesday', 'Saturday', 'Extra'],
  )
})
test('Checkmarks apply to one occurrence of a dinner', () => {
  const items = groceryLines(example(), recipes, names)
  const out = shiptText(items, { [items[0][0]]: true })
  assert.equal(out.match(/1 yellow onion/g).length, 1)
  assert.equal(out.match(/1 lb chicken breast/g).length, 2)
  assert.match(out, /Coffee/)
})
test('Replacing Monday with leftovers keeps Tuesday and extras', () => {
  const state = example()
  const original = groceryLines(state, recipes, names)
  state.days[0] = 'Leftovers'
  const out = shiptText(groceryLines(state, recipes, names), {
    [original[0][0]]: true,
  })
  assert.deepEqual(out.split('\n').slice(2), [
    '- 1 yellow onion',
    '- 1 lb chicken breast',
    '- 4 rolls',
    '- Coffee',
  ])
})
test('No empty grocery prompt when everything is checked', () => {
  const items = groceryLines(example(), recipes, names)
  assert.equal(
    shiptText(items, Object.fromEntries(items.map(([k]) => [k, true]))),
    '',
  )
})

const { parseDot, dotPrompt } = require('../docs/menu-core.js')
const fromDot = {
  name: 'Pasta & peas',
  minutes: 25,
  servings: 3,
  ingredients: ['1½ cups frozen peas', '8 oz pasta', '1 tbsp butter'],
  instructions: ['Boil pasta.', 'Add peas and butter.'],
}
test('The prompt example and a fenced Dot response fill an editable recipe', () => {
  assert.equal(parseDot(dotPrompt.match(/\{[\s\S]+?\}/)[0]).mins, 30)
  const draft = parseDot('```json\n' + JSON.stringify(fromDot) + '\n```')
  assert.deepEqual(draft, {
    title: fromDot.name,
    mins: 25,
    serves: 3,
    ingredients: fromDot.ingredients.join('\n'),
    steps: fromDot.instructions.join('\n'),
  })
  const lines = groceryLines(
    { days: [0], extras: [] },
    [{ items: draft.ingredients.split('\n') }],
    names,
  )
  assert.deepEqual(
    shiptText(lines, {}).split('\n').slice(2),
    fromDot.ingredients.map((item) => '- ' + item),
  )
})
test('Unknown time and ambiguous servings stay blank for review', () => {
  const draft = parseDot(
    JSON.stringify({ ...fromDot, minutes: null, servings: '3–4' }),
  )
  assert.equal(draft.mins, '')
  assert.equal(draft.serves, '')
})
test('Reject links, partial recipes, invalid JSON and non-text items', () => {
  for (const input of [
    '',
    'https://example.org/',
    '{',
    '[]',
    '{}',
    JSON.stringify({ ...fromDot, instructions: [] }),
    JSON.stringify({ ...fromDot, ingredients: [{ name: 'peas' }] }),
  ])
    assert.throws(() => parseDot(input))
})
