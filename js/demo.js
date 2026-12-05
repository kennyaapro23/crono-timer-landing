/* CronoTimer — sandbox interactivo independiente de la landing */
(() => {
  'use strict'

  const root = document.querySelector('[data-product-demo]')
  const stage = document.querySelector('[data-demo-stage]')
  if (!root || !stage || stage.dataset.demoReady === 'true') return
  stage.innerHTML = '<div class="sandbox-loading">Cargando demo interactiva…</div>'

  const $$ = (selector, parent = root) => Array.from(parent.querySelectorAll(selector))
  const modeButtons = $$('[data-demo-mode]')
  const moduleGroups = $$('[data-demo-modules]')
  const moduleButtons = $$('[data-demo-module]')
  const modeLabel = root.querySelector('[data-demo-mode-label]')
  const title = root.querySelector('[data-demo-title]')
  const path = root.querySelector('[data-demo-path]')
  const stateLabel = root.querySelector('[data-demo-state]')
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
  const money = value => 'S/ ' + Number(value).toFixed(2)
  const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>'
  const toast = message => {
    const node = document.querySelector('#toast')
    if (node) { node.textContent = message; node.classList.add('is-visible'); window.setTimeout(() => node.classList.remove('is-visible'), 1800) }
  }
  const data = {
    mode: 'server', module: 'stations', station: 'PC 03', loggedIn: false,
    balance: 25, range: 'Hoy', orderFilter: 'all', cart: {}
  }
  const stations = [
    { id: 'PC 01', name: 'Kenny', state: 'active', time: '01:24:08', charge: 4.68, color: 'green' },
    { id: 'PC 02', name: 'Libre', state: 'free', time: '—', charge: 0, color: 'blue' },
    { id: 'PC 03', name: 'María L.', state: 'active', time: '00:42:16', charge: 1.26, color: 'green' },
    { id: 'PC 04', name: 'Mantenimiento', state: 'maintenance', time: '—', charge: 0, color: 'purple' },
    { id: 'PC 05', name: 'Diego R.', state: 'blocked', time: '00:10:32', charge: .52, color: 'amber' },
    { id: 'PC 06', name: 'Libre', state: 'free', time: '—', charge: 0, color: 'blue' }
  ]
  const games = [
    ['Albion Online', 'Steam', 'assets/screenshots/kiosco-tienda.png'],
    ['BOMBANANA! Demo', 'Steam', 'assets/screenshots/panel-pedidos.png'],
    ['Dota 2', 'Steam', 'assets/screenshots/panel-reportes.png'],
    ['Fall Guys', 'Epic Games Store', 'assets/screenshots/panel-clientes.png'],
    ['Roblox', 'Juego local', 'assets/screenshots/panel-estaciones.png']
  ]
  const products = [
    ['cola', 'Coca Cola', 2.5, '🥤', 8], ['choc', 'Chocolate', 2, '🍫', 12],
    ['chips', 'Papas Lay', 1.5, '🍟', 6], ['water', 'Agua mineral', 1.2, '💧', 14]
  ]
  const orders = [
    ['#1042', 'Kenny · PC 01', 'Coca Cola × 1', 2.5, 'Pendiente'],
    ['#1041', 'María L. · PC 03', 'Papas Lay × 2', 3, 'En preparación'],
    ['#1040', 'Diego R. · PC 05', 'Chocolate × 1', 2, 'Entregado']
  ]
  const customers = [
    ['kennyaa', 'Kenny Aquino Amachi', 'PC 01', 495.27, 12],
    ['marial', 'María López', 'PC 03', 28.5, 7],
    ['diegor', 'Diego Rojas', 'PC 05', 12, 3],
    ['visitante', 'Visitante libre', '—', 0, 0]
  ]
  const status = value => ({ active: 'Activa', free: 'Libre', maintenance: 'Mantenimiento', blocked: 'Bloqueada' }[value] || value)
  const renderStations = () => {
    const selected = stations.find(item => item.id === data.station) || stations[0]
    return '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">PANEL DE ADMINISTRACIÓN</span><h3>Estaciones</h3><p>Selecciona una PC para ver sus acciones.</p></div><div class="sandbox-head-actions"><button class="sandbox-ghost" data-demo-action="refresh">' + icon('refresh') + ' Actualizar</button><button class="sandbox-primary" data-demo-action="new-session">' + icon('zap') + ' Nueva sesión</button></div></div>' +
      '<div class="sandbox-kpis"><div><span>ACTIVAS</span><strong>2</strong><small>en curso</small></div><div><span>LIBRES</span><strong>2</strong><small>listas</small></div><div><span>SESIONES</span><strong>6</strong><small>hoy</small></div><div><span>CAJA HOY</span><strong>' + money(512.7) + '</strong><small>+8.4%</small></div></div>' +
      '<div class="station-layout"><div class="station-grid">' + stations.map(item => '<button class="station-card ' + item.color + (item.id === data.station ? ' is-selected' : '') + '" data-demo-action="select-station" data-station="' + item.id + '"><span class="station-card-top"><strong>' + item.id + '</strong><i class="station-dot"></i></span><span class="station-monitor">' + icon('monitor') + '<b>' + (item.state === 'active' || item.state === 'blocked' ? item.time : '—') + '</b></span><span class="station-card-name">' + item.name + '</span><span class="station-card-state">' + status(item.state) + (item.charge ? ' · ' + money(item.charge) : '') + '</span></button>').join('') + '</div><aside class="station-detail"><div class="detail-heading"><span>PC seleccionada</span><strong>' + selected.id + '</strong></div><div class="detail-row"><span>Cliente</span><b>' + selected.name + '</b></div><div class="detail-row"><span>Plan</span><b>' + (selected.state === 'active' ? 'Prepago · saldo' : 'Tarifa abierta') + '</b></div><div class="detail-row"><span>Tiempo</span><b>' + selected.time + '</b></div><div class="detail-row"><span>Cobro actual</span><b class="money">' + money(selected.charge) + '</b></div><div class="detail-actions">' + ['Vender', 'Poner límite', 'Nota', 'Ver pantalla', 'Terminar', 'Apagar'].map(action => '<button data-demo-action="station-action" data-action="' + action + '">' + action + '</button>').join('') + '</div></aside></div>'
  }
  const renderSessions = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">OPERACIÓN</span><h3>Sesiones activas</h3><p>El tiempo respeta la tarifa elegida y solo cambia con una ampliación manual.</p></div><button class="sandbox-primary" data-demo-action="new-session">' + icon('zap') + ' Iniciar sesión</button></div><div class="sandbox-table-wrap"><table class="sandbox-table"><thead><tr><th>PC</th><th>Cliente</th><th>Plan</th><th>Inicio</th><th>Tiempo</th><th>Cobro</th><th></th></tr></thead><tbody>' + stations.filter(item => item.state === 'active' || item.state === 'blocked').map(item => '<tr><td><b>' + item.id + '</b></td><td>' + item.name + '</td><td><span class="table-tag green">Saldo</span></td><td>19:12</td><td class="mono">' + item.time + '</td><td class="money">' + money(item.charge) + '</td><td><button class="table-action" data-demo-action="extend-session" data-station="' + item.id + '">+30 min</button></td></tr>').join('') + '</tbody></table></div><div class="sandbox-note">' + icon('wifi') + '<span>Prepago: la duración no aumenta automáticamente.</span></div>'
  const renderCash = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">CAJA</span><h3>Ingresos y movimientos</h3><p>Cobros PC y recargas juntos; productos tienda siempre separados.</p></div><div class="cash-range">' + ['Hoy', 'Semana', 'Mes', 'Año'].map(range => '<button class="' + (data.range === range ? 'is-active' : '') + '" data-demo-action="cash-range" data-range="' + range + '">' + range + '</button>').join('') + '</div></div><div class="cash-cards"><div><span>COBROS + RECARGAS</span><strong>' + money(564.82) + '</strong><small>historial conjunto</small></div><div><span>PRODUCTOS TIENDA</span><strong class="violet">' + money(20) + '</strong><small>separado</small></div><div><span>EGRESOS</span><strong class="danger">−' + money(1) + '</strong><small>retiros</small></div><div><span>TOTAL CAJA</span><strong>' + money(583.82) + '</strong><small>' + data.range + '</small></div></div><div class="cash-history"><div class="cash-history-head"><strong>Historial · ' + data.range + '</strong><button class="sandbox-ghost" data-demo-action="cash-detail">Ver movimientos</button></div>' + [['08:01', 'Cobro PC', 'Kenny · PC 01', '+S/ 1.50', 'green'], ['07:42', 'Recarga', '@kennyaa · saldo', '+S/ 50.00', 'blue'], ['07:35', 'Producto tienda', 'Coca Cola · pedido #1042', '+S/ 2.50', 'violet'], ['07:10', 'Cobro PC', 'María L. · PC 03', '+S/ 3.00', 'green']].map(row => '<div class="cash-row"><span class="mono">' + row[0] + '</span><span class="table-tag ' + row[4] + '">' + row[1] + '</span><span>' + row[2] + '</span><b class="' + row[4] + '">' + row[3] + '</b></div>').join('') + '</div>'
  const renderOrders = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">TIENDA</span><h3>Pedidos</h3><p>Entrega, cambia estado y conserva el historial de cada pedido.</p></div><span class="notification-pill">3 pendientes</span></div><div class="order-tabs">' + [['all', 'Todos'], ['pending', 'Pendientes'], ['done', 'Entregados']].map(tab => '<button class="' + (data.orderFilter === tab[0] ? 'is-active' : '') + '" data-demo-action="order-filter" data-filter="' + tab[0] + '">' + tab[1] + '</button>').join('') + '</div><div class="order-list">' + orders.filter(order => data.orderFilter === 'all' || (data.orderFilter === 'pending' ? order[4] !== 'Entregado' : order[4] === 'Entregado')).map(order => '<article class="order-row"><div class="order-id"><strong>' + order[0] + '</strong><span>' + order[1] + '</span></div><div class="order-items">' + order[2] + '</div><div><b>' + money(order[3]) + '</b><span class="table-tag ' + (order[4] === 'Entregado' ? 'green' : 'amber') + '">' + order[4] + '</span></div><button class="table-action" data-demo-action="order-status" data-order="' + order[0] + '">' + (order[4] === 'Entregado' ? 'Reabrir' : 'Marcar entregado') + '</button></article>').join('') + '</div>'
  const renderCustomers = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">CLIENTES</span><h3>Cuentas y saldos</h3><p>Consulta saldo, sesiones y recarga sin abandonar el panel.</p></div><button class="sandbox-primary" data-demo-action="new-customer">+ Registrar cliente</button></div><div class="customer-search">' + icon('scan') + '<input aria-label="Buscar cliente" placeholder="Buscar por nombre, usuario o DNI..." data-demo-search /></div><div class="customer-list">' + customers.map(customer => '<article class="customer-row"><div class="avatar">' + customer[1].split(' ').map(part => part[0]).slice(0, 2).join('') + '</div><div class="customer-main"><strong>' + customer[1] + '</strong><span>@' + customer[0] + ' · ' + customer[2] + '</span></div><div><span class="customer-balance">' + money(customer[3]) + '</span><small>' + customer[4] + ' sesiones</small></div><button class="table-action" data-demo-action="recharge" data-user="' + customer[0] + '">Recargar</button></article>').join('') + '</div>'
  const renderReports = () => '<div class="sandbox-panel-head"><div><span class="sandbox-kicker">REPORTES</span><h3>Resumen del local</h3><p>Compara ingresos y ocupación por periodo.</p></div><button class="sandbox-ghost" data-demo-action="export-report">' + icon('download') + ' Exportar</button></div><div class="report-cards"><div><span>INGRESOS DEL MES</span><strong>' + money(12840.5) + '</strong><small>↑ 12.8% vs. mes anterior</small></div><div><span>HORAS VENDIDAS</span><strong>842 h</strong><small>71% de ocupación</small></div><div><span>TICKET PROMEDIO</span><strong>' + money(8.42) + '</strong><small>por sesión</small></div></div><div class="report-chart"><div class="chart-head"><strong>Ingresos por día</strong><span>Agosto 2026</span></div><div class="bars">' + [38, 54, 42, 68, 61, 78, 92, 70, 84, 66, 98, 76, 88, 72].map((height, index) => '<span style="--bar-height:' + height + '%" title="Día ' + (index + 1) + '"></span>').join('') + '</div><div class="chart-axis"><span>01</span><span>07</span><span>14</span><span>21</span><span>28</span></div></div>'
  const renderLogin = () => data.loggedIn ? '<div class="client-session-card"><div class="client-brand-lock">' + icon('check') + '</div><span class="sandbox-kicker">SESIÓN ACTIVA</span><h3>PC 07 · Kenny</h3><p>Tu cuenta está conectada y lista para jugar.</p><div class="client-session-stats"><div><span>TIEMPO RESTANTE</span><strong>01:41:18</strong></div><div><span>SALDO ACTUAL</span><strong>' + money(data.balance) + '</strong></div></div><button class="sandbox-ghost" data-demo-action="client-logout">Cerrar demo</button></div>' : '<div class="client-login-card"><div class="client-login-visual"><span class="client-lock">' + icon('lock') + '</span><strong>CronoTimer</strong><small>PC 07 · Disponible</small><span class="client-clock">09:32 p. m.</span></div><form class="client-login-form" data-demo-login><span class="sandbox-kicker">PC 07 · ACCESO</span><h3>Iniciar sesión</h3><label>Usuario<input name="user" placeholder="Tu usuario" autocomplete="off" /></label><label>Contraseña<input name="password" type="password" placeholder="Tu contraseña" /></label><button class="sandbox-primary" type="submit">Entrar ' + icon('arrow-right') + '</button><p>¿Sin cuenta? Pide al operador que inicie tu sesión.</p></form></div>'
  const renderGames = () => '<div class="client-panel-head"><div><span class="sandbox-kicker">BIBLIOTECA</span><h3>Juegos y aplicaciones <small>(5)</small></h3><p>Accesos configurados por el operador para esta PC.</p></div><div class="client-search">' + icon('scan') + '<input placeholder="Buscar juegos" aria-label="Buscar juegos" /></div></div><div class="client-filter-row"><button class="is-active">Todos</button><button>Steam</button><button>Epic Games Store</button><button>Juego local</button></div><div class="game-grid">' + games.map(game => '<article class="game-card"><div class="game-art" style="--game-image:url(' + game[2] + ')"><span class="game-platform">' + game[1] + '</span><button data-demo-action="launch-game" data-game="' + game[0] + '">' + icon('play') + '</button></div><strong>' + game[0] + '</strong><small>' + game[1] + '</small></article>').join('') + '</div>'
  const cartEntries = () => Object.entries(data.cart).filter(([, quantity]) => quantity > 0)
  const cartTotal = () => cartEntries().reduce((sum, [id, quantity]) => { const product = products.find(item => item[0] === id); return sum + (product ? product[2] * quantity : 0) }, 0)
  const renderStore = () => '<div class="client-panel-head"><div><span class="sandbox-kicker">TIENDA</span><h3>Compra desde tu PC</h3><p>El saldo se descuenta al confirmar el pedido.</p></div><div class="client-balance-badge"><span>Saldo</span><strong>' + money(data.balance) + '</strong></div></div><div class="store-layout"><div class="product-grid">' + products.map(product => '<article class="product-card"><div class="product-emoji">' + product[3] + '</div><div><strong>' + product[1] + '</strong><small>' + product[4] + ' disponibles</small></div><b>' + money(product[2]) + '</b><button data-demo-action="cart-add" data-product="' + product[0] + '">+ Agregar</button></article>').join('') + '</div><aside class="cart-panel"><div class="cart-panel-head"><strong>Mi carrito</strong><span>' + cartEntries().reduce((sum, [, quantity]) => sum + quantity, 0) + ' artículos</span></div>' + (cartEntries().map(([id, quantity]) => { const product = products.find(item => item[0] === id); return '<div class="cart-row"><span>' + product[3] + '</span><div><strong>' + product[1] + '</strong><small>' + quantity + ' × ' + money(product[2]) + '</small></div><b>' + money(product[2] * quantity) + '</b></div>' }).join('') || '<div class="cart-empty">' + icon('bag') + '<span>Tu carrito está vacío</span></div>') + '<div class="cart-total"><span>Total</span><strong>' + money(cartTotal()) + '</strong></div><button class="sandbox-primary full" data-demo-action="checkout" ' + (!cartTotal() ? 'disabled' : '') + '>Confirmar pedido</button>' + (cartTotal() > data.balance ? '<small class="insufficient">' + icon('alert') + ' Saldo insuficiente</small>' : '') + '</aside></div>'
  const renderSession = () => '<div class="client-session-view"><span class="client-live-badge">' + icon('zap') + ' SESIÓN ACTIVA</span><span class="sandbox-kicker">PC 07 · KENNY</span><h3>Mi sesión</h3><div class="session-timer">00:48:16</div><div class="session-cost"><span>PRECIO ACTUAL</span><strong>' + money(1.5) + '</strong><small>Tarifa por minuto · saldo</small></div><div class="session-progress"><span style="width:64%"></span></div><div class="client-session-actions"><button class="sandbox-primary" data-demo-action="open-games">' + icon('grid') + ' Ver juegos</button><button class="sandbox-ghost" data-demo-action="request-operator">Pedir al operador</button></div><p class="client-help">Para extender o terminar tu sesión, acude al operador.</p></div>'
  const renderHistory = () => '<div class="client-panel-head"><div><span class="sandbox-kicker">HISTORIAL</span><h3>Movimientos de Kenny</h3><p>Sesiones, recargas y compras ordenadas por fecha.</p></div><div class="client-balance-badge"><span>Saldo actual</span><strong>' + money(data.balance) + '</strong></div></div><div class="history-list"><div class="history-day">Jueves, 03 de diciembre</div>' + [['07:42 p. m.', 'Sesión', 'Tiempo jugado 7m · PC 07', '−S/ 0.13', 'red'], ['07:19 p. m.', 'Sesión', 'Tiempo jugado 30s · PC 07', '−S/ 0.02', 'red'], ['02:15 p. m.', 'Recarga', 'Saldo inicial · por @admin', '+S/ 500.00', 'blue'], ['01:58 p. m.', 'Tienda', 'Coca Cola · pedido #1042', '−S/ 2.50', 'violet']].map(row => '<div class="history-row"><span class="mono">' + row[0] + '</span><span class="table-tag ' + row[4] + '">' + row[1] + '</span><div><strong>' + row[2] + '</strong><small>Saldo · CronoTimer</small></div><b class="' + row[4] + '">' + row[3] + '</b></div>').join('') + '</div>'
  const renderers = { stations: renderStations, sessions: renderSessions, cash: renderCash, orders: renderOrders, customers: renderCustomers, reports: renderReports, 'client-login': renderLogin, 'client-games': renderGames, 'client-store': renderStore, 'client-session': renderSession, 'client-history': renderHistory }
  const meta = { server: { stations: ['Mapa de estaciones en vivo', 'panel / estaciones', 'Operando'], sessions: ['Sesiones activas', 'panel / sesiones', 'En tiempo real'], cash: ['Caja y movimientos', 'panel / caja', 'Auditable'], orders: ['Pedidos y stock', 'panel / pedidos', 'Actualizado'], customers: ['Clientes y saldos', 'panel / clientes', 'Protegido'], reports: ['Reportes y métricas', 'panel / reportes', 'Listo para revisar'] }, client: { 'client-login': ['Acceso del cliente en pantalla completa', 'cliente / acceso', 'Disponible'], 'client-games': ['Juegos y aplicaciones', 'cliente / juegos', 'Personalizable'], 'client-store': ['Tienda con saldo disponible', 'cliente / tienda', 'Saldo protegido'], 'client-session': ['Mi sesión: tiempo y saldo actual', 'cliente / mi sesión', 'Sincronizada'], 'client-history': ['Historial del cliente', 'cliente / historial', 'Disponible'] } }
  const sync = () => {
    const item = meta[data.mode][data.module]
    if (!item) return
    modeLabel && (modeLabel.textContent = data.mode === 'server' ? 'Servidor' : 'Cliente')
    title && (title.textContent = item[0])
    path && (path.textContent = item[1])
    stateLabel && (stateLabel.textContent = item[2])
    stage.innerHTML = renderers[data.module]()
    modeButtons.forEach(button => { const active = button.dataset.demoMode === data.mode; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)) })
    moduleGroups.forEach(group => { group.hidden = group.dataset.demoModules !== data.mode })
    moduleButtons.forEach(button => { const active = button.dataset.demoModule === data.module && button.closest('[data-demo-modules]')?.dataset.demoModules === data.mode; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)) })
    stage.parentElement?.classList.add('demo-ready')
  }
  const setMode = mode => { data.mode = mode; data.module = mode === 'server' ? 'stations' : 'client-login'; sync() }
  modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.demoMode)))
  moduleButtons.forEach(button => button.addEventListener('click', () => { data.mode = button.closest('[data-demo-modules]')?.dataset.demoModules || data.mode; data.module = button.dataset.demoModule; sync() }))
  stage.addEventListener('submit', event => { if (!event.target.matches('[data-demo-login]')) return; event.preventDefault(); data.loggedIn = true; toast('Sesión demo iniciada en PC 07'); sync() })
  stage.addEventListener('click', event => {
    const target = event.target.closest('[data-demo-action]')
    if (!target) return
    const action = target.dataset.demoAction
    if (action === 'select-station') data.station = target.dataset.station
    if (action === 'cash-range') data.range = target.dataset.range
    if (action === 'order-filter') data.orderFilter = target.dataset.filter
    if (action === 'recharge') { data.balance += 10; toast('Recarga demo aplicada: +S/ 10.00') }
    if (action === 'cart-add') { data.cart[target.dataset.product] = (data.cart[target.dataset.product] || 0) + 1; toast('Producto añadido al carrito') }
    if (action === 'checkout') { const total = cartTotal(); if (total > data.balance) toast('Saldo insuficiente para confirmar el pedido'); else { data.balance -= total; data.cart = {}; toast('Pedido enviado al operador') } }
    if (action === 'client-logout') { data.loggedIn = false; toast('Sesión demo cerrada') }
    if (action === 'open-games') { data.mode = 'client'; data.module = 'client-games' }
    if (action === 'launch-game') toast('Abriendo ' + target.dataset.game)
    if (action === 'station-action') toast(target.dataset.action + ' ejecutado en ' + data.station)
    if (['refresh', 'new-session', 'extend-session', 'cash-detail', 'order-status', 'new-customer', 'export-report', 'request-operator'].includes(action)) toast('Acción demo ejecutada')
    sync()
  })
  stage.dataset.demoReady = 'true'
  try {
    sync()
  } catch (error) {
    console.error('CronoTimer sandbox bootstrap error', error)
    stage.innerHTML = '<div class="sandbox-error"><strong>No se pudo cargar esta vista de demo.</strong><code>' + esc(error?.message || String(error)) + '</code></div>'
  }
})()
