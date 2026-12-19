import { useEffect, useMemo, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    wallet: <><path d="M3 7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v12H5a2 2 0 0 1-2-2V7Z"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-4 3 2 5-6"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const translations = {
  'zh-CN': {
    locale: 'zh-CN', name: '简体中文', brand: '赚钱理财', dashboard: '仪表盘', portfolio: '投资组合', markets: '市场行情', transactions: '交易记录',
    profile: '演示账户', search: '搜索名称或代码', closeSearch: '关闭搜索', notifications: '通知', deposit: '充值', withdraw: '提现',
    demo: '演示模式', demoText: '当前为模拟账户，余额、行情及操作记录仅用于界面体验，不代表真实资产或实际交易。',
    total: '账户总资产', invested: '投资市值', cash: '可用现金', demoGrowth: '演示余额每分钟增加 $1', interfaceOnly: '仅供界面演示',
    allocation: '占总资产', holdings: '项持仓', performance: '投资组合表现', demoData: '演示数据', assetMix: '资产配置', myHoldings: '我的持仓',
    viewAll: '查看全部', asset: '资产', type: '类型', shares: '持有份额', value: '市值', today: '今日涨跌', unitShares: '股',
    marketView: '观察市场', popular: '热门资产', simulated: '模拟行情 · 非实时', code: '代码', price: '市场价格', change: '涨跌幅', action: '操作', reference: '仅供参考',
    accountFlow: '账户流水', recent: '最近交易', status: '状态', time: '时间', amount: '金额', noTransactions: '暂无交易记录', noTransactionText: '充值或提现后，记录会显示在这里。',
    noResults: '没有找到匹配的持仓。', completed: '已完成（演示）', invalidAmount: '请输入大于 0 的有效金额。', insufficient: '提现金额不能超过可用现金余额。',
    depositTo: '充值到演示账户', withdrawRequest: '提现申请', transferText: '此操作仅更新本页面的模拟账户，不会连接银行或发起真实资金交易。',
    available: '可提现余额', confirmDeposit: '确认充值', confirmWithdraw: '确认提现', close: '关闭',
    firstWeek: '第1周', secondWeek: '第2周', thirdWeek: '第3周', fourthWeek: '第4周', now: '现在', needHelp: '需要帮助？', advisor: '联系理财顾问',
  },
  'en-US': {
    locale: 'en-US', name: 'English', brand: 'MoneyEarn', dashboard: 'Dashboard', portfolio: 'Portfolio', markets: 'Markets', transactions: 'Transactions',
    profile: 'Demo account', search: 'Search name or symbol', closeSearch: 'Close search', notifications: 'Notifications', deposit: 'Deposit', withdraw: 'Withdraw',
    demo: 'Demo mode', demoText: 'This is a simulated account. Balances, market data and transactions are for interface demonstration only.',
    total: 'Total assets', invested: 'Invested value', cash: 'Available cash', demoGrowth: 'Demo balance increases by $1 each minute', interfaceOnly: 'For interface demo only',
    allocation: 'Portfolio allocation', holdings: 'holdings', performance: 'Portfolio performance', demoData: 'Demo data', assetMix: 'Asset allocation', myHoldings: 'My holdings',
    viewAll: 'View all', asset: 'Asset', type: 'Type', shares: 'Shares', value: 'Market value', today: 'Today', unitShares: 'shares',
    marketView: 'Market overview', popular: 'Popular assets', simulated: 'Simulated quotes · Not live', code: 'Symbol', price: 'Market price', change: 'Change', action: 'Action', reference: 'Reference only',
    accountFlow: 'Account activity', recent: 'Recent transactions', status: 'Status', time: 'Time', amount: 'Amount', noTransactions: 'No transactions yet', noTransactionText: 'Deposits and withdrawals will appear here.',
    noResults: 'No matching holdings found.', completed: 'Completed (demo)', invalidAmount: 'Enter an amount greater than 0.', insufficient: 'The withdrawal exceeds your available cash.',
    depositTo: 'Deposit to demo account', withdrawRequest: 'Withdrawal request', transferText: 'This only updates the simulated account. No bank or real-money transaction is connected.',
    available: 'Available for withdrawal', confirmDeposit: 'Confirm deposit', confirmWithdraw: 'Confirm withdrawal', close: 'Close',
    firstWeek: 'Week 1', secondWeek: 'Week 2', thirdWeek: 'Week 3', fourthWeek: 'Week 4', now: 'Now', needHelp: 'Need help?', advisor: 'Talk to an advisor',
  },
  'es-ES': {
    locale: 'es-ES', name: 'Español', brand: 'MoneyEarn', dashboard: 'Panel', portfolio: 'Cartera', markets: 'Mercados', transactions: 'Transacciones',
    profile: 'Cuenta de demostración', search: 'Buscar nombre o símbolo', closeSearch: 'Cerrar búsqueda', notifications: 'Notificaciones', deposit: 'Depositar', withdraw: 'Retirar',
    demo: 'Modo demo', demoText: 'Esta es una cuenta simulada. Los saldos, datos y transacciones son solo para demostración.',
    total: 'Total de activos', invested: 'Valor invertido', cash: 'Dinero disponible', demoGrowth: 'El saldo demo aumenta $1 cada minuto', interfaceOnly: 'Solo demostración',
    allocation: 'Asignación', holdings: 'posiciones', performance: 'Rendimiento de la cartera', demoData: 'Datos demo', assetMix: 'Distribución', myHoldings: 'Mis posiciones',
    viewAll: 'Ver todo', asset: 'Activo', type: 'Tipo', shares: 'Participaciones', value: 'Valor', today: 'Hoy', unitShares: 'acciones',
    marketView: 'Resumen del mercado', popular: 'Activos populares', simulated: 'Cotizaciones simuladas · No en vivo', code: 'Símbolo', price: 'Precio', change: 'Cambio', action: 'Acción', reference: 'Solo referencia',
    accountFlow: 'Actividad', recent: 'Transacciones recientes', status: 'Estado', time: 'Hora', amount: 'Importe', noTransactions: 'Sin transacciones', noTransactionText: 'Los depósitos y retiros aparecerán aquí.',
    noResults: 'No se encontraron posiciones.', completed: 'Completado (demo)', invalidAmount: 'Introduce un importe mayor que 0.', insufficient: 'El retiro supera el efectivo disponible.',
    depositTo: 'Depositar en cuenta demo', withdrawRequest: 'Solicitud de retiro', transferText: 'Solo actualiza la cuenta simulada. No se conecta a ningún banco ni fondo real.',
    available: 'Disponible para retirar', confirmDeposit: 'Confirmar depósito', confirmWithdraw: 'Confirmar retiro', close: 'Cerrar',
    firstWeek: 'Semana 1', secondWeek: 'Semana 2', thirdWeek: 'Semana 3', fourthWeek: 'Semana 4', now: 'Ahora', needHelp: '¿Necesitas ayuda?', advisor: 'Hablar con asesor',
  },
  'fr-FR': {
    locale: 'fr-FR', name: 'Français', brand: 'MoneyEarn', dashboard: 'Tableau de bord', portfolio: 'Portefeuille', markets: 'Marchés', transactions: 'Transactions',
    profile: 'Compte démo', search: 'Rechercher un nom ou symbole', closeSearch: 'Fermer la recherche', notifications: 'Notifications', deposit: 'Dépôt', withdraw: 'Retrait',
    demo: 'Mode démo', demoText: 'Compte simulé. Les soldes, cours et transactions sont uniquement destinés à la démonstration.',
    total: 'Actif total', invested: 'Valeur investie', cash: 'Liquidités disponibles', demoGrowth: 'Le solde démo augmente de 1 $ chaque minute', interfaceOnly: 'Démonstration uniquement',
    allocation: 'Répartition', holdings: 'positions', performance: 'Performance du portefeuille', demoData: 'Données démo', assetMix: 'Répartition des actifs', myHoldings: 'Mes positions',
    viewAll: 'Voir tout', asset: 'Actif', type: 'Type', shares: 'Parts', value: 'Valeur', today: 'Aujourd’hui', unitShares: 'actions',
    marketView: 'Vue du marché', popular: 'Actifs populaires', simulated: 'Cotations simulées · Pas en temps réel', code: 'Symbole', price: 'Prix du marché', change: 'Variation', action: 'Action', reference: 'Référence uniquement',
    accountFlow: 'Activité du compte', recent: 'Transactions récentes', status: 'Statut', time: 'Heure', amount: 'Montant', noTransactions: 'Aucune transaction', noTransactionText: 'Les dépôts et retraits apparaîtront ici.',
    noResults: 'Aucune position correspondante.', completed: 'Terminé (démo)', invalidAmount: 'Saisissez un montant supérieur à 0.', insufficient: 'Le retrait dépasse le solde disponible.',
    depositTo: 'Dépôt sur compte démo', withdrawRequest: 'Demande de retrait', transferText: 'Cette opération met uniquement à jour le compte simulé, sans banque ni fonds réel.',
    available: 'Disponible au retrait', confirmDeposit: 'Confirmer le dépôt', confirmWithdraw: 'Confirmer le retrait', close: 'Fermer',
    firstWeek: 'Semaine 1', secondWeek: 'Semaine 2', thirdWeek: 'Semaine 3', fourthWeek: 'Semaine 4', now: 'Maintenant', needHelp: 'Besoin d’aide ?', advisor: 'Contacter un conseiller',
  },
  'de-DE': {
    locale: 'de-DE', name: 'Deutsch', brand: 'MoneyEarn', dashboard: 'Übersicht', portfolio: 'Portfolio', markets: 'Märkte', transactions: 'Transaktionen',
    profile: 'Demo-Konto', search: 'Name oder Symbol suchen', closeSearch: 'Suche schließen', notifications: 'Benachrichtigungen', deposit: 'Einzahlen', withdraw: 'Abheben',
    demo: 'Demo-Modus', demoText: 'Dies ist ein simuliertes Konto. Salden, Kurse und Transaktionen dienen ausschließlich der Demonstration.',
    total: 'Gesamtvermögen', invested: 'Investitionswert', cash: 'Verfügbares Guthaben', demoGrowth: 'Demo-Guthaben steigt jede Minute um 1 $', interfaceOnly: 'Nur Schnittstellendemonstration',
    allocation: 'Verteilung', holdings: 'Positionen', performance: 'Portfolioperformance', demoData: 'Demodaten', assetMix: 'Anlageverteilung', myHoldings: 'Meine Bestände',
    viewAll: 'Alle anzeigen', asset: 'Vermögenswert', type: 'Typ', shares: 'Anteile', value: 'Marktwert', today: 'Heute', unitShares: 'Aktien',
    marketView: 'Marktübersicht', popular: 'Beliebte Vermögenswerte', simulated: 'Simulierte Kurse · Nicht live', code: 'Symbol', price: 'Marktpreis', change: 'Veränderung', action: 'Aktion', reference: 'Nur Referenz',
    accountFlow: 'Kontoverlauf', recent: 'Letzte Transaktionen', status: 'Status', time: 'Zeit', amount: 'Betrag', noTransactions: 'Noch keine Transaktionen', noTransactionText: 'Einzahlungen und Auszahlungen erscheinen hier.',
    noResults: 'Keine passenden Positionen gefunden.', completed: 'Abgeschlossen (Demo)', invalidAmount: 'Geben Sie einen Betrag größer als 0 ein.', insufficient: 'Der Abhebungsbetrag übersteigt das verfügbare Guthaben.',
    depositTo: 'Einzahlung aufs Demo-Konto', withdrawRequest: 'Auszahlungsanfrage', transferText: 'Dies aktualisiert nur das simulierte Konto. Keine Bank oder echte Geldbewegung ist verbunden.',
    available: 'Zur Auszahlung verfügbar', confirmDeposit: 'Einzahlung bestätigen', confirmWithdraw: 'Auszahlung bestätigen', close: 'Schließen',
    firstWeek: 'Woche 1', secondWeek: 'Woche 2', thirdWeek: 'Woche 3', fourthWeek: 'Woche 4', now: 'Jetzt', needHelp: 'Brauchen Sie Hilfe?', advisor: 'Berater kontaktieren',
  },
  'ar-SA': {
    locale: 'ar-SA', name: 'العربية', brand: 'MoneyEarn', dashboard: 'لوحة التحكم', portfolio: 'محفظتي', markets: 'الأسواق', transactions: 'المعاملات',
    profile: 'حساب تجريبي', search: 'البحث بالاسم أو الرمز', closeSearch: 'إغلاق البحث', notifications: 'الإشعارات', deposit: 'إيداع', withdraw: 'سحب',
    demo: 'الوضع التجريبي', demoText: 'هذا حساب محاكاة. الأرصدة والأسعار والمعاملات للعرض فقط وليست معاملات مالية حقيقية.',
    total: 'إجمالي الأصول', invested: 'قيمة الاستثمارات', cash: 'النقد المتاح', demoGrowth: 'يزداد الرصيد التجريبي بمقدار $1 كل دقيقة', interfaceOnly: 'لعرض الواجهة فقط',
    allocation: 'توزيع المحفظة', holdings: 'مراكز', performance: 'أداء المحفظة', demoData: 'بيانات تجريبية', assetMix: 'توزيع الأصول', myHoldings: 'ممتلكاتي',
    viewAll: 'عرض الكل', asset: 'الأصل', type: 'النوع', shares: 'الأسهم', value: 'القيمة السوقية', today: 'اليوم', unitShares: 'سهم',
    marketView: 'نظرة على السوق', popular: 'الأصول الشائعة', simulated: 'أسعار تجريبية · ليست لحظية', code: 'الرمز', price: 'سعر السوق', change: 'التغير', action: 'الإجراء', reference: 'للمرجع فقط',
    accountFlow: 'نشاط الحساب', recent: 'المعاملات الأخيرة', status: 'الحالة', time: 'الوقت', amount: 'المبلغ', noTransactions: 'لا توجد معاملات بعد', noTransactionText: 'ستظهر الإيداعات والسحوبات هنا.',
    noResults: 'لم يتم العثور على مراكز مطابقة.', completed: 'مكتمل (تجريبي)', invalidAmount: 'أدخل مبلغًا أكبر من صفر.', insufficient: 'مبلغ السحب يتجاوز الرصيد المتاح.',
    depositTo: 'إيداع في الحساب التجريبي', withdrawRequest: 'طلب سحب', transferText: 'يتم تحديث الحساب التجريبي فقط ولا يوجد اتصال ببنك أو أموال حقيقية.',
    available: 'متاح للسحب', confirmDeposit: 'تأكيد الإيداع', confirmWithdraw: 'تأكيد السحب', close: 'إغلاق',
    firstWeek: 'الأسبوع 1', secondWeek: 'الأسبوع 2', thirdWeek: 'الأسبوع 3', fourthWeek: 'الأسبوع 4', now: 'الآن', needHelp: 'تحتاج إلى مساعدة؟', advisor: 'التواصل مع مستشار',
  },
}

