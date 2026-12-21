// Simulate Scriptable's API locally. Device layout and iOS refresh timing need an iPhone.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const AsyncFunction = (async () => {}).constructor
const site = 'https://example.invalid/'
const origin = 'https://example.supabase.co'
const source = readFileSync(join(__dirname, '../docs/TheMenu.js'), 'utf8')
  .replace('__SITE__', site)
  .replace('__DATABASE__', origin)
  .replace('__PUBLISHABLE__', 'sb_publishable_example')
const key = 'a'.repeat(64)
const week = {
  today: '2026-12-23',
  days: Array.from({ length: 7 }, (_, i) => ({
    date: '2026-12-' + (21 + i),
    title: ['Pasta', 'Leftovers', 'Soup'][i] || null,
  })),
}

async function simulate({ saved, entered, response, offline }) {
  const lines = [],
    requests = [],
    links = []
  let prompted = false
  class Stack {
    addStack() {
      return new Stack()
    }
    centerAlignContent() {}
    addSpacer() {}
    setPadding() {}
    addImage() {
      return {}
    }
    addText(text) {
      const line = { text }
      lines.push(line)
      return line
    }
    set url(value) {
      links.push(value)
    }
    async presentLarge() {}
  }
  class Font {
    static boldSystemFont() {}
    static mediumSystemFont() {}
  }
  const api = {
    Script: { setWidget() {}, complete() {} },
    config: { runsInWidget: entered === undefined, widgetFamily: 'large' },
    Alert: class {
      addSecureTextField() {}
      addAction() {}
      addCancelAction() {}
      async presentAlert() {
        prompted = true
        return 0
      }
      textFieldValue() {
        return entered
      }
    },
    Request: class {
      constructor(url) {
        this.url = url
        requests.push(this)
      }
      async loadString() {
        if (offline) throw new Error('offline')
        this.response = { statusCode: 200 }
        return JSON.stringify(response)
      }
    },
    Keychain: {
      contains: () => !!saved,
      get: () => saved,
      set: (_, value) => {
        saved = value
      },
    },
    ListWidget: Stack,
    Size: class {},
    Font,
    Color: class {
      constructor(hex) {
        this.hex = hex
      }
    },
    Data: { fromBase64String: (s) => Buffer.from(s, 'base64') },
    Image: { fromData: (data) => data },
  }
  await new AsyncFunction(...Object.keys(api), source)(...Object.values(api))
  return { saved, prompted, requests, lines, links }
}

test('Pair only with a valid key and send it only in the POST body', async () => {
  const run = await simulate({ entered: key, response: week })
  assert.equal(run.saved, key)
  const [request] = run.requests
  assert.equal(request.method, 'POST')
  assert.equal(request.url, origin + '/rest/v1/rpc/menu_widget_week')
  assert.deepEqual(JSON.parse(request.body), { p_key: key })
  assert.deepEqual(request.headers, {
    apikey: 'sb_publishable_example',
    'Content-Type': 'application/json',
  })
  assert.deepEqual(run.links, [
    site,
    ...week.days.map((day) => site + '#dinner=' + day.date),
    site + '#dot',
  ])
  assert.equal(
    run.lines.find((l) => l.text === 'Soup').textColor.hex,
    '#FFE08C',
  )
  assert.equal(run.lines.filter((l) => l.text === 'Unplanned').length, 4)
  assert.equal(
    (await simulate({ entered: key, response: null })).saved,
    undefined,
  )
})

test('Disconnected, offline and unpaired widgets never prompt or display old meals', async () => {
  for (const state of [
    { saved: key, response: null },
    { saved: key, offline: true },
    {},
  ]) {
    const run = await simulate(state)
    assert.equal(run.prompted, false)
    assert.deepEqual(run.links, [site + '#widget'])
    assert.equal(run.lines.length, 2)
  }
})
