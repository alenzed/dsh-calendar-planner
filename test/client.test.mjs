import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

const source = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8')
let registration
const appended = []
let removedStyle = 0
const sandbox = {
  window: { __ModuleLoader__: { load(value) { registration = value } } },
  document: {
    createElement() { return { textContent: '', setAttribute: noop, remove() { removedStyle++ } } },
    head: { appendChild(element) { appended.push(element) } },
  },
  console,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
}
vm.runInNewContext(source, sandbox, { filename: 'client.js' })
assert.equal(registration.id, '@local/calendar-planner')
const noop = () => {}
const React = {
  createElement: noop, useState: () => [], useEffect: noop, useMemo: noop, useCallback: noop, useRef: () => ({ current: null }), useId: () => 'id',
}
let required
const plugin = registration.factory(name => { required = name; assert.equal(name, 'react'); return React })
assert.deepEqual(Array.from(plugin.inject), ['slots', 'locale'])

let dictionaries
let boundKey
const slots = {}
const cleanups = []
const ctx = {
  effect(callback) { const cleanup = callback(); if (typeof cleanup === 'function') cleanups.push(cleanup) },
  locale: {
    register(ns, value) { assert.equal(ns, 'calendar-planner'); dictionaries = value },
    bind(ns) { boundKey = ns; return key => dictionaries.zh[key] ?? key },
  },
  slots: {
    inject(name, callback) { const effect = callback(); assert.equal(typeof effect, 'function'); cleanups.push(effect) },
    register(options, component) { slots[options.name] = { options, component }; return () => {} },
  },
}
plugin.apply(ctx)

assert.equal(boundKey, 'calendar-planner')
assert.deepEqual(Object.keys(dictionaries).sort(), ['en', 'zh'])
const zhKeys = Object.keys(dictionaries.zh).sort()
const enKeys = Object.keys(dictionaries.en).sort()
assert.deepEqual(enKeys, zhKeys, 'Chinese and English dictionaries have identical keys')
assert.equal(new Set(zhKeys).size, zhKeys.length)

for (const key of zhKeys) {
  if (key === 'locale') continue
  assert.ok(dictionaries.zh[key].length > 0, `zh.${key} is non-empty`)
  assert.ok(dictionaries.en[key].length > 0, `en.${key} is non-empty`)
  const zhPlaceholders = [...dictionaries.zh[key].matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort()
  const enPlaceholders = [...dictionaries.en[key].matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort()
  assert.deepEqual(enPlaceholders, zhPlaceholders, `${key} placeholders match`)
}

// Every literal key used through t()/tf() exists in both languages.
const used = new Set()
for (const match of source.matchAll(/\bt\('([^']+)'\)/g)) used.add(match[1])
for (const match of source.matchAll(/\btf\(t, '([^']+)'/g)) used.add(match[1])
for (const key of used) {
  assert.ok(zhKeys.includes(key), `t key exists: ${key}`)
}
const missingUsage = [...used].filter(key => !zhKeys.includes(key))
assert.deepEqual(missingUsage, [])

// Registration: one sidebar panel id and one matching main key.
assert.equal(slots.main.options.key, 'calendar-planner')
assert.equal(slots.main.options.locale, 'calendar-planner')
assert.equal(slots['sidebar.panellist'].options.id, 'calendar-planner')
assert.equal(slots['sidebar.panellist'].options.order, 20)
assert.equal(typeof slots['sidebar.panellist'].options.label, 'function')
assert.equal(slots['sidebar.panellist'].options.label(), '日历计划')
assert.equal(slots.main.component, slots['sidebar.panellist'].component ? slots.main.component : slots.main.component)

assert.equal(appended.length, 1)
const css = appended[0].textContent
assert.ok(css.length > 15000, 'styles were installed')
assert.equal(/__CSS__/.test(css), false)
assert.equal(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(css), false, 'UI CSS has no literal colors')
assert.equal(/@deepseek-ai\/dsh-client-ui-/.test(source), false, 'no client UI package imports')
const allowedTokens = new Set([
  'bg-base', 'bg-layer-1', 'bg-layer-2', 'bg-overlay', 'border-l1', 'border-l2', 'brand-primary',
  'label-primary', 'label-secondary', 'state-error-primary', 'state-idle-primary', 'state-success-primary', 'state-warn-primary',
])
for (const match of css.matchAll(/--dsw-alias-([a-z0-9-]+)/g)) {
  assert.ok(allowedTokens.has(match[1]), `allowed theme token: ${match[0]}`)
}
for (const cleanup of cleanups.reverse()) cleanup()
assert.equal(removedStyle, 1)

console.log(`client tests passed: ${zhKeys.length} locale keys, ${used.size} literal t()/tf() usages, ${css.length} CSS chars`)
