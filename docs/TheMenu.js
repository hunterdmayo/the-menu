// The Menu · Large Scriptable widget. Copy from the site's iPhone setup.
// Only public configuration goes here. Your personal key belongs in Keychain.
const site = '__SITE__'
const origin = '__DATABASE__'
const publishable = '__PUBLISHABLE__'
const keyName = 'the-menu.week.' + origin.split('.')[0].slice(8)
const setup = site + '#widget'
const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

async function readWeek(key) {
  if (!/^[a-f0-9]{64}$/.test(key)) return null
  const request = new Request(origin + '/rest/v1/rpc/menu_widget_week')
  request.method = 'POST'
  request.timeoutInterval = 10
  request.headers = { apikey: publishable, 'Content-Type': 'application/json' }
  request.body = JSON.stringify({ p_key: key })
  const text = await request.loadString()
  if (request.response.statusCode !== 200) throw new Error('Unavailable')
  const week = text ? JSON.parse(text) : null
  if (week && (!Array.isArray(week.days) || week.days.length !== 7))
    throw new Error('Incomplete week')
  return week
}

async function promptKey() {
  const alert = new Alert()
  alert.title = 'Connect The Menu'
  alert.message = 'Paste your widget key from The Menu’s iPhone setup.'
  alert.addSecureTextField('Widget key', '')
  alert.addAction('Connect')
  alert.addCancelAction('Cancel')
  if ((await alert.presentAlert()) < 0) return ''
  return alert.textFieldValue(0).trim()
}

function label(stack, text, font, color) {
  const line = stack.addText(text)
  line.font = font
  line.textColor = new Color(color)
  line.lineLimit = 1
  line.minimumScaleFactor = 0.74
  return line
}

function draw(week, message) {
  const widget = new ListWidget()
  widget.backgroundColor = new Color('#163F70')
  widget.setPadding(15, 17, 17, 17)
  widget.refreshAfterDate = new Date(Date.now() + 20 * 60 * 1000)
  widget.url = week ? site : setup
  const heading = widget.addStack()
  heading.centerAlignContent()
  label(heading, 'What’s for dinner?', new Font('Georgia-Bold', 21), '#FFFCF4')
  heading.addSpacer(6)
  heading.addSpacer()
  const mark = heading.addImage(Image.fromData(Data.fromBase64String(tomato)))
  mark.imageSize = new Size(33, 33)
  if (!week || message) {
    widget.addSpacer()
    const note = label(widget, message, Font.mediumSystemFont(16), '#FFE08C')
    note.lineLimit = 4
    widget.addSpacer()
    return widget
  }
  widget.addSpacer(5)
  week.days.forEach((day, i) => {
    widget.addSpacer()
    const row = widget.addStack()
    row.centerAlignContent()
    row.url = site + '#dinner=' + day.date
    const today = week.today === day.date
    const dayLabel = row.addStack()
    dayLabel.size = new Size(45, 17)
    label(
      dayLabel,
      days[i],
      Font.boldSystemFont(12),
      today ? '#FFE08C' : '#C8DCF4',
    )
    label(
      row,
      day.title || 'Unplanned',
      today ? Font.boldSystemFont(16) : Font.mediumSystemFont(15),
      today ? '#FFE08C' : day.title ? '#FFFCF4' : '#B9CFE8',
    )
    row.addSpacer()
    widget.addSpacer()
  })
  widget.addSpacer(6)
  const add = widget.addStack()
  add.url = site + '#dot'
  add.backgroundColor = new Color('#EAF2FA')
  add.cornerRadius = 12
  add.setPadding(7, 12, 7, 12)
  add.addSpacer()
  label(add, '+ Add Recipe', Font.boldSystemFont(14), '#163F70')
  add.addSpacer()
  return widget
}

async function main() {
  let week = null
  let message = 'Run The Menu in Scriptable to connect this phone.'
  try {
    let key = Keychain.contains(keyName) ? Keychain.get(keyName) : ''
    if (key) week = await readWeek(key)
    if (!week && !config.runsInWidget) {
      key = await promptKey()
      if (!key) return
      week = await readWeek(key)
      if (week) Keychain.set(keyName, key)
    }
    if (key && !week)
      message =
        'Widget key invalid or disconnected. Open The Menu and reconnect in Scriptable.'
    if (week) message = ''
  } catch {
    message =
      'Couldn’t load dinner. Check your connection and run The Menu again.'
  }
  if (config.runsInWidget && config.widgetFamily !== 'large')
    message = 'Choose the large widget to see all seven dinners.'
  const widget = draw(week, message)
  Script.setWidget(widget)
  if (!config.runsInWidget) await widget.presentLarge()
}

// Embedded to keep the header available without another network request.
const tomato =
  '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'
await main()
Script.complete()
