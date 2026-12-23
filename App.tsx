import { useEffect, useState, type FormEvent } from 'react'
import {
  Activity, Archive, ArrowUpRight, Atom, Bell, BookOpen, BrainCircuit, BriefcaseBusiness,
  CalendarDays, Check, ChevronDown, Command, Cpu, FolderKanban, Gauge, Home, Layers3,
  Lightbulb, LogOut, Menu, Plus, Search, Settings2, ShieldCheck, Sparkles, Wallet, X
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from './lib/supabase'
import type { ModuleId, Project } from './types'

const nav: { id: ModuleId; label: string; icon: typeof Home; group: string }[] = [
  { id: 'overview', label: 'Обзор', icon: Home, group: 'WORKSPACE' },
  { id: 'command', label: 'Командный центр', icon: Command, group: 'WORKSPACE' },
  { id: 'knowledge', label: 'База знаний', icon: BookOpen, group: 'WORKSPACE' },
  { id: 'finance', label: 'Финансы', icon: Wallet, group: 'TOOLS' },
  { id: 'laboratory', label: 'Лаборатория', icon: Atom, group: 'TOOLS' },
  { id: 'intelligence', label: 'Аналитика', icon: BrainCircuit, group: 'TOOLS' },
  { id: 'control', label: 'Интеграции', icon: Cpu, group: 'SYSTEM' },
  { id: 'universe', label: 'Universe', icon: Layers3, group: 'SYSTEM' },
]

const demoProjects: Project[] = [
  { id: '1', name: 'MyLab Core', description: 'Основа персональной цифровой системы', status: 'active', progress: 38, updated: 'Сегодня', accent: 'violet' },
  { id: '2', name: 'Engineering Lab', description: 'Инженерные инструменты и расчёты', status: 'planning', progress: 12, updated: 'Вчера', accent: 'cyan' },
  { id: '3', name: 'Personal Archive', description: 'Знания, заметки и документы', status: 'active', progress: 64, updated: '18 дек.', accent: 'amber' },
]

const moduleCopy: Record<ModuleId, { title: string; subtitle: string; icon: typeof Home }> = {
  overview: { title: 'Добро пожаловать в MyLab', subtitle: 'Твой персональный цифровой командный центр.', icon: Home },
  command: { title: 'Командный центр', subtitle: 'Проекты, задачи, цели и приоритеты в одном месте.', icon: FolderKanban },
  knowledge: { title: 'База знаний', subtitle: 'Идеи, документы, заметки и связи между ними.', icon: BookOpen },
  finance: { title: 'Финансы', subtitle: 'Личный бюджет и финансовая аналитика.', icon: Wallet },
  laboratory: { title: 'Лаборатория', subtitle: 'Пространство для инженерных и творческих разработок.', icon: Atom },
  intelligence: { title: 'Аналитика', subtitle: 'Показатели, отчёты и наблюдение за прогрессом.', icon: BrainCircuit },
  control: { title: 'Интеграции', subtitle: 'Подключения, устройства и автоматизация.', icon: Cpu },
  universe: { title: 'Universe', subtitle: 'Визуальная карта проектов, знаний и целей.', icon: Layers3 },
}

function App() {
  const [active, setActive] = useState<ModuleId>('overview')
  const [mobileNav, setMobileNav] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [userEmail, setUserEmail] = useState('demo@mylab.local')
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [projects, setProjects] = useState<Project[]>(demoProjects)
  const [showNewProject, setShowNewProject] = useState(false)
  const [newProjectName, setNewProjectName] = useState('')
  const [search, setSearch] = useState('')
  const demoMode = !isSupabaseConfigured

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user.email) setUserEmail(data.session.user.email)
      else setUserEmail('')
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? '')
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  async function handleAuth(e: FormEvent) {
    e.preventDefault(); setAuthError(''); setAuthBusy(true)
    if (!supabase) { setAuthError('Supabase ещё не подключён. Сейчас доступен только демонстрационный режим.'); setAuthBusy(false); return }
    const result = authMode === 'signup'
      ? await supabase.auth.signUp({ email: authEmail, password: authPassword })
      : await supabase.auth.signInWithPassword({ email: authEmail, password: authPassword })
    if (result.error) setAuthError(result.error.message)
    else if (authMode === 'signup' && !result.data.session) setAuthError('Проверь почту и подтверди регистрацию.')
    setAuthBusy(false)
  }

  async function logout() {
    if (supabase) await supabase.auth.signOut()
    setUserEmail('')
    setShowProfile(false)
  }

  function addProject(e: FormEvent) {
    e.preventDefault()
    if (!newProjectName.trim()) return
    setProjects(p => [{ id: crypto.randomUUID(), name: newProjectName.trim(), description: 'Новый проект MyLab', status: 'planning', progress: 0, updated: 'Только что', accent: 'violet' }, ...p])
    setNewProjectName(''); setShowNewProject(false)
  }

  if (!userEmail) return <div className="auth-screen"><div className="auth-card"><div className="brand-mark large"><Atom size={27}/></div><div className="eyebrow">PERSONAL COMMAND CENTER</div><h1>MyLab<span>.</span></h1><p className="muted">Твоё пространство для идей, проектов и решений.</p><form onSubmit={handleAuth} className="auth-form"><label>Email<input type="email" value={authEmail} onChange={e=>setAuthEmail(e.target.value)} placeholder="you@example.com" required /></label><label>Пароль<input type="password" value={authPassword} onChange={e=>setAuthPassword(e.target.value)} placeholder="Минимум 6 символов" minLength={6} required /></label>{authError && <div className="error-text">{authError}</div>}<button className="primary-btn full" disabled={authBusy}>{authBusy ? 'Подождите…' : authMode === 'login' ? 'Войти в MyLab' : 'Создать аккаунт'}</button></form><button className="text-btn" onClick={()=>{setAuthMode(authMode==='login'?'signup':'login');setAuthError('')}}>{authMode==='login'?'Нет аккаунта? Зарегистрироваться':'Уже есть аккаунт? Войти'}</button>{!isSupabaseConfigured && <div className="auth-note"><ShieldCheck size={15}/> Деморежим: для настоящих аккаунтов нужно подключить отдельный проект Supabase.</div>}</div></div>

  const copy = moduleCopy[active]
  const filteredProjects = projects.filter(p => `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase()))

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?'open':''}`}>
      <div className="brand-row"><div className="brand-mark"><Atom size={21}/></div><div className="brand-name">MyLab<span>.</span><small>PERSONAL SYSTEM</small></div><button className="icon-btn mobile-close" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">M</div><div><strong>My Workspace</strong><small>Personal space</small></div><ChevronDown size={15}/></div>
      {['WORKSPACE','TOOLS','SYSTEM'].map(group=><div className="nav-group" key={group}><div className="nav-label">{group}</div>{nav.filter(n=>n.group===group).map(item=>{const I=item.icon;return <button key={item.id} className={`nav-item ${active===item.id?'active':''}`} onClick={()=>{setActive(item.id);setMobileNav(false)}}><I size={17}/><span>{item.label}</span>{item.id==='command'&&<span className="nav-count">3</span>}</button>})}</div>)}
      <div className="sidebar-bottom"><div className="system-status"><span className="status-dot"/><span>Система активна</span><span className="status-version">v0.1</span></div><button className="nav-item" onClick={()=>setActive('control')}><Settings2 size={17}/><span>Настройки</span></button><div className="user-card" onClick={()=>setShowProfile(!showProfile)}><div className="user-avatar">{userEmail.slice(0,1).toUpperCase()}</div><div className="user-info"><strong>{userEmail.split('@')[0]}</strong><small>{demoMode?'DEMO USER':'MEMBER'}</small></div><ChevronDown size={15}/></div>{showProfile&&<div className="profile-pop"><div className="profile-email">{userEmail}</div><button onClick={logout}><LogOut size={15}/> Выйти</button></div>}</div>
    </aside>
    {mobileNav&&<div className="scrim" onClick={()=>setMobileNav(false)}/>}
    <main className="main-area">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-toggle" onClick={()=>setMobileNav(true)}><Menu size={20}/></button><div className="breadcrumb">MYLAB <span>/</span> {active.toUpperCase()}</div></div><div className="top-actions"><div className="search-box"><Search size={15}/><input placeholder="Поиск по MyLab…" value={search} onChange={e=>setSearch(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn notification-btn" title="Уведомления"><Bell size={18}/><i/></button><button className="top-avatar" onClick={()=>setShowProfile(!showProfile)}>{userEmail.slice(0,1).toUpperCase()}</button></div></header>
      <div className="content-wrap">
        <div className="page-heading"><div><div className="eyebrow"><span className="live-dot"/> PERSONAL INTELLIGENCE SYSTEM</div><h1>{copy.title}</h1><p>{copy.subtitle}</p></div><div className="heading-date"><CalendarDays size={15}/>{new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',weekday:'long'}).format(new Date())}</div></div>
        {active==='overview' ? <>
          <section className="hero-panel"><div className="hero-copy"><div className="hero-kicker"><Sparkles size={14}/> YOUR SPACE. YOUR SYSTEM.</div><h2>Создавай.<br/><em>Исследуй.</em> Управляй.</h2><p>Все твои идеи, проекты и инструменты — в одном интеллектуальном пространстве.</p><button className="hero-btn" onClick={()=>setActive('command')}>Открыть командный центр <ArrowUpRight size={16}/></button></div><div className="hero-orb-wrap"><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-core"><Atom size={48}/></div><div className="orb-tag tag-top"><span/> SYSTEM ONLINE</div><div className="orb-tag tag-bottom">CORE // 001</div></div><div className="hero-grid"/></section>
          <div className="section-head"><div><div className="eyebrow">OVERVIEW</div><h2>Состояние системы</h2></div><span className="muted small">DEMO DATA</span></div>
          <section className="stats-grid"><Stat icon={FolderKanban} label="Активные проекты" value={String(projects.filter(p=>p.status==='active').length).padStart(2,'0')} trend="В работе" tone="violet"/><Stat icon={Check} label="Задачи на сегодня" value="04" trend="Демо-показатель" tone="cyan"/><Stat icon={Lightbulb} label="Идей в архиве" value="12" trend="Демо-показатель" tone="amber"/><Stat icon={Activity} label="Активность" value="86%" trend="Демо-показатель" tone="green"/></section>
          <div className="dashboard-grid"><section className="panel projects-panel"><div className="panel-head"><div><div className="eyebrow">COMMAND</div><h3>Текущие проекты</h3></div><button className="small-action" onClick={()=>setShowNewProject(true)}><Plus size={15}/> Новый проект</button></div><div className="project-list">{filteredProjects.map(p=><ProjectRow key={p.id} project={p} onClick={()=>setActive('command')}/>)}{filteredProjects.length===0&&<div className="empty-state">Ничего не найдено.</div>}</div><button className="panel-link" onClick={()=>setActive('command')}>Все проекты <ArrowUpRight size={14}/></button></section>
          <section className="panel ai-panel"><div className="panel-head"><div><div className="eyebrow">INTELLIGENCE</div><h3>NEXUS AI CORE</h3></div><span className="core-status"><i/> STANDBY</span></div><div className="ai-visual"><div className="ai-halo"><BrainCircuit size={34}/></div><div className="ai-lines"/></div><p className="ai-description">Интеллектуальное ядро будет подключено отдельным этапом. Здесь появится единая точка взаимодействия с твоими данными и инструментами.</p><button className="ai-launch" onClick={()=>setActive('intelligence')}>Открыть Intelligence <ArrowUpRight size={15}/></button></section></div>
          <section className="bottom-grid"><div className="panel quick-panel"><div className="panel-head"><div><div className="eyebrow">QUICK ACCESS</div><h3>Быстрый запуск</h3></div></div><div className="quick-grid"><Quick icon={FolderKanban} title="Новый проект" onClick={()=>setShowNewProject(true)}/><Quick icon={BookOpen} title="Добавить заметку" onClick={()=>setActive('knowledge')}/><Quick icon={Wallet} title="Финансы" onClick={()=>setActive('finance')}/><Quick icon={Atom} title="Лаборатория" onClick={()=>setActive('laboratory')}/></div></div><div className="panel activity-panel"><div className="panel-head"><div><div className="eyebrow">SYSTEM LOG</div><h3>Последняя активность</h3></div><Archive size={16} className="muted"/></div><div className="activity-row"><span className="activity-icon violet-bg"><Sparkles size={14}/></span><div><strong>MyLab Core создан</strong><small>Старт нового пространства</small></div><time>Сейчас</time></div><div className="activity-row"><span className="activity-icon cyan-bg"><ShieldCheck size={14}/></span><div><strong>Демо-среда запущена</strong><small>Ожидает подключения Supabase</small></div><time>Сейчас</time></div></div></section>
        </> : <ModulePlaceholder active={active} title={copy.title} description={copy.subtitle} onBack={()=>setActive('overview')}/>}
        <footer className="footer"><span>MYLAB // PERSONAL COMMAND CENTER</span><span>BUILD 0.1.0 · {isSupabaseConfigured?'SUPABASE READY':'DEMO ENVIRONMENT'}</span></footer>
      </div>
    </main>
    {showNewProject&&<div className="modal-backdrop" onClick={()=>setShowNewProject(false)}><form className="modal" onClick={e=>e.stopPropagation()} onSubmit={addProject}><button type="button" className="modal-close" onClick={()=>setShowNewProject(false)}><X size={18}/></button><div className="eyebrow">COMMAND / PROJECTS</div><h2>Новый проект</h2><p className="muted">Создай пространство для новой идеи.</p><label>Название проекта<input autoFocus value={newProjectName} onChange={e=>setNewProjectName(e.target.value)} placeholder="Например, Smart Home" required/></label><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowNewProject(false)}>Отмена</button><button className="primary-btn">Создать проект</button></div></form></div>}
  </div>
}