const holdings = [
  { name: { 'zh-CN': '苹果公司', 'en-US': 'Apple Inc.', 'es-ES': 'Apple Inc.', 'fr-FR': 'Apple Inc.', 'de-DE': 'Apple Inc.', 'ar-SA': 'شركة أبل' }, ticker: 'AAPL', type: { 'zh-CN': '股票', 'en-US': 'Stock', 'es-ES': 'Acción', 'fr-FR': 'Action', 'de-DE': 'Aktie', 'ar-SA': 'سهم' }, shares: 24, value: 11812.16, change: '+2.8%', logo: 'A', color: '#1e1e1e' },
  { name: { 'zh-CN': '特斯拉公司', 'en-US': 'Tesla Inc.', 'es-ES': 'Tesla Inc.', 'fr-FR': 'Tesla Inc.', 'de-DE': 'Tesla Inc.', 'ar-SA': 'شركة تسلا' }, ticker: 'TSLA', type: { 'zh-CN': '股票', 'en-US': 'Stock', 'es-ES': 'Acción', 'fr-FR': 'Action', 'de-DE': 'Aktie', 'ar-SA': 'سهم' }, shares: 12, value: 9312.24, change: '-1.2%', logo: 'T', color: '#d24b4b' },
  { name: { 'zh-CN': '英伟达公司', 'en-US': 'NVIDIA Corp.', 'es-ES': 'NVIDIA Corp.', 'fr-FR': 'NVIDIA Corp.', 'de-DE': 'NVIDIA Corp.', 'ar-SA': 'شركة إنفيديا' }, ticker: 'NVDA', type: { 'zh-CN': '股票', 'en-US': 'Stock', 'es-ES': 'Acción', 'fr-FR': 'Action', 'de-DE': 'Aktie', 'ar-SA': 'سهم' }, shares: 38, value: 13142.08, change: '+4.6%', logo: 'N', color: '#74a83b' },
  { name: { 'zh-CN': '先锋标普500基金', 'en-US': 'Vanguard S&P 500', 'es-ES': 'Vanguard S&P 500', 'fr-FR': 'Vanguard S&P 500', 'de-DE': 'Vanguard S&P 500', 'ar-SA': 'صندوق Vanguard S&P 500' }, ticker: 'VOO', type: { 'zh-CN': 'ETF基金', 'en-US': 'ETF', 'es-ES': 'ETF', 'fr-FR': 'ETF', 'de-DE': 'ETF', 'ar-SA': 'صندوق ETF' }, shares: 8, value: 7920.02, change: '+0.9%', logo: 'V', color: '#b24f55' },
]

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('moneyearn-language') || 'zh-CN')
  const t = translations[language]
  const [active, setActive] = useState('dashboard')
  const [period, setPeriod] = useState('year')
  const [modal, setModal] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [cash, setCash] = useState(6545.68)
  const [transactions, setTransactions] = useState([])
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [today] = useState(() => new Date())

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCash((current) => Math.round((current + 1) * 100) / 100)
    }, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  const navItems = [['dashboard', 'grid', t.dashboard], ['portfolio', 'wallet', t.portfolio], ['markets', 'chart', t.markets], ['transactions', 'clock', t.transactions]]
  const periods = [['day', '1D'], ['week', '1W'], ['month', '1M'], ['year', '1Y']]
  const chartPoints = {
    day: '0,116 60,108 120,112 180,94 240,99 300,82 360,88 420,68 480,72 540,52 600,58 660,38 720,44',
    week: '0,120 60,104 120,112 180,84 240,96 300,72 360,78 420,56 480,64 540,42 600,48 660,28 720,32',
    month: '0,124 60,118 120,106 180,112 240,92 300,96 360,75 420,82 480,58 540,66 600,42 660,48 720,24',
    year: '0,132 60,126 120,118 180,122 240,106 300,92 360,96 420,70 480,74 540,52 600,56 660,34 720,20',
  }
  const invested = holdings.reduce((sum, item) => sum + item.value, 0)
  const total = invested + cash
  const formatMoney = (value) => `$${new Intl.NumberFormat(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)}`
  const filteredHoldings = useMemo(() => holdings.filter((item) =>
    `${item.name[language]} ${item.ticker}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [language, query])

  const changeLanguage = (event) => {
    const next = event.target.value
    setLanguage(next)
    localStorage.setItem('moneyearn-language', next)
  }

  const openTransfer = (type) => { setAmount(''); setError(''); setModal(type) }
  const isDeposit = modal === 'deposit'
  const completeTransfer = (event) => {
    event.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) { setError(t.invalidAmount); return }
    if (!isDeposit && value > cash) { setError(t.insufficient); return }
    setCash((current) => current + (isDeposit ? value : -value))
    setTransactions((current) => [{
      id: Date.now(),
      type: isDeposit ? t.deposit : t.withdraw,
      amount: value,
      date: new Intl.DateTimeFormat(t.locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date()),
      status: t.completed,
      positive: isDeposit,
    }, ...current])
    setModal('')
  }

  const dateLabel = new Intl.DateTimeFormat(t.locale, { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(today)

  const renderHoldings = (items) => (
    <div className="table">
      <div className="table-row table-header"><span>{t.asset}</span><span>{t.type}</span><span>{t.shares}</span><span>{t.value}</span><span>{t.today}</span></div>
      {items.length ? items.map((item) => (
        <div className="table-row" key={item.ticker}>
          <div className="asset"><div className="asset-logo" style={{ background: item.color }}>{item.logo}</div><div><strong>{item.name[language]}</strong><span>{item.ticker}</span></div></div>
          <span className="type">{item.type[language]}</span><span>{item.shares} {t.unitShares}</span><strong>{formatMoney(item.value)}</strong>
          <strong className={item.change.startsWith('-') ? 'negative' : 'positive'}>{item.change}</strong>
        </div>
      )) : <p className="empty-state">{t.noResults}</p>}
    </div>
  )

  return (
    <div className="app-shell" dir={language === 'ar-SA' ? 'rtl' : 'ltr'}>
      <aside className="sidebar">
        <button className="brand" onClick={() => setActive('dashboard')}><span className="brand-mark">M</span><span>{t.brand}</span></button>
        <nav className="nav">
          {navItems.map(([key, icon, label]) => (
            <button key={key} className={active === key ? 'nav-item active' : 'nav-item'} onClick={() => setActive(key)}><Icon name={icon}/><span>{label}</span></button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support"><div><strong>{t.needHelp}</strong><span>{t.advisor}</span></div></div>
          <div className="profile"><div className="avatar">JD</div><div><strong>Jordan Davis</strong><span>{t.profile}</span></div></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><p className="eyebrow">{dateLabel}</p><h1>{navItems.find(([key]) => key === active)?.[2]}</h1></div>
          <div className="top-actions">
            {searchOpen && <input className="search-input" placeholder={t.search} value={query} onChange={(event) => setQuery(event.target.value)} autoFocus/>}
            <button className="icon-btn" aria-label={t.search} onClick={() => { setSearchOpen((open) => !open); setQuery('') }}><Icon name={searchOpen ? 'close' : 'search'}/></button>
            <select className="language-select" value={language} onChange={changeLanguage} aria-label="Language">
              {Object.entries(translations).map(([key, value]) => <option key={key} value={key}>{value.name}</option>)}
            </select>
            <button className="icon-btn notification" aria-label={t.notifications}><Icon name="bell"/><span/></button>
            <button className="primary-btn" onClick={() => openTransfer('deposit')}><Icon name="plus" size={17}/> {t.deposit}</button>
          </div>
        </header>

        <div className="content">
          <div className="demo-notice"><span>{t.demo}</span>{t.demoText}</div>
          {active !== 'markets' && active !== 'transactions' && (
            <section className="stats-grid">
              <article className="stat-card primary-card"><div className="stat-label">{t.total}</div><div className="balance">{formatMoney(total)}</div><div className="gain"><span>{t.demoGrowth}</span><small>{t.interfaceOnly}</small></div></article>
              <article className="stat-card"><div className="stat-label">{t.invested}</div><div className="metric">{formatMoney(invested)}</div><div className="mini-progress"><span style={{ width: `${(invested / total) * 100}%` }}/></div><div className="stat-foot"><span>{t.allocation} {(invested / total * 100).toFixed(1)}%</span><b>{holdings.length} {t.holdings}</b></div></article>
              <article className="stat-card"><div className="stat-label">{t.cash}</div><div className="metric">{formatMoney(cash)}</div><div className="cash-actions"><button onClick={() => openTransfer('deposit')}>{t.deposit}</button><button onClick={() => openTransfer('withdraw')}>{t.withdraw}</button></div></article>
            </section>
          )}

          {active === 'dashboard' && <>
            <section className="panel chart-panel">
              <div className="panel-head"><div><p>{t.performance} <span className="demo-tag">{t.demoData}</span></p><h2>{formatMoney(total)}</h2></div><div className="periods">{periods.map(([key, label]) => <button key={key} className={period === key ? 'selected' : ''} onClick={() => setPeriod(key)}>{label}</button>)}</div></div>
              <div className="chart">
                <svg viewBox="0 0 720 150" preserveAspectRatio="none" aria-label={t.performance}>
                  <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfb45b" stopOpacity=".28"/><stop offset="1" stopColor="#dfb45b" stopOpacity=".02"/></linearGradient></defs>
                  {[20,60,100,140].map((y) => <line key={y} x1="0" y1={y} x2="720" y2={y} className="grid-line"/>)}
                  <polygon points={`0,150 ${chartPoints[period]} 720,150`} fill="url(#area)"/><polyline points={chartPoints[period]} fill="none" stroke="#b8892d" strokeWidth="2.5"/>
                </svg>
              </div>
            </section>
            <section className="panel holdings"><div className="panel-head holdings-head"><div><p>{t.assetMix}</p><h2>{t.myHoldings}</h2></div><button onClick={() => setActive('portfolio')}>{t.viewAll} <Icon name="arrow" size={16}/></button></div>{renderHoldings(filteredHoldings.slice(0, 4))}</section>
          </>}
          {active === 'portfolio' && <section className="panel holdings"><div className="panel-head holdings-head"><div><p>{t.assetMix}</p><h2>{t.myHoldings}</h2></div></div>{renderHoldings(filteredHoldings)}</section>}
          {active === 'markets' && <section className="panel holdings"><div className="panel-head holdings-head"><div><p>{t.marketView}</p><h2>{t.popular}</h2></div><span className="demo-tag">{t.simulated}</span></div><div className="empty-state">AAPL · TSLA · NVDA · MSFT · VOO</div></section>}
          {active === 'transactions' && <section className="panel holdings"><div className="panel-head holdings-head"><div><p>{t.accountFlow}</p><h2>{t.recent}</h2></div></div>{transactions.length ? <div className="table">{transactions.map((item) => <div className="table-row" key={item.id}><strong>{item.type}</strong><span>{item.status}</span><span>{item.date}</span><strong className={item.positive ? 'positive' : ''}>{item.positive ? '+' : '-'}{formatMoney(item.amount)}</strong></div>)}</div> : <div className="empty-state"><strong>{t.noTransactions}</strong><span>{t.noTransactionText}</span></div>}</section>}
        </div>
      </main>

      {modal && <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModal('')}>
        <form className="modal" onSubmit={completeTransfer}>
          <button type="button" className="modal-close" aria-label={t.close} onClick={() => setModal('')}><Icon name="close" size={19}/></button>
          <h2>{isDeposit ? t.depositTo : t.withdrawRequest}</h2><p>{t.transferText}</p>
          <label htmlFor="transfer-amount">{t.amount}</label><div className="amount-input"><span>$</span><input id="transfer-amount" autoFocus type="number" min="0.01" step="0.01" value={amount} onChange={(event) => { setAmount(event.target.value); setError('') }} placeholder="0.00"/></div>
          {!isDeposit && <span className="available-note">{t.available}: {formatMoney(cash)}</span>}
          {error && <p className="form-error" role="alert">{error}</p>}<button className="primary-btn modal-submit" type="submit">{isDeposit ? t.confirmDeposit : t.confirmWithdraw}</button>
        </form>
      </div>}
    </div>
  )
}

export default App
