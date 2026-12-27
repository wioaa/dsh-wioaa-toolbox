import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const SOURCE = await readFile(new URL('../client.js', import.meta.url), 'utf8')

function loadClient() {
  class Component {
    constructor(props) { this.props = props }
    setState(patch) { this.state = { ...this.state, ...patch } }
  }
  const React = { createElement: () => null, Component, Fragment: Symbol('Fragment') }
  const errors = []
  const styles = []
  const effects = []
  const document = {
    createElement(tag) {
      assert.equal(tag, 'style')
      const node = { textContent: '', attrs: {}, removed: 0, setAttribute(key, value) { this.attrs[key] = value }, remove() { this.removed += 1 } }
      styles.push(node)
      return node
    },
    head: { appendChild(node) { node.appended = true } },
  }
  const sandbox = { console: { error: (...args) => errors.push(args) }, document }
  sandbox.window = sandbox
  sandbox.globalThis = sandbox
  let definition
  sandbox.__ModuleLoader__ = { load(value) { definition = value } }
  vm.runInNewContext(SOURCE, sandbox, { filename: 'client.js' })
  assert.ok(definition, 'client registers with the module loader')
  assert.equal(definition.id, 'dsh-wioaa-toolbox')
  const module = definition.factory((name) => {
    if (name === 'react') return React
    throw new Error('unexpected module: ' + name)
  })
  return { definition, module, internals: module.__dshWioaaToolboxInternals, sandbox, errors, styles, effects, document }
}

function mountRecorder(id) {
  const calls = []
  return {
    calls,
    mount() {
      const record = { id, disposed: 0 }
      calls.push(record)
      return () => { record.disposed += 1 }
    },
    get active() { return calls.filter((record) => record.disposed === 0) },
  }
}

function tool(id, order, recorder) {
  return { id, order, label: id, render: () => id, mountStandalone: () => recorder.mount() }
}

test('without a hub a tool owns exactly one standalone registration and cleans it up', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  const recorder = mountRecorder('tps')
  let notifications = 0
  const unsubscribe = registry.subscribe(() => { notifications += 1 })
  const remove = registry.registerTool(tool('tps', 20, recorder))
  assert.equal(recorder.active.length, 1)
  assert.equal(registry.hasHub(), false)
  assert.deepEqual(Array.from(registry.getSnapshot(), (entry) => entry.id), ['tps'])
  assert.equal(notifications, 1)
  remove()
  remove()
  assert.equal(recorder.calls[0].disposed, 1)
  assert.equal(registry.getSnapshot().length, 0)
  assert.equal(notifications, 2)
  unsubscribe()
})

test('registering a hub withdraws existing and skips future standalone entries', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  const first = mountRecorder('first')
  const second = mountRecorder('second')
  registry.registerTool(tool('first', 10, first))
  assert.equal(first.active.length, 1)
  const stopHub = registry.registerHub('wioaa-toolbox')
  assert.equal(registry.hasHub(), true)
  assert.equal(first.active.length, 0)
  registry.registerTool(tool('second', 20, second))
  assert.equal(second.calls.length, 0)
  assert.deepEqual(Array.from(registry.getSnapshot(), (entry) => entry.id), ['first', 'second'])
  stopHub()
  assert.equal(registry.hasHub(), false)
  assert.equal(first.calls.length, 2)
  assert.equal(first.active.length, 1)
  assert.equal(second.calls.length, 1)
  assert.equal(second.active.length, 1)
})

test('hub cleanup is idempotent and only the last hub restores standalone entries', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  const recorder = mountRecorder('tool')
  registry.registerTool(tool('tool', 0, recorder))
  const stopA = registry.registerHub('a')
  const stopB = registry.registerHub('b')
  assert.equal(recorder.active.length, 0)
  stopA()
  stopA()
  assert.equal(registry.hasHub(), true)
  assert.equal(recorder.calls.length, 1)
  stopB()
  stopB()
  assert.equal(registry.hasHub(), false)
  assert.equal(recorder.calls.length, 2)
  assert.equal(recorder.active.length, 1)
  assert.equal(recorder.calls[0].disposed, 1)
})

test('removing a tool while aggregated never remounts it when the hub leaves', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  const first = mountRecorder('first')
  const second = mountRecorder('second')
  const removeFirst = registry.registerTool(tool('first', 1, first))
  registry.registerTool(tool('second', 2, second))
  const stopHub = registry.registerHub('wioaa-toolbox')
  removeFirst()
  assert.equal(first.calls[0].disposed, 1)
  assert.deepEqual(Array.from(registry.getSnapshot(), (entry) => entry.id), ['second'])
  stopHub()
  assert.equal(first.calls.length, 1)
  assert.equal(second.calls.length, 2)
  assert.deepEqual(Array.from(registry.getSnapshot(), (entry) => entry.id), ['second'])
})

test('snapshot ordering is stable and cached until registration changes', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  const r1 = mountRecorder('one')
  const r2 = mountRecorder('two')
  const r3 = mountRecorder('three')
  registry.registerHub('hub')
  registry.registerTool(tool('z', 20, r1))
  registry.registerTool(tool('a', 10, r2))
  registry.registerTool(tool('m', 20, r3))
  const before = registry.getSnapshot()
  assert.equal(registry.getSnapshot(), before)
  assert.deepEqual(Array.from(before, (entry) => entry.id), ['a', 'm', 'z'])
  registry.registerTool(tool('early', -1, mountRecorder('early')))
  assert.notEqual(registry.getSnapshot(), before)
  assert.deepEqual(Array.from(registry.getSnapshot(), (entry) => entry.id), ['early', 'a', 'm', 'z'])
})

