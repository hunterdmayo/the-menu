// Pure shared helpers for the browser and offline checks.
function localDay(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const value = (k) => parts.find((p) => p.type === k).value
  return [value('year'), value('month'), value('day')].join('-')
}
function plusDays(iso, count) {
  const d = new Date(iso + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + count)
  return d.toISOString().slice(0, 10)
}
function monday(iso) {
  return plusDays(iso, -((new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7))
}
function groceryLines(week, recipes, dayNames) {
  const rows = []
  week.days.forEach((r, i) => {
    if (typeof r === 'number')
      recipes[r].items.forEach((item, j) =>
        rows.push([i + '-' + r + '-' + j, item, dayNames[i]]),
      )
  })
  week.extras.forEach((v, i) => rows.push(['e' + i, v, 'Extra']))
  return rows
}
function shiptText(lines, skip) {
  const needed = lines.filter(([key]) => !skip[key])
  if (!needed.length) return ''
  return (
    '@Shipt Please build a grocery cart using the quantities below. Combine repeated ingredients when compatible. Flag substitutions for review.\n\n' +
    needed.map(([, item]) => '- ' + item).join('\n')
  )
}
if (typeof module !== 'undefined')
  module.exports = { localDay, plusDays, monday, groceryLines, shiptText }