function Stat({icon:Icon,label,value,trend,tone}:{icon:typeof Home;label:string;value:string;trend:string;tone:string}){return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={17}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-trend">{trend}</div></div>}
function ProjectRow({project,onClick}:{project:Project;onClick:()=>void}){return <button className="project-row" onClick={onClick}><span className={`project-symbol ${project.accent}`}><BriefcaseBusiness size={17}/></span><span className="project-main"><strong>{project.name}</strong><small>{project.description}</small><span className="progress-track"><i style={{width:`${project.progress}%`}}/></span></span><span className="project-meta"><span className={`project-status ${project.status}`}>{project.status==='active'?'Активен':'Планирование'}</span><small>{project.progress}% · {project.updated}</small></span><ArrowUpRight size={15} className="row-arrow"/></button>}
function Quick({icon:Icon,title,onClick}:{icon:typeof Home;title:string;onClick:()=>void}){return <button className="quick-item" onClick={onClick}><span><Icon size={18}/></span><strong>{title}</strong><ArrowUpRight size={14}/></button>}
function ModulePlaceholder({active,title,description,onBack}:{active:ModuleId;title:string;description:string;onBack:()=>void}){const items:Record<ModuleId,string[]>={overview:[],command:['Создание и редактирование проектов','Задачи и контрольные точки','Совместная работа и роли участников'],knowledge:['Заметки и документы','Теги и полнотекстовый поиск','Связи между знаниями'],finance:['Счета и категории','Доходы и расходы','Бюджеты и отчёты'],laboratory:['Инженерные проекты','Расчёты и эксперименты','Файлы и версии разработок'],intelligence:['Сводные показатели','Графики и отчёты','Подключение ИИ-аналитики'],control:['Подключённые сервисы','Управление доступом','Автоматизации'],universe:['Карта проектов','Связи между модулями','Интерактивная визуализация']};return <section className="module-placeholder panel"><div className="placeholder-icon"><Atom size={30}/></div><div className="eyebrow">MODULE // {active.toUpperCase()}</div><h2>{title}</h2><p>{description}</p><div className="planned-list">{items[active].map((x,i)=><div key={x}><span>0{i+1}</span>{x}<Check size={15}/></div>)}</div><div className="build-note"><Gauge size={16}/> Модуль предусмотрен архитектурой. Сейчас собираем фундамент MyLab.</div><button className="secondary-btn" onClick={onBack}>Вернуться к обзору</button></section>}

export default App
