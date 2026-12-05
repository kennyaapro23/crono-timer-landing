
/* ============================================================================
   CronoTimer — interacciones de la landing
   ========================================================================== */
(() => {
  'use strict'

  const cfg = window.SITE_CONFIG || {}
  const $  = (sel, root = document) => root.querySelector(sel)
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))
  const money = (n) => `${cfg.pricing?.currency || 'S/'} ${Number(n).toFixed(2)}`
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ── Año y versión ─────────────────────────────────────────────────────── */
  $$('#year').forEach(el => { el.textContent = new Date().getFullYear() })
  $$('[data-version]').forEach(el => { if (cfg.version) el.textContent = cfg.version })
  $$('[data-release-date]').forEach(el => { el.textContent = cfg.releaseDate || '' })
  $$('[data-wa-display]').forEach(el => { el.textContent = cfg.whatsappDisplay || '' })
  $$('[data-email]').forEach(el => {
    if (el.tagName === 'A') el.href = `mailto:${cfg.email || ''}`
  })
  $$('[data-email-text]').forEach(el => { el.textContent = cfg.email || '' })
  $$('[data-wa]').forEach(el => {
    const msg = el.dataset.wa || 'Hola, quiero información sobre CronoTimer.'
    el.href = `https://wa.me/${cfg.whatsapp || ''}?text=${encodeURIComponent(msg)}`
    el.target = '_blank'
    el.rel = 'noopener'
  })

  /* ── Header, progreso y menú móvil ─────────────────────────────────────── */
  const header = $('.site-header')
  const progress = $('.scroll-progress span')
  const backTop = $('.back-top')

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop
    if (header) header.classList.toggle('is-scrolled', y > 24)
    if (backTop) backTop.classList.toggle('is-visible', y > 700)
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const menuBtn = $('.menu-toggle')
  const nav = $('.main-nav')
  const closeMenu = () => {
    if (!menuBtn || !nav) return
    menuBtn.setAttribute('aria-expanded', 'false')
    nav.classList.remove('is-open')
    document.body.classList.remove('nav-open')
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true'
      menuBtn.setAttribute('aria-expanded', String(!open))
      nav.classList.toggle('is-open', !open)
      document.body.classList.toggle('nav-open', !open)
    })
    $$('a', nav).forEach(a => a.addEventListener('click', closeMenu))
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu() })
  }

  /* ── Reveal on scroll ──────────────────────────────────────────────────── */
  const revealEls = $$('[data-reveal]')
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'))
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    revealEls.forEach(el => io.observe(el))
  }

  /* ── Contadores ────────────────────────────────────────────────────────── */
  const counters = $$('[data-count]')
  const animateCounter = (el) => {
    const target = Number(el.dataset.count)
    const suffix = el.dataset.suffix || ''
    if (!Number.isFinite(target)) return
    if (reduceMotion) { el.textContent = `${target}${suffix}`; return }
    const start = performance.now()
    const duration = 1100
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      el.textContent = `${Math.round(target * eased)}${suffix}`
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target)
          co.unobserve(entry.target)
        }
      })
    }, { threshold: 0.4 })
    counters.forEach(el => co.observe(el))
  } else {
    counters.forEach(animateCounter)
  }

  /* ── Galería de capturas ───────────────────────────────────────────────── */
  const galleryTabs = $$('.gallery-tab')
  const galleryPanels = $$('.gallery-panel')
  const galleryCounter = $('.gallery-counter')

  const showShot = (key) => {
    if (!galleryTabs.length) return
    galleryTabs.forEach(tab => {
      const active = tab.dataset.shot === key
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
    })
    galleryPanels.forEach(panel => {
      const active = panel.dataset.shot === key
      panel.hidden = !active
      panel.classList.toggle('is-active', active)
    })
    const idx = galleryTabs.findIndex(t => t.dataset.shot === key)
    if (galleryCounter) galleryCounter.textContent =
      `${String(idx + 1).padStart(2, '0')} / ${String(galleryTabs.length).padStart(2, '0')}`
  }

  galleryTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showShot(tab.dataset.shot))
    tab.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      e.preventDefault()
      const next = e.key === 'ArrowRight'
        ? (i + 1) % galleryTabs.length
        : (i - 1 + galleryTabs.length) % galleryTabs.length
      galleryTabs[next].focus()
      showShot(galleryTabs[next].dataset.shot)
    })
  })
  if (galleryTabs.length) showShot(galleryTabs[0].dataset.shot)

  /* ── Demo visual del frontend servidor + cliente ───────────────────────── */
  const demoRoot = $('[data-product-demo]')
  if (demoRoot) {
    try {
    const demoData = {
      server: {
        stations: {
          title: 'Mapa de estaciones en vivo',
          path: 'panel / estaciones',
          kicker: 'Panel de administración',
          description: 'Controla el estado de cada PC y actúa en segundos.',
          image: 'assets/screenshots/panel-estaciones.png',
          alt: 'Panel de administración con mapa de estaciones y sesiones activas',
          state: 'Operando'
        },
        sessions: {
          title: 'Sesiones y consumos en curso',
          path: 'panel / sesiones',
          kicker: 'Operación',
          description: 'Tiempo, plan y cobro visibles desde una sola fila.',
          image: 'assets/screenshots/panel-sesiones.png',
          alt: 'Panel de sesiones activas con tiempos y clientes',
          state: 'En tiempo real'
        },
        cash: {
          title: 'Caja con totales separados',
          path: 'panel / caja',
          kicker: 'Caja',
          description: 'Cobros y recargas van juntos; la tienda queda separada.',
          image: 'assets/screenshots/caja-2.1.7.png',
          alt: 'Módulo de caja con cobros, recargas y productos de tienda separados',
          state: 'Auditable'
        },
        orders: {
          title: 'Pedidos y stock en movimiento',
          path: 'panel / pedidos',
          kicker: 'Tienda',
          description: 'Entrega, edita o cancela pedidos sin perder el historial.',
          image: 'assets/screenshots/panel-pedidos-todos.png',
          alt: 'Módulo de pedidos con productos, clientes y estados',
          state: 'Actualizado'
        },
        customers: {
          title: 'Clientes, saldo e historial',
          path: 'panel / clientes',
          kicker: 'Clientes',
          description: 'Recarga una cuenta y revisa cada movimiento registrado.',
          image: 'assets/screenshots/panel-clientes.png',
          alt: 'Módulo de clientes con saldos y datos de contacto',
          state: 'Protegido'
        },
        reports: {
          title: 'Reportes para decidir mejor',
          path: 'panel / reportes',
          kicker: 'Reportes',
          description: 'Compara horas, ingresos y ocupación de tu local.',
          image: 'assets/screenshots/panel-reportes.png',
          alt: 'Panel de reportes de ingresos y ocupación',
          state: 'Listo para revisar'
        }
      },
      client: {
        'client-login': {
          title: 'Acceso del cliente en pantalla completa',
          path: 'cliente / acceso',
          kicker: 'Cliente CronoTimer',
          description: 'La PC muestra el login, el estado y el nombre de la estación.',
          image: 'assets/screenshots/kiosco-login.png',
          alt: 'Pantalla de acceso del cliente CronoTimer en modo kiosco',
          state: 'Disponible'
        },
        'client-games': {
          title: 'Juegos y aplicaciones configurables',
          path: 'cliente / juegos',
          kicker: 'Biblioteca del cliente',
          description: 'El usuario abre sus juegos, apps portables y accesos locales.',
          image: 'assets/screenshots/kiosco-tienda.png',
          alt: 'Vista del cliente CronoTimer en pantalla completa',
          state: 'Personalizable'
        },
        'client-store': {
          title: 'Tienda con saldo disponible',
          path: 'cliente / tienda',
          kicker: 'Tienda del kiosco',
          description: 'El cliente compra y recibe aviso inmediato si el saldo no alcanza.',
          image: 'assets/screenshots/kiosco-tienda.png',
          alt: 'Tienda del kiosco con productos, stock y saldo del cliente',
          state: 'Saldo protegido'
        },
        'client-session': {
          title: 'Mi sesión: tiempo y saldo actual',
          path: 'cliente / mi sesión',
          kicker: 'Sesión activa',
          description: 'El cliente consulta el tiempo restante y el precio actual sin ver datos sensibles.',
          image: 'assets/screenshots/kiosco-login.png',
          alt: 'Vista de sesión del cliente CronoTimer',
          state: 'Sincronizada'
        },
        'client-history': {
          title: 'Historial claro para el cliente',
          path: 'cliente / historial',
          kicker: 'Historial',
          description: 'Sesiones, recargas y cobros se muestran ordenados por fecha.',
          image: 'assets/screenshots/kiosco-login.png',
          alt: 'Historial de actividad del cliente CronoTimer',
          state: 'Disponible'
        }
      }
    }

    const modeButtons = $$('[data-demo-mode]', demoRoot)
    const moduleGroups = $$('[data-demo-modules]', demoRoot)
    const moduleButtons = $$('[data-demo-module]', demoRoot)
    const imageWrap = $('.demo-image-wrap', demoRoot)
    const image = $('[data-demo-image]', demoRoot)
    const modeLabel = $('[data-demo-mode-label]', demoRoot)
    const title = $('[data-demo-title]', demoRoot)
    const path = $('[data-demo-path]', demoRoot)
    const kicker = $('[data-demo-kicker]', demoRoot)
    const description = $('[data-demo-description]', demoRoot)
    const stateLabel = $('[data-demo-state]', demoRoot)
    let currentMode = 'server'

    const setModule = (mode, key) => {
      const item = demoData[mode]?.[key]
      if (!item || !image) return
      moduleButtons.forEach(button => {
        const active = button.dataset.demoModule === key && button.closest('[data-demo-modules]')?.dataset.demoModules === mode
        button.classList.toggle('is-active', active)
        button.setAttribute('aria-selected', String(active))
        button.tabIndex = active ? 0 : -1
      })
      imageWrap?.classList.add('is-changing')
      window.setTimeout(() => {
        image.src = item.image
        image.alt = item.alt
        modeLabel && (modeLabel.textContent = mode === 'server' ? 'Servidor' : 'Cliente')
        title && (title.textContent = item.title)
        path && (path.textContent = item.path)
        kicker && (kicker.textContent = item.kicker)
        description && (description.textContent = item.description)
        stateLabel && (stateLabel.textContent = item.state)
        imageWrap?.classList.remove('is-changing')
      }, reduceMotion ? 0 : 120)
    }

    const setMode = (mode) => {
      if (!demoData[mode]) return
      currentMode = mode
      modeButtons.forEach(button => {
        const active = button.dataset.demoMode === mode
        button.classList.toggle('is-active', active)
        button.setAttribute('aria-selected', String(active))
        button.tabIndex = active ? 0 : -1
      })
      moduleGroups.forEach(group => { group.hidden = group.dataset.demoModules !== mode })
      const first = moduleButtons.find(button => button.closest('[data-demo-modules]')?.dataset.demoModules === mode)
      if (first) setModule(mode, first.dataset.demoModule)
    }

    modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.demoMode)))
    moduleButtons.forEach(button => button.addEventListener('click', () => {
      const mode = button.closest('[data-demo-modules]')?.dataset.demoModules || currentMode
      setModule(mode, button.dataset.demoModule)
    }))
    setMode('server')
    } catch (error) {
      console.error('CronoTimer legacy demo error', error)
    }
  }

  /* ── Demo funcional: sandbox visual con flujo de servidor y cliente ─────── */
  const demoStage = $('[data-demo-stage]')
  if (demoRoot && demoStage) {
    const demoModeButtons = $$('[data-demo-mode]', demoRoot)
    const demoModuleGroups = $$('[data-demo-modules]', demoRoot)
    const demoModuleButtons = $$('[data-demo-module]', demoRoot)
    const demoModeLabel = $('[data-demo-mode-label]', demoRoot)
    const demoTitle = $('[data-demo-title]', demoRoot)
    const demoPath = $('[data-demo-path]', demoRoot)
    const demoStateLabel = $('[data-demo-state]', demoRoot)
    const demo = {
      mode: 'server',
      module: 'stations',
      selectedStation: 'PC 03',
      loggedIn: false,
      balance: 25,
      cart: {},
      orderFilter: 'all',
      cashRange: 'Hoy',
      sessionMinutes: 48
    }
    const meta = {
      server: {
        stations: { title: 'Mapa de estaciones en vivo', path: 'panel / estaciones', state: 'Operando' },
        sessions: { title: 'Sesiones activas', path: 'panel / sesiones', state: 'En tiempo real' },
        cash: { title: 'Caja y movimientos', path: 'panel / caja', state: 'Auditable' },
        orders: { title: 'Pedidos y stock', path: 'panel / pedidos', state: 'Actualizado' },
        customers: { title: 'Clientes y saldos', path: 'panel / clientes', state: 'Protegido' },
        reports: { title: 'Reportes y métricas', path: 'panel / reportes', state: 'Listo para revisar' }
      },
      client: {
        'client-login': { title: 'Acceso del cliente en pantalla completa', path: 'cliente / acceso', state: 'Disponible' },
        'client-games': { title: 'Juegos y aplicaciones', path: 'cliente / juegos', state: 'Personalizable' },
        'client-store': { title: 'Tienda con saldo disponible', path: 'cliente / tienda', state: 'Saldo protegido' },
        'client-session': { title: 'Mi sesión: tiempo y saldo actual', path: 'cliente / mi sesión', state: 'Sincronizada' },
        'client-history': { title: 'Historial del cliente', path: 'cliente / historial', state: 'Disponible' }
      }
    }
    const stations = [
      { id: 'PC 01', name: 'Kenny', state: 'active', time: '01:24:08', charge: 4.68, color: 'green' },
      { id: 'PC 02', name: 'Libre', state: 'free', time: '—', charge: 0, color: 'blue' },
      { id: 'PC 03', name: 'María L.', state: 'active', time: '00:42:16', charge: 1.26, color: 'green' },
      { id: 'PC 04', name: 'Mantenimiento', state: 'maintenance', time: '—', charge: 0, color: 'purple' },
      { id: 'PC 05', name: 'Diego R.', state: 'blocked', time: '00:10:32', charge: 0.52, color: 'amber' },
      { id: 'PC 06', name: 'Libre', state: 'free', time: '—', charge: 0, color: 'blue' }
    ]
    const games = [
      { name: 'Albion Online', kind: 'Steam', image: 'assets/screenshots/kiosco-tienda.png' },
      { name: 'BOMBANANA! Demo', kind: 'Steam', image: 'assets/screenshots/panel-pedidos.png' },
      { name: 'Dota 2', kind: 'Steam', image: 'assets/screenshots/panel-reportes.png' },
      { name: 'Fall Guys', kind: 'Epic Games Store', image: 'assets/screenshots/panel-clientes.png' },
      { name: 'Roblox', kind: 'Juego local', image: 'assets/screenshots/panel-estaciones.png' }
    ]
    const products = [
      { id: 'cola', name: 'Coca Cola', price: 2.5, stock: 8, emoji: '🥤' },
      { id: 'choc', name: 'Chocolate', price: 2, stock: 12, emoji: '🍫' },
      { id: 'chips', name: 'Papas Lay', price: 1.5, stock: 6, emoji: '🍟' },
      { id: 'water', name: 'Agua mineral', price: 1.2, stock: 14, emoji: '💧' }
    ]
    const orders = [
      { id: '#1042', client: 'Kenny · PC 01', items: 'Coca Cola × 1', total: 2.5, status: 'Pendiente' },
      { id: '#1041', client: 'María L. · PC 03', items: 'Papas Lay × 2', total: 3, status: 'En preparación' },
      { id: '#1040', client: 'Diego R. · PC 05', items: 'Chocolate × 1', total: 2, status: 'Entregado' }
    ]
    const customers = [
      { user: 'kennyaa', name: 'Kenny Aquino Amachi', pc: 'PC 01', balance: 495.27, sessions: 12 },
      { user: 'marial', name: 'María López', pc: 'PC 03', balance: 28.5, sessions: 7 },
      { user: 'diegor', name: 'Diego Rojas', pc: 'PC 05', balance: 12, sessions: 3 },
      { user: 'visitante', name: 'Visitante libre', pc: '—', balance: 0, sessions: 0 }
    ]
    const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>'
    const moneyDemo = value => 'S/ ' + Number(value).toFixed(2)
    const escapeHtml = value => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]))
    const notifyDemo = message => {
      if (typeof showToast === 'function') showToast(message, 'success')
      else window.setTimeout(() => { if (typeof showToast === 'function') showToast(message, 'success') }, 0)
    }
    const statusLabel = value => ({ active: 'Activa', free: 'Libre', maintenance: 'Mantenimiento', blocked: 'Bloqueada' }[value] || value)

    const renderStations = () => {
      const selected = stations.find(item => item.id === demo.selectedStation) || stations[0]
      return [
        '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">PANEL DE ADMINISTRACIÓN</span><h3>Estaciones</h3><p>Selecciona una PC para ver sus acciones.</p></div><div class="sandbox-head-actions"><button class="sandbox-ghost" data-demo-action="refresh">' + icon('refresh') + ' Actualizar</button><button class="sandbox-primary" data-demo-action="new-session">' + icon('zap') + ' Nueva sesión</button></div></div>',
        '<div class="sandbox-kpis"><div><span>ACTIVAS</span><strong>2</strong><small>en curso</small></div><div><span>LIBRES</span><strong>2</strong><small>listas</small></div><div><span>SESIONES</span><strong>6</strong><small>hoy</small></div><div><span>CAJA HOY</span><strong>' + moneyDemo(512.7) + '</strong><small>+8.4%</small></div></div>',
        '<div class="station-layout"><div class="station-grid">' + stations.map(item => '<button class="station-card ' + item.color + (item.id === demo.selectedStation ? ' is-selected' : '') + '" data-demo-action="select-station" data-station="' + item.id + '"><span class="station-card-top"><strong>' + item.id + '</strong><i class="station-dot"></i></span><span class="station-monitor">' + icon('monitor') + '<b>' + (item.state === 'active' ? item.time : '—') + '</b></span><span class="station-card-name">' + item.name + '</span><span class="station-card-state">' + statusLabel(item.state) + (item.charge ? ' · ' + moneyDemo(item.charge) : '') + '</span></button>').join('') + '</div><aside class="station-detail"><div class="detail-heading"><span>PC seleccionada</span><strong>' + selected.id + '</strong></div><div class="detail-row"><span>Cliente</span><b>' + selected.name + '</b></div><div class="detail-row"><span>Plan</span><b>' + (selected.state === 'active' ? 'Prepago · saldo' : 'Tarifa abierta') + '</b></div><div class="detail-row"><span>Tiempo</span><b>' + selected.time + '</b></div><div class="detail-row"><span>Cobro actual</span><b class="money">' + moneyDemo(selected.charge) + '</b></div><div class="detail-actions">' + ['Vender', 'Poner límite', 'Nota', 'Ver pantalla', 'Terminar', 'Apagar'].map(action => '<button data-demo-action="station-action" data-action="' + action + '">' + action + '</button>').join('') + '</div></aside></div>'
      ].join('')
    }
    const renderSessions = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">OPERACIÓN</span><h3>Sesiones activas</h3><p>El tiempo se actualiza en tiempo real y respeta la tarifa elegida.</p></div><button class="sandbox-primary" data-demo-action="new-session">' + icon('zap') + ' Iniciar sesión</button></div><div class="sandbox-table-wrap"><table class="sandbox-table"><thead><tr><th>PC</th><th>Cliente</th><th>Plan</th><th>Inicio</th><th>Tiempo</th><th>Cobro</th><th></th></tr></thead><tbody>' + stations.filter(item => item.state === 'active' || item.state === 'blocked').map(item => '<tr><td><b>' + item.id + '</b></td><td>' + item.name + '</td><td><span class="table-tag green">Saldo</span></td><td>19:12</td><td class="mono">' + item.time + '</td><td class="money">' + moneyDemo(item.charge) + '</td><td><button class="table-action" data-demo-action="extend-session" data-station="' + item.id + '">+30 min</button></td></tr>').join('') + '</tbody></table></div><div class="sandbox-note">' + icon('wifi') + '<span>Prepago: la duración solo cambia cuando el operador amplía la sesión.</span></div>'
    const renderCash = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">CAJA</span><h3>Ingresos y movimientos</h3><p>Cobros PC y recargas juntos; productos tienda se mantienen separados.</p></div><div class="cash-range">' + ['Hoy', 'Semana', 'Mes', 'Año'].map(range => '<button class="' + (demo.cashRange === range ? 'is-active' : '') + '" data-demo-action="cash-range" data-range="' + range + '">' + range + '</button>').join('') + '</div></div><div class="cash-cards"><div><span>COBROS + RECARGAS</span><strong>' + moneyDemo(564.82) + '</strong><small>historial conjunto</small></div><div><span>PRODUCTOS TIENDA</span><strong class="violet">' + moneyDemo(20) + '</strong><small>separado</small></div><div><span>EGRESOS</span><strong class="danger">−' + moneyDemo(1) + '</strong><small>retiros</small></div><div><span>TOTAL CAJA</span><strong>' + moneyDemo(583.82) + '</strong><small>' + demo.cashRange + '</small></div></div><div class="cash-history"><div class="cash-history-head"><strong>Historial · ' + demo.cashRange + '</strong><button class="sandbox-ghost" data-demo-action="cash-detail">Ver movimientos</button></div>' + [['08:01', 'Cobro PC', 'Kenny · PC 01', '+S/ 1.50', 'green'], ['07:42', 'Recarga', '@kennyaa · saldo', '+S/ 50.00', 'blue'], ['07:35', 'Producto tienda', 'Coca Cola · pedido #1042', '+S/ 2.50', 'violet'], ['07:10', 'Cobro PC', 'María L. · PC 03', '+S/ 3.00', 'green']].map(row => '<div class="cash-row"><span class="mono">' + row[0] + '</span><span class="table-tag ' + row[4] + '">' + row[1] + '</span><span>' + row[2] + '</span><b class="' + row[4] + '">' + row[3] + '</b></div>').join('') + '</div>'
    const renderOrders = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">TIENDA</span><h3>Pedidos</h3><p>Entrega, cambia estado y conserva el historial de cada pedido.</p></div><span class="notification-pill">3 pendientes</span></div><div class="order-tabs">' + [['all', 'Todos'], ['pending', 'Pendientes'], ['done', 'Entregados']].map(tab => '<button class="' + (demo.orderFilter === tab[0] ? 'is-active' : '') + '" data-demo-action="order-filter" data-filter="' + tab[0] + '">' + tab[1] + '</button>').join('') + '</div><div class="order-list">' + orders.filter(order => demo.orderFilter === 'all' || (demo.orderFilter === 'pending' ? order.status !== 'Entregado' : order.status === 'Entregado')).map(order => '<article class="order-row"><div class="order-id"><strong>' + order.id + '</strong><span>' + order.client + '</span></div><div class="order-items">' + order.items + '</div><div><b>' + moneyDemo(order.total) + '</b><span class="table-tag ' + (order.status === 'Entregado' ? 'green' : 'amber') + '">' + order.status + '</span></div><button class="table-action" data-demo-action="order-status" data-order="' + order.id + '">' + (order.status === 'Entregado' ? 'Reabrir' : 'Marcar entregado') + '</button></article>').join('') + '</div>'
    const renderCustomers = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">CLIENTES</span><h3>Cuentas y saldos</h3><p>Consulta saldo, sesiones y recarga sin abandonar el panel.</p></div><button class="sandbox-primary" data-demo-action="new-customer">+ Registrar cliente</button></div><div class="customer-search">' + icon('scan') + '<input aria-label="Buscar cliente" placeholder="Buscar por nombre, usuario o DNI..." data-demo-search /></div><div class="customer-list">' + customers.map(customer => '<article class="customer-row"><div class="avatar">' + customer.name.split(' ').map(part => part[0]).slice(0, 2).join('') + '</div><div class="customer-main"><strong>' + customer.name + '</strong><span>@' + customer.user + ' · ' + customer.pc + '</span></div><div><span class="customer-balance">' + moneyDemo(customer.balance) + '</span><small>' + customer.sessions + ' sesiones</small></div><button class="table-action" data-demo-action="recharge" data-user="' + customer.user + '">Recargar</button></article>').join('') + '</div>'
    const renderReports = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">REPORTES</span><h3>Resumen del local</h3><p>Compara ingresos y ocupación por periodo.</p></div><button class="sandbox-ghost" data-demo-action="export-report">' + icon('download') + ' Exportar</button></div><div class="report-cards"><div><span>INGRESOS DEL MES</span><strong>' + moneyDemo(12840.5) + '</strong><small>↑ 12.8% vs. mes anterior</small></div><div><span>HORAS VENDIDAS</span><strong>842 h</strong><small>71% de ocupación</small></div><div><span>TICKET PROMEDIO</span><strong>' + moneyDemo(8.42) + '</strong><small>por sesión</small></div></div><div class="report-chart"><div class="chart-head"><strong>Ingresos por día</strong><span>Agosto 2026</span></div><div class="bars">' + [38, 54, 42, 68, 61, 78, 92, 70, 84, 66, 98, 76, 88, 72].map((height, index) => '<span style="--bar-height:' + height + '%" title="Día ' + (index + 1) + '"></span>').join('') + '</div><div class="chart-axis"><span>01</span><span>07</span><span>14</span><span>21</span><span>28</span></div></div>'
    const renderClientLogin = () => demo.loggedIn ? '<div class="client-session-card"><div class="client-brand-lock">' + icon('check') + '</div><span class="sandbox-kicker">SESIÓN ACTIVA</span><h3>PC 07 · Kenny</h3><p>Tu cuenta está conectada y lista para jugar.</p><div class="client-session-stats"><div><span>TIEMPO RESTANTE</span><strong>01:41:18</strong></div><div><span>SALDO ACTUAL</span><strong>' + moneyDemo(demo.balance) + '</strong></div></div><button class="sandbox-ghost" data-demo-action="client-logout">Cerrar demo</button></div>' : '<div class="client-login-card"><div class="client-login-visual"><span class="client-lock">' + icon('lock') + '</span><strong>CronoTimer</strong><small>PC 07 · Disponible</small><span class="client-clock">09:32 p. m.</span></div><form class="client-login-form" data-demo-login><span class="sandbox-kicker">PC 07 · ACCESO</span><h3>Iniciar sesión</h3><label>Usuario<input name="user" placeholder="Tu usuario" autocomplete="off" /></label><label>Contraseña<input name="password" type="password" placeholder="Tu contraseña" /></label><button class="sandbox-primary" type="submit">Entrar ' + icon('arrow-right') + '</button><p>¿Sin cuenta? Pide al operador que inicie tu sesión.</p></form></div>'
    const renderClientGames = () => '<div class="client-panel-head"><div><span class="sandbox-kicker">BIBLIOTECA</span><h3>Juegos y aplicaciones <small>(5)</small></h3><p>Accesos configurados por el operador para esta PC.</p></div><div class="client-search">' + icon('scan') + '<input placeholder="Buscar juegos" aria-label="Buscar juegos" /></div></div><div class="client-filter-row"><button class="is-active">Todos</button><button>Steam</button><button>Epic Games Store</button><button>Juego local</button></div><div class="game-grid">' + games.map(game => '<article class="game-card"><div class="game-art" style="--game-image:url(' + game.image + ')"><span class="game-platform">' + game.kind + '</span><button data-demo-action="launch-game" data-game="' + game.name + '">' + icon('play') + '</button></div><strong>' + game.name + '</strong><small>' + game.kind + '</small></article>').join('') + '</div>'
    const cartRows = Object.entries(demo.cart).filter(([, quantity]) => quantity > 0).map(([id, quantity]) => { const product = products.find(item => item.id === id); return '<div class="cart-row"><span>' + product.emoji + '</span><div><strong>' + product.name + '</strong><small>' + quantity + ' × ' + moneyDemo(product.price) + '</small></div><b>' + moneyDemo(product.price * quantity) + '</b></div>' }).join('')
    const cartTotal = Object.entries(demo.cart).reduce((total, [id, quantity]) => total + ((products.find(item => item.id === id)?.price || 0) * quantity), 0)
    const renderClientStore = () => '<div class="client-panel-head"><div><span class="sandbox-kicker">TIENDA</span><h3>Compra desde tu PC</h3><p>El saldo se descuenta al confirmar el pedido.</p></div><div class="client-balance-badge"><span>Saldo</span><strong>' + moneyDemo(demo.balance) + '</strong></div></div><div class="store-layout"><div class="product-grid">' + products.map(product => '<article class="product-card"><div class="product-emoji">' + product.emoji + '</div><div><strong>' + product.name + '</strong><small>' + product.stock + ' disponibles</small></div><b>' + moneyDemo(product.price) + '</b><button data-demo-action="cart-add" data-product="' + product.id + '">+ Agregar</button></article>').join('') + '</div><aside class="cart-panel"><div class="cart-panel-head"><strong>Mi carrito</strong><span>' + Object.values(demo.cart).reduce((sum, qty) => sum + qty, 0) + ' artículos</span></div>' + (cartRows || '<div class="cart-empty">' + icon('bag') + '<span>Tu carrito está vacío</span></div>') + '<div class="cart-total"><span>Total</span><strong>' + moneyDemo(cartTotal) + '</strong></div><button class="sandbox-primary full" data-demo-action="checkout" ' + (!cartTotal ? 'disabled' : '') + '>Confirmar pedido</button>' + (cartTotal > demo.balance ? '<small class="insufficient">' + icon('alert') + ' Saldo insuficiente</small>' : '') + '</aside></div>'
    const renderClientSession = () => '<div class="client-session-view"><span class="client-live-badge">' + icon('zap') + ' SESIÓN ACTIVA</span><span class="sandbox-kicker">PC 07 · KENNY</span><h3>Mi sesión</h3><div class="session-timer">00:' + String(Math.floor(demo.sessionMinutes / 60)).padStart(2, '0') + ':' + String(demo.sessionMinutes % 60).padStart(2, '0') + '</div><div class="session-cost"><span>PRECIO ACTUAL</span><strong>' + moneyDemo(1.5) + '</strong><small>Tarifa por minuto · saldo</small></div><div class="session-progress"><span style="width:64%"></span></div><div class="client-session-actions"><button class="sandbox-primary" data-demo-action="open-games">' + icon('grid') + ' Ver juegos</button><button class="sandbox-ghost" data-demo-action="request-operator">Pedir al operador</button></div><p class="client-help">Para extender o terminar tu sesión, acude al operador.</p></div>'
    const renderClientHistory = () => '<div class="client-panel-head"><div><span class="sandbox-kicker">HISTORIAL</span><h3>Movimientos de Kenny</h3><p>Sesiones, recargas y compras ordenadas por fecha.</p></div><div class="client-balance-badge"><span>Saldo actual</span><strong>' + moneyDemo(demo.balance) + '</strong></div></div><div class="history-list"><div class="history-day">Jueves, 03 de diciembre</div>' + [['07:42 p. m.', 'Sesión', 'Tiempo jugado 7m · PC 07', '−S/ 0.13', 'red'], ['07:19 p. m.', 'Sesión', 'Tiempo jugado 30s · PC 07', '−S/ 0.02', 'red'], ['02:15 p. m.', 'Recarga', 'Saldo inicial · por @admin', '+S/ 500.00', 'blue'], ['01:58 p. m.', 'Tienda', 'Coca Cola · pedido #1042', '−S/ 2.50', 'violet']].map(row => '<div class="history-row"><span class="mono">' + row[0] + '</span><span class="table-tag ' + row[4] + '">' + row[1] + '</span><div><strong>' + row[2] + '</strong><small>Saldo · CronoTimer</small></div><b class="' + row[4] + '">' + row[3] + '</b></div>').join('') + '</div>'
    const renderers = { stations: renderStations, sessions: renderSessions, cash: renderCash, orders: renderOrders, customers: renderCustomers, reports: renderReports, 'client-login': renderClientLogin, 'client-games': renderClientGames, 'client-store': renderClientStore, 'client-session': renderClientSession, 'client-history': renderClientHistory }

    const setActiveButtons = () => {
      demoModeButtons.forEach(button => {
        const active = button.dataset.demoMode === demo.mode
        button.classList.toggle('is-active', active)
        button.setAttribute('aria-selected', String(active))
        button.tabIndex = active ? 0 : -1
      })
      demoModuleGroups.forEach(group => { group.hidden = group.dataset.demoModules !== demo.mode })
      demoModuleButtons.forEach(button => {
        const active = button.dataset.demoModule === demo.module && button.closest('[data-demo-modules]')?.dataset.demoModules === demo.mode
        button.classList.toggle('is-active', active)
        button.setAttribute('aria-selected', String(active))
        button.tabIndex = active ? 0 : -1
      })
    }
    const renderDemo = () => {
      try {
        const item = meta[demo.mode][demo.module]
        if (!item) return
        demoModeLabel && (demoModeLabel.textContent = demo.mode === 'server' ? 'Servidor' : 'Cliente')
        demoTitle && (demoTitle.textContent = item.title)
        demoPath && (demoPath.textContent = item.path)
        demoStateLabel && (demoStateLabel.textContent = item.state)
        demoStage.innerHTML = renderers[demo.module]?.() || ''
      } catch (error) {
        console.error('CronoTimer demo render error', error)
        const detail = escapeHtml(error?.message || String(error))
        demoStage.innerHTML = '<div class="sandbox-error"><strong>No se pudo cargar esta vista de demo.</strong><span>Recarga la página para intentarlo de nuevo.</span><code>' + detail + '</code></div>'
      }
      setActiveButtons()
    }
    const setDemoMode = mode => {
      demo.mode = mode
      demo.module = mode === 'server' ? 'stations' : 'client-login'
      renderDemo()
    }
    demoModeButtons.forEach(button => button.addEventListener('click', () => setDemoMode(button.dataset.demoMode)))
    demoModuleButtons.forEach(button => button.addEventListener('click', () => {
      const mode = button.closest('[data-demo-modules]')?.dataset.demoModules
      if (mode) demo.mode = mode
      demo.module = button.dataset.demoModule
      renderDemo()
    }))
    demoStage.addEventListener('submit', event => {
      if (!event.target.matches('[data-demo-login]')) return
      event.preventDefault()
      demo.loggedIn = true
      notifyDemo('Sesión demo iniciada en PC 07')
      renderDemo()
    })
    demoStage.addEventListener('click', event => {
      const target = event.target.closest('[data-demo-action]')
      if (!target) return
      const action = target.dataset.demoAction
      if (action === 'select-station') demo.selectedStation = target.dataset.station
      if (action === 'station-action') notifyDemo(target.dataset.action + ' ejecutado en ' + demo.selectedStation)
      if (action === 'new-session') notifyDemo('Sesión demo creada en PC 02')
      if (action === 'refresh') notifyDemo('Estaciones actualizadas')
      if (action === 'extend-session') notifyDemo('Se añadieron 30 minutos a ' + target.dataset.station)
      if (action === 'cash-range') demo.cashRange = target.dataset.range
      if (action === 'cash-detail') notifyDemo('Historial completo disponible en Caja')
      if (action === 'order-filter') demo.orderFilter = target.dataset.filter
      if (action === 'order-status') notifyDemo('Pedido ' + target.dataset.order + ' actualizado')
      if (action === 'new-customer') notifyDemo('Formulario de cliente listo para registrar')
      if (action === 'recharge') { demo.balance += 10; notifyDemo('Recarga demo aplicada: +S/ 10.00') }
      if (action === 'export-report') notifyDemo('Reporte demo preparado para exportar')
      if (action === 'launch-game') notifyDemo('Abriendo ' + target.dataset.game)
      if (action === 'client-logout') { demo.loggedIn = false; notifyDemo('Sesión demo cerrada') }
      if (action === 'cart-add') { const id = target.dataset.product; demo.cart[id] = (demo.cart[id] || 0) + 1; notifyDemo('Producto añadido al carrito') }
      if (action === 'checkout') {
        const total = Object.entries(demo.cart).reduce((sum, [id, quantity]) => sum + ((products.find(item => item.id === id)?.price || 0) * quantity), 0)
        if (total > demo.balance) notifyDemo('Saldo insuficiente para confirmar el pedido')
        else { demo.balance -= total; demo.cart = {}; notifyDemo('Pedido enviado al operador') }
      }
      if (action === 'open-games') { demo.mode = 'client'; demo.module = 'client-games' }
      if (action === 'request-operator') notifyDemo('Solicitud enviada al operador')
      renderDemo()
    })
    setDemoMode('server')
  }

  /* ── Lightbox ──────────────────────────────────────────────────────────── */
  const lightbox = $('#lightbox')
  const lightboxImg = $('#lightboxImg')
  const lightboxCaption = $('#lightboxCaption')
  let lastFocus = null

  const openLightbox = (src, caption) => {
    if (!lightbox || !lightboxImg) return
    lastFocus = document.activeElement
    lightboxImg.src = src
    lightboxImg.alt = caption || 'Captura de CronoTimer'
    if (lightboxCaption) lightboxCaption.textContent = caption || ''
    lightbox.hidden = false
    document.body.classList.add('modal-open')
    $('.lightbox-close', lightbox)?.focus()
  }
  const closeLightbox = () => {
    if (!lightbox) return
    lightbox.hidden = true
    document.body.classList.remove('modal-open')
    lastFocus?.focus?.()
  }
  $$('.shot-open').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.closest('.gallery-panel') || btn.closest('figure')
      const img = panel?.querySelector('img')
      const cap = panel?.querySelector('.gallery-caption h3, figcaption')?.textContent?.trim()
      if (img) openLightbox(img.src, cap)
    })
  })
  if (lightbox) {
    $('.lightbox-close', lightbox)?.addEventListener('click', closeLightbox)
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox()
    })
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox()
  })

  /* ── Video tutorial ────────────────────────────────────────────────────── */
  const videoModal = $('#videoModal')
  const videoFrame = $('#videoFrame')
  const videoFallback = $('#videoFallback')
  const openVideo = () => {
    if (!videoModal) return
    const id = cfg.tutorial?.youtubeId
    lastFocus = document.activeElement
    if (id) {
      if (videoFrame) {
        videoFrame.hidden = false
        videoFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${cfg.tutorial.title || 'Tutorial de CronoTimer'}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
      }
      if (videoFallback) videoFallback.hidden = true
    } else {
      if (videoFrame) {
        videoFrame.hidden = true
        videoFrame.innerHTML = ''
      }
      if (videoFallback) videoFallback.hidden = false
    }
    videoModal.hidden = false
    document.body.classList.add('modal-open')
    $('.video-close', videoModal)?.focus()
  }
  const closeVideo = () => {
    if (!videoModal) return
    videoModal.hidden = true
    if (videoFrame) videoFrame.innerHTML = ''
    document.body.classList.remove('modal-open')
    lastFocus?.focus?.()
  }
  $$('.video-open').forEach(btn => btn.addEventListener('click', openVideo))
  if (videoModal) {
    $('.video-close', videoModal)?.addEventListener('click', closeVideo)
    $('.video-close-inner', videoModal)?.addEventListener('click', closeVideo)
    videoModal.addEventListener('click', e => {
      if (e.target === videoModal) closeVideo()
    })
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeVideo()
  })

  /* ── Planes y calculadora ──────────────────────────────────────────────── */
  const planButtons = $$('.plan-toggle')
  const priceCards = $$('.price-card')
  const pcRange = $('#pcCount')
  const pcValue = $('#pcCountValue')
  const quotePlan = $('#quotePlan')
  const quotePcs = $('#quotePcs')
  const quoteEstimate = $('#quoteEstimate')
  const quoteWhatsapp = $('#quoteWhatsapp')
  const quoteNote = $('#quoteNote')
  const state = { plan: 'annual', pcs: Number(pcRange?.value || 20) }

  const fillPrice = (sel, rate) => {
    const el = $(sel)
    if (!el) return
    const value = Number(rate)
    el.textContent = Number.isFinite(value) && value > 0 ? money(value) : 'A consultar'
  }
  fillPrice('[data-price-annual]', cfg.pricing?.annualPerPc)
  fillPrice('[data-price-perpetual]', cfg.pricing?.perpetualPerPc)

  const planLabel = () =>
    state.plan === 'perpetual' ? 'Licencia permanente' : 'Licencia anual'

  const tierFactor = (pcs) => {
    const tiers = Array.isArray(cfg.pricing?.volumeTiers)
      ? cfg.pricing.volumeTiers : []
    return tiers.reduce(
      (factor, tier) => pcs >= Number(tier.min) ? Number(tier.factor) : factor,
      1
    )
  }

  const estimate = () => {
    const rate = state.plan === 'perpetual'
      ? cfg.pricing?.perpetualPerPc
      : cfg.pricing?.annualPerPc
    if (!Number.isFinite(Number(rate)) || Number(rate) <= 0) return null
    return Math.round(state.pcs * Number(rate) * tierFactor(state.pcs) * 100) / 100
  }

  const whatsappUrl = () => {
    const msg = `Hola, quiero cotizar la ${planLabel().toLowerCase()} de ${cfg.brand || 'CronoTimer'} para ${state.pcs} PCs.`
    return `https://wa.me/${cfg.whatsapp || ''}?text=${encodeURIComponent(msg)}`
  }

  const renderQuote = () => {
    if (pcValue) pcValue.textContent = String(state.pcs)
    if (pcRange) {
      const min = Number(pcRange.min || 0)
      const max = Number(pcRange.max || 100)
      const pct = max > min ? ((state.pcs - min) / (max - min)) * 100 : 0
      pcRange.style.setProperty('--range-progress', `${Math.max(0, Math.min(100, pct))}%`)
    }
    $$('.pc-preset').forEach(b =>
      b.classList.toggle('is-active', Number(b.dataset.pcs) === state.pcs)
    )
    if (quotePlan) quotePlan.textContent = planLabel()
    if (quotePcs) quotePcs.textContent =
      `${state.pcs} ${state.pcs === 1 ? 'PC' : 'PCs'}`

    const value = estimate()
    if (quoteEstimate) {
      quoteEstimate.textContent =
        value == null ? 'Cotización personalizada' : `${money(value)} aprox.`
      quoteEstimate.classList.toggle('is-quote', value == null)
    }
    if (quoteNote) {
      quoteNote.textContent = value == null
        ? (cfg.pricing?.note || 'Te pasamos el precio por WhatsApp según tu cantidad de PCs.')
        : 'Precio referencial. La cotización final se confirma por WhatsApp.'
    }
    if (quoteWhatsapp) quoteWhatsapp.href = whatsappUrl()
    planButtons.forEach(btn => {
      const active = btn.dataset.plan === state.plan
      btn.classList.toggle('is-active', active)
      btn.setAttribute('aria-pressed', String(active))
    })
    priceCards.forEach(card =>
      card.classList.toggle('is-featured', card.dataset.plan === state.plan)
    )
  }

  planButtons.forEach(btn => btn.addEventListener('click', () => {
    state.plan = btn.dataset.plan === 'perpetual' ? 'perpetual' : 'annual'
    renderQuote()
  }))
  pcRange?.addEventListener('input', () => {
    state.pcs = Number(pcRange.value)
    renderQuote()
  })
  $$('.pc-preset').forEach(btn => btn.addEventListener('click', () => {
    const pcs = Number(btn.dataset.pcs)
    state.pcs = pcs
    if (pcRange) pcRange.value = String(Math.min(Number(pcRange.max), pcs))
    renderQuote()
  }))
  $$('[data-quote]').forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault()
    state.plan = btn.dataset.quote === 'perpetual' ? 'perpetual' : 'annual'
    if (pcRange) state.pcs = Number(pcRange.value) || state.pcs
    renderQuote()
    $('#cotizador')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center'
    })
  }))
  if (pcRange) renderQuote()

  /* ── Descargas: servidor y cliente desde GitHub Releases ───────────────── */
  const releaseAsset = (file) => {
    const gh = cfg.github || {}
    if (!gh.owner || !gh.repo || gh.owner === 'TU_USUARIO' || !gh.releaseTag || !file) return ''
    return `https://github.com/${gh.owner}/${gh.repo}/releases/download/${gh.releaseTag}/${encodeURIComponent(file)}`
  }

  const toast = $('#toast')
  let toastTimer = null

  const showToast = (msg, type = '') => {
    if (!toast) return
    toast.textContent = msg
    toast.className = `toast is-visible ${type}`.trim()
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toast.className = 'toast'
    }, 4200)
  }

  $$('[data-download]').forEach(link => {
    const key = link.dataset.download
    const item = cfg.downloads?.[key]
    if (!item) return

    const releaseUrl = releaseAsset(item.file)
    const localPath = typeof item.local === 'string' ? item.local.trim() : ''

    const localPreview = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
    const useLocal = localPath && (localPreview || !releaseUrl)
    link.href = (useLocal ? localPath : releaseUrl) || link.href
    link.toggleAttribute('download', Boolean(useLocal))
  })

  /* ── Copiar SHA-256 ─────────────────────────────────────────────────────── */
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const text = btn.dataset.copy || ''
    try {
      await navigator.clipboard.writeText(text)
      showToast('SHA-256 copiado al portapapeles', 'success')
    } catch {
      showToast('No se pudo copiar. Seleccioná el texto manualmente.', 'error')
    }
  }))

  /* ── Enlaces a GitHub Releases ─────────────────────────────────────────── */
  $$('[data-releases]').forEach(link => {
    const gh = cfg.github || {}
    if (gh.owner && gh.repo && gh.owner !== 'TU_USUARIO') {
      link.href = `https://github.com/${gh.owner}/${gh.repo}/releases`
    } else {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        showToast('Configurá tu usuario y repo de GitHub en js/config.js', 'error')
      })
    }
  })

  /* ── FAQ: mantener un solo abierto ─────────────────────────────────────── */
  const faqs = $$('.faq-item')
  faqs.forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return
    faqs.forEach(other => {
      if (other !== item) other.open = false
    })
  }))

  /* ── Nav activo según sección ──────────────────────────────────────────── */
  const navLinks = $$('.main-nav a[href^="#"]')
  const sections = navLinks
    .map(a => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean)

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        navLinks.forEach(a =>
          a.classList.toggle(
            'is-active',
            a.getAttribute('href') === `#${entry.target.id}`
          )
        )
      })
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 })
    sections.forEach(s => navObserver.observe(s))
  }

  /* ── Botón volver arriba ───────────────────────────────────────────────── */
  backTop?.addEventListener('click', () =>
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth'
    })
  )
})()
