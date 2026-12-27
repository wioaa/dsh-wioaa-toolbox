window.__ModuleLoader__.load({
  id: 'dsh-wioaa-toolbox',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dsh-wioaa-toolbox'
    const HUB_ID = 'dsh-wioaa-toolbox'
    const REGISTRY_KEY = '__dshWioaaToolboxV1'

    const ZH = {
      nav: '插件工具栏',
      eyebrow: 'WIOAA TOOLBOX',
      title: '我的插件，一处调好',
      lede: '把 wioaa 自用插件的配置收进同一条工具栏。选一个工具，就在下方直接调整，不必在设置里来回找。',
      tabsLabel: '插件配置工具',
      emptyTitle: '还没有可嵌入的工具配置',
      emptyBody: '启用带有工具栏面板的插件后，它会自动出现在这里，无需在这个插件里重复登记。',
      emptyHint: '单独启用某个工具、没有启用本工具箱时，它仍会恢复自己的设置入口。',
      footnote: '停用工具箱后，各插件会自动恢复独立的设置入口。',
      panelError: '这个工具的面板没能显示',
      panelErrorBody: '其余工具不受影响。可以重试渲染，或到插件管理里检查该插件的状态。',
      retry: '重新加载面板',
      unnamed: '未命名工具',
      active: '当前工具',
    }

    const EN = {
      nav: 'Plugin toolbar',
      eyebrow: 'WIOAA TOOLBOX',
      title: 'Your plugins, one place to tune',
      lede: 'The settings for wioaa’s plugins share one toolbar. Pick a tool and adjust it below without hunting through Settings.',
      tabsLabel: 'Plugin configuration tools',
      emptyTitle: 'No tool panels yet',
      emptyBody: 'Enable a plugin with a toolbox panel and it appears here automatically — no registration in this bundle is needed.',
      emptyHint: 'A tool enabled on its own, without this toolbox, keeps its own Settings entry.',
      footnote: 'Disable the toolbox and each plugin restores its standalone Settings entry automatically.',
      panelError: 'This tool panel could not be displayed',
      panelErrorBody: 'The other tools are unaffected. Retry rendering, or check this plugin’s state in Plugin Manager.',
      retry: 'Reload panel',
      unnamed: 'Untitled tool',
      active: 'Current tool',
    }

    const STYLES = [
      '.wioaa-toolbox{box-sizing:border-box;width:100%;max-width:960px;padding:4px 0 40px;color:var(--dsw-alias-label-primary,inherit);font-family:inherit;font-size:14px;line-height:22px;text-align:left;-webkit-font-smoothing:antialiased}',
      '.wioaa-toolbox *,.wioaa-toolbox *::before,.wioaa-toolbox *::after{box-sizing:border-box}',
      '.wioaa-toolbox-eyebrow{margin:0 0 8px;color:var(--dsw-alias-brand-primary,#3b82f6);font-size:12px;font-weight:600;line-height:18px;letter-spacing:.07em}',
      '.wioaa-toolbox-title{margin:0 0 8px;color:var(--dsw-alias-label-primary,inherit);font-size:24px;font-weight:600;line-height:32px;letter-spacing:-.015em}',
      '.wioaa-toolbox-lede{max-width:680px;margin:0;color:var(--dsw-alias-label-secondary,inherit);font-size:14px;line-height:22px}',
      '.wioaa-toolbox-toolbar{display:flex;align-items:center;gap:6px;width:100%;margin:22px 0 20px;padding:5px;overflow-x:auto;border:1px solid var(--dsw-alias-border-l1,rgba(127,127,127,.25));border-radius:var(--dsw-radius-panel,14px);background:var(--dsw-alias-bg-layer-1,rgba(127,127,127,.07));scrollbar-width:thin}',
      '.wioaa-toolbox-tab{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-height:36px;margin:0;padding:7px 15px;border:1px solid transparent;border-radius:calc(var(--dsw-radius-panel,14px) - 5px);outline:none;color:var(--dsw-alias-label-secondary,inherit);background:transparent;font:inherit;font-size:13px;font-weight:550;line-height:20px;white-space:nowrap;cursor:pointer;transition:color .14s ease,background-color .14s ease,border-color .14s ease}',
      '.wioaa-toolbox-tab:hover{color:var(--dsw-alias-label-primary,inherit);background:color-mix(in srgb,var(--dsw-alias-label-primary,currentColor) 6%,transparent)}',
      '.wioaa-toolbox-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#3b82f6);outline-offset:1px}',
      '.wioaa-toolbox-tab.is-active{color:var(--dsw-alias-label-primary,inherit);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary,#3b82f6) 32%,var(--dsw-alias-border-l1,transparent));background:var(--dsw-alias-bg-base,Canvas);box-shadow:0 1px 3px rgba(0,0,0,.08)}',
      '.wioaa-toolbox-tab.is-active::after{position:absolute;right:15px;bottom:3px;left:15px;height:2px;border-radius:2px;background:var(--dsw-alias-brand-primary,#3b82f6);content:"";opacity:.9}',
      '.wioaa-toolbox-stage{min-width:0}',
      '.wioaa-toolbox-panel[hidden]{display:none}',
      '.wioaa-toolbox-empty{padding:24px 24px 22px;border:1px dashed var(--dsw-alias-border-l2,rgba(127,127,127,.4));border-radius:var(--dsw-radius-panel,16px);background:var(--dsw-alias-bg-layer-1,rgba(127,127,127,.05))}',
      '.wioaa-toolbox-empty-title{margin:0 0 6px;color:var(--dsw-alias-label-primary,inherit);font-size:15px;font-weight:600;line-height:23px}',
      '.wioaa-toolbox-empty-body{margin:0;color:var(--dsw-alias-label-secondary,inherit);font-size:13px;line-height:21px}',
      '.wioaa-toolbox-empty-hint{margin:10px 0 0;color:var(--dsw-alias-label-secondary,inherit);font-size:12px;line-height:19px;opacity:.9}',
      '.wioaa-toolbox-error{padding:22px 24px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-danger-primary,#d1242f) 28%,transparent);border-radius:var(--dsw-radius-panel,16px);color:var(--dsw-alias-state-danger-primary,#d1242f);background:color-mix(in srgb,var(--dsw-alias-state-danger-primary,#d1242f) 7%,transparent)}',
      '.wioaa-toolbox-error-title{margin:0 0 4px;font-size:14px;font-weight:600;line-height:22px}',
      '.wioaa-toolbox-error-body{margin:0 0 12px;color:var(--dsw-alias-label-secondary,inherit);font-size:13px;line-height:20px}',
      '.wioaa-toolbox-retry{display:inline-flex;align-items:center;min-height:32px;padding:0 13px;border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.4));border-radius:var(--dsw-radius-md,9px);color:var(--dsw-alias-label-primary,inherit);background:var(--dsw-alias-bg-base,Canvas);font:inherit;font-size:12px;font-weight:600;cursor:pointer}',
      '.wioaa-toolbox-retry:hover{background:var(--dsw-alias-bg-overlay,rgba(127,127,127,.1))}',
      '.wioaa-toolbox-retry:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#3b82f6);outline-offset:2px}',
      '.wioaa-toolbox-footnote{margin:16px 2px 0;color:var(--dsw-alias-label-secondary,inherit);font-size:12px;line-height:19px;opacity:.86}',
    ].join('\n')

    const registry = toolPanelRegistry()

    function toolPanelRegistry() {
      let existing = globalThis[REGISTRY_KEY]
      if (existing) return existing
      const tools = new Map()
      const hubs = new Set()
      const listeners = new Set()
      let snapshot = []
      let registrations = 0

      const notify = () => {
        snapshot = Array.from(tools.values()).sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.id.localeCompare(b.id))
        for (const listener of Array.from(listeners)) {
          try {
            listener()
          } catch (error) {
            console.error('[wioaa-toolbox] panel listener failed', error)
          }
        }
      }

      const unmountStandalone = (entry) => {
        if (!entry.standaloneDispose) return
        const dispose = entry.standaloneDispose
        entry.standaloneDispose = null
        dispose()
      }

      const sync = (entry) => {
        if (!tools.has(entry.id)) return
        try {
          if (hubs.size > 0) {
            unmountStandalone(entry)
          } else if (!entry.standaloneDispose) {
            const dispose = entry.mountStandalone()
            entry.standaloneDispose = typeof dispose === 'function' ? dispose : () => {}
          }
        } catch (error) {
          console.error('[wioaa-toolbox] panel registration failed', entry.id, error)
        }
      }

      const created = {
        version: 1,
        subscribe(listener) {
          listeners.add(listener)
          return () => {
            listeners.delete(listener)
          }
        },
        getSnapshot() {
          return snapshot
        },
        hasHub() {
          return hubs.size > 0
        },
        registerTool(entry) {
          if (!entry || typeof entry.id !== 'string' || typeof entry.render !== 'function' || typeof entry.mountStandalone !== 'function') {
            throw new TypeError('Invalid tool panel entry')
          }
          if (tools.has(entry.id)) throw new Error('Duplicate tool panel: ' + entry.id)
          const registered = { ...entry, registrationId: ++registrations, standaloneDispose: null }
          tools.set(entry.id, registered)
          sync(registered)
          notify()
          let active = true
          return () => {
            if (!active) return
            active = false
            if (tools.get(entry.id) === registered) tools.delete(entry.id)
            try {
              unmountStandalone(registered)
            } catch (error) {
              console.error('[wioaa-toolbox] standalone cleanup failed', entry.id, error)
            } finally {
              notify()
            }
          }
        },
        registerHub(id) {
          if (typeof id !== 'string' || id === '') throw new TypeError('Hub id is required')
          if (hubs.has(id)) throw new Error('Duplicate tool hub: ' + id)
          hubs.add(id)
          for (const entry of tools.values()) sync(entry)
          notify()
          let active = true
          return () => {
            if (!active) return
            active = false
            hubs.delete(id)
            if (hubs.size === 0) {
              for (const entry of tools.values()) sync(entry)
            }
            notify()
          }
        },
      }
      Object.defineProperty(globalThis, REGISTRY_KEY, { value: created, configurable: true, enumerable: false, writable: false })
      return created
    }

    function readText(value, fallback) {
      try {
        const resolved = typeof value === 'function' ? value() : value
        return typeof resolved === 'string' && resolved.trim() !== '' ? resolved : fallback
      } catch (error) {
        console.error('[wioaa-toolbox] panel label failed', error)
        return fallback
      }
    }

    function entryKey(entry) {
      return String(entry.id).replace(/[^a-zA-Z0-9_-]/g, '-')
    }

    function reconcileVisited(previous, entries, activeRegistrationId) {
      const next = new Set()
      for (const entry of entries) {
        if (previous.has(entry.registrationId)) next.add(entry.registrationId)
      }
      if (activeRegistrationId !== null) next.add(activeRegistrationId)
      if (next.size === previous.size && Array.from(next).every((id) => previous.has(id))) return previous
      return next
    }

    class PanelBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
        this.retry = this.retry.bind(this)
      }

      static getDerivedStateFromError(error) {
        return { error }
      }

      componentDidCatch(error) {
        console.error('[wioaa-toolbox] panel crashed:', this.props.toolId, error)
      }

      retry() {
        this.setState({ error: null })
      }

      render() {
        if (this.state.error === null) return this.props.children
        const t = this.props.t
        return h('div', { className: 'wioaa-toolbox-error', role: 'alert' },
          h('p', { className: 'wioaa-toolbox-error-title' }, t('panelError')),
          h('p', { className: 'wioaa-toolbox-error-body' }, t('panelErrorBody')),
          h('button', { type: 'button', className: 'wioaa-toolbox-retry', onClick: this.retry }, t('retry')),
        )
      }
    }

    function EntryBody({ entry }) {
      return entry.render()
    }

    function ToolboxPanel({ t }) {
      const entries = React.useSyncExternalStore(registry.subscribe, registry.getSnapshot, registry.getSnapshot)
      const [activeId, setActiveId] = React.useState(null)
      const [visited, setVisited] = React.useState(() => new Set())
      const activeEntry = entries.length === 0 ? null : entries.find((entry) => entry.id === activeId) ?? entries[0]
      const active = activeEntry ? activeEntry.id : null
      const activeRegistrationId = activeEntry ? activeEntry.registrationId : null

      React.useEffect(() => {
        if (active !== activeId) setActiveId(active)
      }, [active, activeId])

      React.useEffect(() => {
        setVisited((previous) => reconcileVisited(previous, entries, activeRegistrationId))
      }, [entries, activeRegistrationId])

      const moveFocus = (event, index) => {
        let next = index
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % entries.length
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + entries.length) % entries.length
        else if (event.key === 'Home') next = 0
        else if (event.key === 'End') next = entries.length - 1
        else return
        event.preventDefault()
        const target = entries[next]
        setActiveId(target.id)
        const tablist = event.currentTarget.parentElement
        const tabs = tablist ? tablist.querySelectorAll('[role="tab"]') : []
        if (tabs[next] && typeof tabs[next].focus === 'function') tabs[next].focus()
      }

      return h('div', { className: 'wioaa-toolbox', 'data-dsh-wioaa-toolbox': '' },
        h('header', null,
          h('p', { className: 'wioaa-toolbox-eyebrow' }, t('eyebrow')),
          h('h2', { className: 'wioaa-toolbox-title' }, t('title')),
          h('p', { className: 'wioaa-toolbox-lede' }, t('lede')),
        ),
        entries.length === 0
          ? h('div', { className: 'wioaa-toolbox-empty', style: { marginTop: '22px' } },
              h('p', { className: 'wioaa-toolbox-empty-title' }, t('emptyTitle')),
              h('p', { className: 'wioaa-toolbox-empty-body' }, t('emptyBody')),
              h('p', { className: 'wioaa-toolbox-empty-hint' }, t('emptyHint')),
            )
          : h(React.Fragment, null,
              h('div', { className: 'wioaa-toolbox-toolbar', role: 'tablist', 'aria-label': t('tabsLabel') },
                entries.map((entry, index) => {
                  const selected = entry.id === active
                  const key = entryKey(entry)
                  const label = readText(entry.label, entry.id || t('unnamed'))
                  const description = readText(entry.description, label)
                  return h('button', {
                    key: entry.registrationId,
                    type: 'button',
                    role: 'tab',
                    id: 'wioaa-toolbox-tab-' + key,
                    'aria-selected': selected ? 'true' : 'false',
                    'aria-controls': visited.has(entry.registrationId) || selected ? 'wioaa-toolbox-panel-' + key : undefined,
                    tabIndex: selected ? 0 : -1,
                    title: description,
                    className: 'wioaa-toolbox-tab' + (selected ? ' is-active' : ''),
                    onClick: () => setActiveId(entry.id),
                    onKeyDown: (event) => moveFocus(event, index),
                  }, label)
                }),
              ),
              h('div', { className: 'wioaa-toolbox-stage' },
                entries.map((entry) => {
                  if (entry.id !== active && !visited.has(entry.registrationId)) return null
                  const key = entryKey(entry)
                  const selected = entry.id === active
                  return h('div', {
                    key: entry.registrationId,
                    id: 'wioaa-toolbox-panel-' + key,
                    role: 'tabpanel',
                    'aria-labelledby': 'wioaa-toolbox-tab-' + key,
                    hidden: !selected,
                    className: 'wioaa-toolbox-panel',
                  },
                    h(PanelBoundary, { toolId: entry.id, t },
                      h(EntryBody, { entry }),
                    ),
                  )
                }),
              ),
            ),
        h('p', { className: 'wioaa-toolbox-footnote' }, t('footnote')),
      )
    }

    function ToolboxSlot({ t }) {
      return h(ToolboxPanel, { t })
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'wioaa-toolbox: dictionaries')
        ctx.effect(() => registry.registerHub(HUB_ID), 'wioaa-toolbox: hub presence')
        ctx.effect(() => {
          const style = document.createElement('style')
          style.setAttribute('data-dsh-wioaa-toolbox-style', '')
          style.textContent = STYLES
          document.head.appendChild(style)
          return () => style.remove()
        }, 'wioaa-toolbox: styles')
        const t = ctx.locale.bind(NS)
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: HUB_ID,
          order: 60,
          label: () => t('nav'),
          locale: NS,
        }, function WioaaToolboxSection() {
          return h(ToolboxSlot, { t })
        }))
      },
      __dshWioaaToolboxInternals: {
        registry,
        toolPanelRegistry,
        STYLES,
        ZH,
        EN,
        readText,
        entryKey,
        reconcileVisited,
        ToolboxPanel,
        PanelBoundary,
      },
    }
  },
})