test('invalid and duplicate registrations fail without corrupting the registry', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  assert.throws(() => registry.registerTool(null), { name: 'TypeError', message: 'Invalid tool panel entry' })
  assert.throws(() => registry.registerTool({ id: 'x', render() {}, mountStandalone: 1 }), { name: 'TypeError', message: 'Invalid tool panel entry' })
  registry.registerTool(tool('x', 0, mountRecorder('x')))
  assert.throws(() => registry.registerTool(tool('x', 1, mountRecorder('x2'))), /Duplicate tool panel/)
  registry.registerHub('same')
  assert.throws(() => registry.registerHub('same'), /Duplicate tool hub/)
  assert.equal(registry.getSnapshot().length, 1)
})

test('re-registering an id gets a fresh token and never inherits laziness state as visited', () => {
  const { internals } = loadClient()
  const registry = internals.registry
  registry.registerHub('wioaa-toolbox')
  const removeFirst = registry.registerTool(tool('first', 10, mountRecorder('first')))
  registry.registerTool(tool('second', 20, mountRecorder('second')))
  let entries = registry.getSnapshot()
  const firstReg = entries.find((entry) => entry.id === 'first').registrationId
  let visited = internals.reconcileVisited(new Set(), entries, firstReg)
  assert.deepEqual(Array.from(visited), [firstReg])
  const secondReg = entries.find((entry) => entry.id === 'second').registrationId
  visited = internals.reconcileVisited(visited, entries, secondReg)
  removeFirst()
  entries = registry.getSnapshot()
  visited = internals.reconcileVisited(visited, entries, secondReg)
  assert.deepEqual(Array.from(visited), [secondReg])
  registry.registerTool(tool('first', 10, mountRecorder('first')))
  entries = registry.getSnapshot()
  const replacement = entries.find((entry) => entry.id === 'first')
  assert.notEqual(replacement.registrationId, firstReg)
  visited = internals.reconcileVisited(visited, entries, secondReg)
  assert.deepEqual(Array.from(visited), [secondReg])
  assert.equal(visited.has(replacement.registrationId), false)
  visited = internals.reconcileVisited(visited, entries, replacement.registrationId)
  assert.deepEqual(Array.from(visited).sort(), [secondReg, replacement.registrationId].sort())
})

test('a throwing standalone disposer still removes the entry and wakes subscribers', () => {
  const { internals, errors } = loadClient()
  const registry = internals.registry
  const entry = tool('broken', 0, mountRecorder('unused'))
  entry.mountStandalone = () => () => { throw new Error('dispose failed') }
  const remove = registry.registerTool(entry)
  let notifications = 0
  registry.subscribe(() => { notifications += 1 })
  remove()
  remove()
  assert.equal(notifications, 1)
  assert.equal(registry.getSnapshot().length, 0)
  assert.equal(errors.length, 1)
})

test('a throwing standalone mount is logged and does not lose the entry or hide later hubs', () => {
  const { internals, errors } = loadClient()
  const registry = internals.registry
  const entry = tool('broken', 0, mountRecorder('unused'))
  entry.mountStandalone = () => { throw new Error('slot missing') }
  const remove = registry.registerTool(entry)
  assert.equal(registry.getSnapshot().length, 1)
  assert.equal(errors.length, 1)
  const stopServerHub = registry.registerHub('hub')
  assert.equal(registry.hasHub(), true)
  stopServerHub()
  remove()
  assert.equal(errors.length, 2)
  assert.equal(registry.getSnapshot().length, 0)
})

test('the client binds a real session-owned hub and exposes one settings section', () => {
  const { module, internals, effects, styles } = loadClient()
  const slots = []
  const dictionaries = []
  const ctx = {
    effect(callback) { const dispose = callback(); effects.push(dispose); return dispose },
    locale: {
      register(namespace, values) { dictionaries.push({ namespace, values }); return () => {} },
      bind() { return (key) => internals.ZH[key] ?? key },
    },
    slots: {
      inject(name, callback) { assert.equal(name, 'settings.section'); return callback() },
      register(options, component) { slots.push({ options, component }); return () => {} },
    },
  }
  module.apply(ctx)
  assert.equal(internals.registry.hasHub(), true)
  assert.equal(dictionaries.length, 1)
  assert.deepEqual(Object.keys(dictionaries[0].values), ['zh', 'en'])
  assert.deepEqual(slots.map(({ options }) => [options.name, options.id, options.order]), [['settings.section', 'dsh-wioaa-toolbox', 60]])
  assert.equal(slots[0].options.label(), '插件工具栏')
  assert.equal(styles.length, 1)
  assert.equal(styles[0].appended, true)
  assert.match(styles[0].textContent, /--dsw-alias-brand-primary/)
  assert.doesNotMatch(styles[0].textContent, /#[0-9a-fA-F]{6}(?![^#]*var\()/)
  effects[1]()
  assert.equal(internals.registry.hasHub(), false)
  effects[2]()
  assert.equal(styles[0].removed, 1)
})

test('labels resolve thunks, tolerate failures, and ids produce safe DOM keys', () => {
  const { internals, errors } = loadClient()
  assert.equal(internals.readText(() => '思考刹车', 'fallback'), '思考刹车')
  assert.equal(internals.readText('  ', 'fallback'), 'fallback')
  assert.equal(internals.readText(() => { throw new Error('bad label') }, 'fallback'), 'fallback')
  assert.equal(errors.length, 1)
  assert.equal(internals.entryKey({ id: 'wioaa:plugin/one' }), 'wioaa-plugin-one')
})
