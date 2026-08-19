const API = {
  token: localStorage.getItem('t'), user: JSON.parse(localStorage.getItem('u') || 'null'),
  async req(method, url, data) {
    const h = { 'Content-Type': 'application/json' };
    if (this.token) h['Authorization'] = `Bearer ${this.token}`;
    const cfg = { method, headers: h }; if (data) cfg.body = JSON.stringify(data);
    const r = await fetch(`/api${url}`, cfg); const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'Error'); return j;
  },
  setAuth(t, u) { this.token = t; this.user = u; localStorage.setItem('t', t); localStorage.setItem('u', JSON.stringify(u)); },
  logout() { this.token = null; this.user = null; localStorage.clear(); },
  ok() { return !!this.token; },
  reg(d) { return this.req('POST', '/auth/register', d); },
  login(d) { return this.req('POST', '/auth/login', d); },
  getContacts(q='') { return this.req('GET', `/contacts${q}`); },
  getContact(id) { return this.req('GET', `/contacts/${id}`); },
  saveContact(id, d) { return id ? this.req('PUT', `/contacts/${id}`, d) : this.req('POST', '/contacts', d); },
  delContact(id) { return this.req('DELETE', `/contacts/${id}`); },
  emailContact(id, d) { return this.req('POST', `/contacts/${id}/email`, d); },
  callContact(id, d) { return this.req('POST', `/contacts/${id}/call`, d); },
  getCompanies() { return this.req('GET', '/companies'); },
  saveCompany(id, d) { return id ? this.req('PUT', `/companies/${id}`, d) : this.req('POST', '/companies', d); },
  delCompany(id) { return this.req('DELETE', `/companies/${id}`); },
  getDeals() { return this.req('GET', '/deals'); },
  getDeal(id) { return this.req('GET', `/deals/${id}`); },
  saveDeal(id, d) { return id ? this.req('PUT', `/deals/${id}`, d) : this.req('POST', '/deals', d); },
  delDeal(id) { return this.req('DELETE', `/deals/${id}`); },
  getTasks(q='') { return this.req('GET', `/tasks${q}`); },
  saveTask(id, d) { return id ? this.req('PUT', `/tasks/${id}`, d) : this.req('POST', '/tasks', d); },
  delTask(id) { return this.req('DELETE', `/tasks/${id}`); },
  getProducts() { return this.req('GET', '/products'); },
  saveProduct(id, d) { return id ? this.req('PUT', `/products/${id}`, d) : this.req('POST', '/products', d); },
  delProduct(id) { return this.req('DELETE', `/products/${id}`); },
  getEmailTemplates() { return this.req('GET', '/email-templates'); },
  saveEmailTemplate(id, d) { return id ? this.req('PUT', `/email-templates/${id}`, d) : this.req('POST', '/email-templates', d); },
  delEmailTemplate(id) { return this.req('DELETE', `/email-templates/${id}`); },
  getSequences() { return this.req('GET', '/sequences'); },
  saveSequence(id, d) { return id ? this.req('PUT', `/sequences/${id}`, d) : this.req('POST', '/sequences', d); },
  delSequence(id) { return this.req('DELETE', `/sequences/${id}`); },
  enrollSequence(id, d) { return this.req('POST', `/sequences/${id}/enroll`, d); },
  getQuotes() { return this.req('GET', '/quotes'); },
  saveQuote(id, d) { return id ? this.req('PUT', `/quotes/${id}`, d) : this.req('POST', '/quotes', d); },
  delQuote(id) { return this.req('DELETE', `/quotes/${id}`); },
  getTickets(q='') { return this.req('GET', `/tickets${q}`); },
  saveTicket(id, d) { return id ? this.req('PUT', `/tickets/${id}`, d) : this.req('POST', '/tickets', d); },
  delTicket(id) { return this.req('DELETE', `/tickets/${id}`); },
  getForms() { return this.req('GET', '/forms'); },
  saveForm(id, d) { return id ? this.req('PUT', `/forms/${id}`, d) : this.req('POST', '/forms', d); },
  delForm(id) { return this.req('DELETE', `/forms/${id}`); },
  getCampaigns() { return this.req('GET', '/campaigns'); },
  saveCampaign(id, d) { return id ? this.req('PUT', `/campaigns/${id}`, d) : this.req('POST', '/campaigns', d); },
  delCampaign(id) { return this.req('DELETE', `/campaigns/${id}`); },
  getMeetings(d='') { return this.req('GET', `/meetings${d}`); },
  saveMeeting(id, d) { return id ? this.req('PUT', `/meetings/${id}`, d) : this.req('POST', '/meetings', d); },
  delMeeting(id) { return this.req('DELETE', `/meetings/${id}`); },
  getPlaybooks() { return this.req('GET', '/playbooks'); },
  savePlaybook(id, d) { return id ? this.req('PUT', `/playbooks/${id}`, d) : this.req('POST', '/playbooks', d); },
  delPlaybook(id) { return this.req('DELETE', `/playbooks/${id}`); },
  getSnippets() { return this.req('GET', '/snippets'); },
  saveSnippet(id, d) { return id ? this.req('PUT', `/snippets/${id}`, d) : this.req('POST', '/snippets', d); },
  delSnippet(id) { return this.req('DELETE', `/snippets/${id}`); },
  getNPS() { return this.req('GET', '/nps'); },
  saveNPS(d) { return this.req('POST', '/nps', d); },
  getLists() { return this.req('GET', '/lists'); },
  saveList(id, d) { return id ? this.req('PUT', `/lists/${id}`, d) : this.req('POST', '/lists', d); },
  delList(id) { return this.req('DELETE', `/lists/${id}`); },
  getLeadScoring() { return this.req('GET', '/lead-scoring'); },
  saveLeadRule(d) { return this.req('POST', '/lead-scoring/rules', d); },
  delLeadRule(id) { return this.req('DELETE', `/lead-scoring/rules/${id}`); },
  getForecasting() { return this.req('GET', '/forecasting'); },
  getActivities() { return this.req('GET', '/activities'); },
  getDashboard() { return this.req('GET', '/dashboard'); },
  getReport(r) { return this.req('GET', `/reports/${r}`); },
  getOperators() { return this.req('GET', '/operators'); },
  saveOperator(id, d) { return id ? this.req('PUT', `/operators/${id}`, d) : this.req('POST', '/operators', d); },
  delOperator(id) { return this.req('DELETE', `/operators/${id}`); },
  toggleOperatorStatus(id, status) { return this.req('PUT', `/operators/${id}/status`, { status }); },
  getProfile() { return this.req('GET', '/profile'); },
  updateProfile(d) { return this.req('PUT', '/profile', d); },
  updatePassword(d) { return this.req('PUT', '/profile/password', d); },
};

const $ = id => document.getElementById(id);
const App = {
  page: 'dashboard', contacts: [], deals: [], tasks: [], companies: [], products: [], emailTemplates: [], sequences: [], quotes: [], tickets: [], forms: [], campaigns: [], meetings: [], playbooks: [], snippets: [], npsSurveys: [], lists: [], settings: [], operators: [],
  
  init() { this.router(); this.startPolling(); },

  router() { if (API.ok()) this.showApp(); else { if (this._pollTimer) clearInterval(this._pollTimer); this.showLogin(); } },

  _pollTimer: null,
  startPolling() {
    if (this._pollTimer) clearInterval(this._pollTimer);
    this._pollTimer = setInterval(() => { if (API.ok() && !this._navigating) { this._silentRefresh(); } }, 30000);
  },
  _silentRefresh: async function() {
    try { await this.loadPage(); } catch(e) {}
  },

  toast(msg, type='success') { const t=$('toast'); t.textContent=msg; t.className=`toast ${type} show`; setTimeout(()=>t.classList.remove('show'),3000); },

  modal(html) { $('modal').innerHTML=html; $('modal-overlay').classList.add('active'); },
  closeModal() { $('modal-overlay').classList.remove('active'); },

  money(n) { return new Intl.NumberFormat('es-US',{style:'currency',currency:'USD'}).format(n||0); },
  ago(d) { const diff=Math.floor((Date.now()-new Date(d))/1000); if(diff<60)return 'ahora'; if(diff<3600)return `hace ${Math.floor(diff/60)}m`; if(diff<86400)return `hace ${Math.floor(diff/3600)}h`; return `hace ${Math.floor(diff/86400)}d`; },
  initials(name) { return (name||'??').split(' ').map(n=>n[0]).join('').toUpperCase().substring(0,2); },

  stageLabel(s) { return {prospecting:'Prospección',qualification:'Calificación',proposal:'Propuesta',negotiation:'Negociación',closed_won:'Ganado',closed_lost:'Perdido'}[s]||s; },
  statusLabel(s) { return {lead:'Lead',prospect:'Prospecto',customer:'Cliente',churned:'Perdido',subscriber:'Suscriptor',opportunity:'Oportunidad',open:'Abierto',in_progress:'En Progreso',resolved:'Resuelto',closed:'Cerrado',pending:'Pendiente',completed:'Completada',draft:'Borrador',active:'Activo',scheduled:'Programado',paused:'Pausado',sent:'Enviado'}[s]||s; },

  // ═══════════════════════════════════════════════
  // LOGIN / REGISTER
  // ═══════════════════════════════════════════════
  showLogin() {
    $('app').innerHTML=`<div class="auth-container"><div class="auth-layout">
      <div class="auth-branding">
        <div class="brand-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
        <h1>Vantage</h1>
        <p class="tagline">La plataforma inteligente que impulsa tu negocio al siguiente nivel.</p>
        <ul class="auth-features">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Gestión completa de contactos y empresas</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Pipeline de ventas con seguimiento en tiempo real</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Campañas de marketing automatizadas</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Reportes y analíticas avanzadas</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Soporte al cliente integrado</li>
        </ul>
      </div>
      <div class="auth-box-container">
        <div class="auth-logo">
          <div class="logo-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
          <h2>Bienvenido de vuelta</h2>
          <p>Inicia sesión para continuar</p>
        </div>
        <div id="auth-error"></div>
        <form id="login-form">
          <div class="form-group"><label>Email</label><input type="email" id="login-email" required placeholder="tu@empresa.com"></div>
          <div class="form-group"><label>Contraseña</label><input type="password" id="login-pass" required placeholder="••••••••"></div>
          <button type="submit" class="btn btn-primary btn-full" style="padding:12px;font-size:15px;margin-top:4px">Iniciar Sesión</button>
        </form>
        <div class="auth-links">¿No tienes cuenta? <a href="#" onclick="App.showRegister()">Regístrate gratis</a></div>
      </div>
    </div></div>`;
    $('login-form').onsubmit = async e => { e.preventDefault(); try { const d=await API.login({email:$('login-email').value,password:$('login-pass').value}); API.setAuth(d.token,d.user); this.showApp(); } catch(err){ $('auth-error').innerHTML=`<div class="error-msg">${err.message}</div>`; } };
  },

  showRegister() {
    $('app').innerHTML=`<div class="auth-container"><div class="auth-layout">
      <div class="auth-branding">
        <div class="brand-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
        <h1>Vantage</h1>
        <p class="tagline">Crea tu cuenta gratuita y comienza a transformar tu negocio hoy.</p>
        <ul class="auth-features">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Configuración en menos de 2 minutos</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Sin tarjeta de crédito requerida</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Acceso completo a todas las funciones</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Soporte técnico incluido</li>
        </ul>
      </div>
      <div class="auth-box-container">
        <div class="auth-logo">
          <div class="logo-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
          <h2>Crear cuenta</h2>
          <p>Empieza gratis, sin compromiso</p>
        </div>
        <div id="auth-error"></div>
        <form id="reg-form">
          <div class="form-row"><div class="form-group"><label>Nombre</label><input type="text" id="reg-name" required placeholder="Tu nombre"></div><div class="form-group"><label>Empresa</label><input type="text" id="reg-company" placeholder="Nombre de tu empresa"></div></div>
          <div class="form-group"><label>Email</label><input type="email" id="reg-email" required placeholder="tu@empresa.com"></div>
          <div class="form-group"><label>Contraseña</label><input type="password" id="reg-pass" required placeholder="Mínimo 6 caracteres"></div>
          <button type="submit" class="btn btn-primary btn-full" style="padding:12px;font-size:15px;margin-top:4px">Crear Cuenta</button>
        </form>
        <div class="auth-links">¿Ya tienes cuenta? <a href="#" onclick="App.showLogin()">Inicia sesión</a></div>
      </div>
    </div></div>`;
    $('reg-form').onsubmit = async e => { e.preventDefault(); try { const d=await API.reg({name:$('reg-name').value,company:$('reg-company').value,email:$('reg-email').value,password:$('reg-pass').value}); API.setAuth(d.token,d.user); this.showApp(); } catch(err){ $('auth-error').innerHTML=`<div class="error-msg">${err.message}</div>`; } };
  },

  // ═══════════════════════════════════════════════
  // MAIN APP
  // ═══════════════════════════════════════════════
  showApp() {
    const nav = [
      {section:'Principal', items:[{id:'dashboard',icon:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',label:'Dashboard'}]},
      {section:'CRM', items:[{id:'contacts',icon:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',label:'Contactos'},{id:'companies',icon:'M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16',label:'Empresas'},{id:'deals',icon:'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',label:'Deals'},{id:'products',icon:'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01',label:'Productos'}]},
      {section:'Marketing', items:[{id:'campaigns',icon:'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',label:'Campañas'},{id:'forms',icon:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',label:'Formularios'},{id:'email-templates',icon:'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',label:'Email Templates'},{id:'sequences',icon:'M22 12h-4l-3 9L9 3l-3 9H2',label:'Secuencias'}]},
      {section:'Ventas', items:[{id:'meetings',icon:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',label:'Reuniones'},{id:'quotes',icon:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M12 18v-6M9 15h6',label:'Cotizaciones'},{id:'tasks',icon:'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',label:'Tareas'},{id:'playbooks',icon:'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',label:'Playbooks'}]},
      {section:'Soporte', items:[{id:'tickets',icon:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',label:'Tickets'},{id:'nps',icon:'M12 20V10M18 20V4M6 20v-4',label:'NPS Surveys'}]},
      {section:'Datos', items:[{id:'lists',icon:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',label:'Listas'},{id:'lead-scoring',icon:'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',label:'Lead Scoring'},{id:'forecasting',icon:'M18 20V10M12 20V4M6 20v-6',label:'Forecasting'},{id:'snippets',icon:'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z',label:'Snippets'}]},
      {section:'Reportes', items:[{id:'reports',icon:'M18 20V10M12 20V4M6 20v-6',label:'Reportes'},{id:'activities',icon:'M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',label:'Actividad'}]}
    ];
    if (API.user && API.user.role === 'admin') {
      nav.push({section:'Administración', items:[{id:'operators',icon:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',label:'Operadores'}]});
    }
    nav.push({section:'Cuenta', items:[{id:'profile',icon:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',label:'Mi Perfil'}]});

    const navHtml = nav.map(s => `<a class="nav-section nav-clickable" onclick="App.navigate('section-${s.section.toLowerCase()}')">${s.section}</a>${s.items.map(i=>`<a class="nav-item ${this.page===i.id?'active':''}" onclick="App.navigate('${i.id}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${i.icon}"/></svg><span>${i.label}</span></a>`).join('')}`).join('');

    $('app').innerHTML=`<div class="app-layout">
      <aside class="sidebar">
        <div class="sidebar-logo"><div class="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div><div><h2>Vantage</h2><span>CRM Platform</span></div></div>
        <nav class="sidebar-nav">${navHtml}</nav>
        <div class="sidebar-footer">
          <div class="user-info" onclick="App.navigate('profile')">
            <div class="user-avatar" id="sidebar-avatar">${API.user.photo?`<img src="${API.user.photo}" alt="">`:this.initials(API.user.name)}</div>
            <div><div class="user-name">${API.user.name}</div><div class="user-email">${API.user.email}</div></div>
          </div>
          <a class="nav-item" onclick="API.logout();App.router();" style="margin-top:8px;color:var(--red)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg><span>Cerrar sesión</span></a>
        </div>
      </aside>
      <main class="main-content"><div id="page-container"></div></main>
    </div>`;
    this.loadPage();
  },

  navigate(p) { this.page=p; this._navigating=true; this._updateNav(); this.loadPage(); setTimeout(()=>this._navigating=false,500); },

  _updateNav() {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(el => {
      const onclick = el.getAttribute('onclick');
      if (onclick && onclick.includes(`'${this.page}'`)) el.classList.add('active');
    });
  },

  async loadPage() {
    const c=$('page-container');
    if (!c) { this.showApp(); return; }
    const pages = {
      'dashboard': ()=>this.pgDashboard(c),
      'contacts': ()=>this.pgContacts(c),
      'contact-detail': ()=>this.pgContactDetail(c),
      'companies': ()=>this.pgCompanies(c),
      'deals': ()=>this.pgDeals(c),
      'deal-detail': ()=>this.pgDealDetail(c),
      'products': ()=>this.pgProducts(c),
      'campaigns': ()=>this.pgCampaigns(c),
      'forms': ()=>this.pgForms(c),
      'email-templates': ()=>this.pgEmailTemplates(c),
      'sequences': ()=>this.pgSequences(c),
      'meetings': ()=>this.pgMeetings(c),
      'quotes': ()=>this.pgQuotes(c),
      'tasks': ()=>this.pgTasks(c),
      'playbooks': ()=>this.pgPlaybooks(c),
      'tickets': ()=>this.pgTickets(c),
      'nps': ()=>this.pgNPS(c),
      'lists': ()=>this.pgLists(c),
      'lead-scoring': ()=>this.pgLeadScoring(c),
      'forecasting': ()=>this.pgForecasting(c),
      'snippets': ()=>this.pgSnippets(c),
      'reports': ()=>this.pgReports(c),
      'activities': ()=>this.pgActivities(c),
      'operators': ()=>this.pgOperators(c),
      'section-crm': ()=>this.pgSectionCRM(c),
      'section-marketing': ()=>this.pgSectionMarketing(c),
      'section-ventas': ()=>this.pgSectionVentas(c),
      'section-soporte': ()=>this.pgSectionSoporte(c),
      'section-datos': ()=>this.pgSectionDatos(c),
      'section-reportes': ()=>this.pgSectionReportes(c),
      'section-administración': ()=>this.pgOperators(c),
      'profile': ()=>this.pgProfile(c)
    };
    try { await (pages[this.page]||pages['dashboard'])(); } catch(e) { console.error(e); c.innerHTML=`<div class="topbar"><h1>Error</h1></div><div class="page-content"><p>${e.message}</p></div>`; }
  },

  // ═══════════════════════════════════════════════
  // DASHBOARD
  // ═══════════════════════════════════════════════
  async pgDashboard(el) {
    const d = await API.getDashboard();
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
    el.innerHTML=`<div class="topbar"><h1>Dashboard</h1><div class="topbar-actions"><span style="color:var(--muted);font-size:13px">Bienvenido, ${API.user.name}</span></div></div><div class="page-content">
      <div class="welcome-banner">
        <h1>${greeting}, ${API.user.name.split(' ')[0]} 👋</h1>
        <p>Tienes ${d.stats.pendingTasks} tareas pendientes y ${d.stats.openTickets} tickets abiertos. Aquí está el resumen de tu negocio hoy.</p>
      </div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="stat-value">${d.stats.totalContacts}</div><div class="stat-label">Contactos</div></div>
        <div class="stat-card"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div><div class="stat-value">${this.money(d.stats.pipelineValue)}</div><div class="stat-label">Pipeline</div></div>
        <div class="stat-card"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg></div><div class="stat-value">${this.money(d.stats.wonValue)}</div><div class="stat-label">Ganados</div></div>
        <div class="stat-card"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg></div><div class="stat-value">${d.stats.winRate}%</div><div class="stat-label">Tasa de Éxito</div></div>
        <div class="stat-card"><div class="stat-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/></svg></div><div class="stat-value">${d.stats.pendingTasks}</div><div class="stat-label">Tareas Pendientes</div></div>
        <div class="stat-card"><div class="stat-icon yellow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><div class="stat-value">${d.stats.openTickets}</div><div class="stat-label">Tickets Abiertos</div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Contactos Recientes</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('contacts')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Empresa</th><th>Estado</th></tr></thead><tbody>${d.recentContacts.map(c=>`<tr onclick="App.viewContact(${c.id})" style="cursor:pointer"><td><strong>${c.first_name} ${c.last_name}</strong></td><td>${c.company||'-'}</td><td><span class="badge badge-${c.status}">${this.statusLabel(c.status)}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin contactos</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Deals Recientes</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('deals')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Título</th><th>Monto</th><th>Etapa</th></tr></thead><tbody>${d.recentDeals.map(dl=>`<tr onclick="App.viewDeal(${dl.id})" style="cursor:pointer"><td><strong>${dl.title}</strong></td><td>${this.money(dl.amount)}</td><td><span class="badge badge-${dl.stage}">${this.stageLabel(dl.stage)}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin deals</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Actividad Reciente</h2></div><div class="card-body">${d.recentActivities.map(a=>`<div class="activity-item"><div class="activity-dot"></div><div class="activity-content"><div class="activity-desc">${a.description}</div><div class="activity-time">${this.ago(a.created_at)}</div></div></div>`).join('')||'<p style="color:var(--muted)">Sin actividad reciente</p>'}</div></div>
    </div>`;
  },

  // ═══════════════════════════════════════════════
  // CONTACTS
  // ═══════════════════════════════════════════════
  async pgContacts(el) {
    this.contacts = await API.getContacts();
    el.innerHTML=`<div class="topbar"><h1>Contactos</h1><div class="topbar-actions"><div class="search-box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input type="text" placeholder="Buscar contactos..." oninput="App.filterContacts(this.value)"></div><button class="btn btn-primary" onclick="App.showContactForm()">+ Nuevo Contacto</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0"><div id="contacts-table">${this.contactsTable()}</div></div></div></div>`;
  },
  contactsTable(list) {
    const c = list || this.contacts;
    return c.length ? `<table><thead><tr><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Empresa</th><th>Estado</th><th>Score</th><th>Acciones</th></tr></thead><tbody>${c.map(x=>`<tr><td><a href="#" onclick="App.viewContact(${x.id});return false" style="font-weight:600;color:var(--primary)">${x.first_name} ${x.last_name}</a></td><td>${x.email||'-'}</td><td>${x.phone||'-'}</td><td>${x.company||'-'}</td><td><span class="badge badge-${x.status}">${this.statusLabel(x.status)}</span></td><td><strong>${x.lead_score||0}</strong></td><td><button class="btn btn-sm btn-outline" onclick="App.showContactForm(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delContact(${x.id})">X</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty-state"><h3>Sin contactos</h3><p>Agrega tu primer contacto</p></div>';
  },
  filterContacts(q) {
    const f = this.contacts.filter(c => `${c.first_name} ${c.last_name} ${c.email} ${c.company}`.toLowerCase().includes(q.toLowerCase()));
    $('contacts-table').innerHTML = this.contactsTable(f);
  },
  showContactForm(id=null) {
    const c = id ? this.contacts.find(x=>x.id===id) : null;
    this.modal(`<div class="modal-header"><h2>${c?'Editar':'Nuevo'} Contacto</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><form id="cf">
      <div class="form-row"><div class="form-group"><label>Nombre *</label><input type="text" id="cf-first" required value="${c?.first_name||''}"></div><div class="form-group"><label>Apellido *</label><input type="text" id="cf-last" required value="${c?.last_name||''}"></div></div>
      <div class="form-row"><div class="form-group"><label>Email</label><input type="email" id="cf-email" value="${c?.email||''}"></div><div class="form-group"><label>Teléfono</label><input type="text" id="cf-phone" value="${c?.phone||''}"></div></div>
      <div class="form-row"><div class="form-group"><label>Empresa</label><input type="text" id="cf-company" value="${c?.company||''}"></div><div class="form-group"><label>Cargo</label><input type="text" id="cf-job" value="${c?.job_title||''}"></div></div>
      <div class="form-row"><div class="form-group"><label>Estado</label><select id="cf-status">${['lead','prospect','customer','subscriber','opportunity','churned'].map(s=>`<option value="${s}" ${c?.status===s?'selected':''}>${this.statusLabel(s)}</option>`).join('')}</select></div><div class="form-group"><label>Fuente</label><select id="cf-source">${['organic','referral','website','social','ads','form','email','other'].map(s=>`<option value="${s}" ${c?.source===s?'selected':''}>${this.statusLabel(s)}</option>`).join('')}</select></div></div>
      <div class="form-row"><div class="form-group"><label>Etapa de vida</label><select id="cf-lifecycle">${['subscriber','lead','opportunity','customer'].map(s=>`<option value="${s}" ${c?.lifecycle_stage===s?'selected':''}>${this.statusLabel(s)}</option>`).join('')}</select></div><div class="form-group"><label>Score</label><input type="number" id="cf-score" value="${c?.lead_score||0}"></div></div>
      <div class="form-group"><label>Notas</label><textarea id="cf-notes" rows="3">${c?.notes||''}</textarea></div>
    </form></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveContact(${id})">${c?'Guardar':'Crear'}</button></div>`);
  },
  async saveContact(id) {
    const d = {first_name:$('cf-first').value,last_name:$('cf-last').value,email:$('cf-email').value,phone:$('cf-phone').value,company:$('cf-company').value,job_title:$('cf-job').value,status:$('cf-status').value,source:$('cf-source').value,lifecycle_stage:$('cf-lifecycle').value,lead_score:parseInt($('cf-score').value)||0,notes:$('cf-notes').value};
    try { await API.saveContact(id,d); this.closeModal(); this.toast(id?'Contacto actualizado':'Contacto creado'); this.navigate('contacts'); } catch(e){this.toast(e.message,'error');}
  },
  async delContact(id) { if(!confirm('¿Eliminar contacto?'))return; try{await API.delContact(id);this.toast('Eliminado');this.navigate('contacts');}catch(e){this.toast(e.message,'error');} },
  viewContact(id) { this._contactId=id; this.page='contact-detail'; this.loadPage(); },
  async pgContactDetail(el) {
    const c = await API.getContact(this._contactId);
    el.innerHTML=`<div class="topbar"><h1><a href="#" onclick="App.navigate('contacts');return false" style="color:var(--muted);text-decoration:none">Contactos</a> / ${c.first_name} ${c.last_name}</h1><div class="topbar-actions"><button class="btn btn-outline" onclick="App.showContactForm(${c.id})">Editar</button><button class="btn btn-secondary" onclick="App.showEmailForm(${c.id})">Enviar Email</button><button class="btn btn-outline" onclick="App.showCallForm(${c.id})">Registrar Llamada</button></div></div><div class="page-content">
      <div class="detail-info" style="margin-bottom:20px">
        <div class="detail-field"><label>Nombre</label><span>${c.first_name} ${c.last_name}</span></div>
        <div class="detail-field"><label>Email</label><span>${c.email||'-'}</span></div>
        <div class="detail-field"><label>Teléfono</label><span>${c.phone||'-'}</span></div>
        <div class="detail-field"><label>Empresa</label><span>${c.company||'-'}</span></div>
        <div class="detail-field"><label>Cargo</label><span>${c.job_title||'-'}</span></div>
        <div class="detail-field"><label>Estado</label><span class="badge badge-${c.status}">${this.statusLabel(c.status)}</span></div>
        <div class="detail-field"><label>Score</label><span>${c.lead_score||0}</span></div>
        <div class="detail-field"><label>Fuente</label><span class="badge badge-${c.source||'organic'}">${c.source||'organic'}</span></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Deals (${c.deals?.length||0})</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Título</th><th>Monto</th><th>Etapa</th></tr></thead><tbody>${(c.deals||[]).map(d=>`<tr onclick="App.viewDeal(${d.id})" style="cursor:pointer"><td><strong>${d.title}</strong></td><td>${this.money(d.amount)}</td><td><span class="badge badge-${d.stage}">${this.stageLabel(d.stage)}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin deals</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Tareas (${c.tasks?.length||0})</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Título</th><th>Vence</th><th>Estado</th></tr></thead><tbody>${(c.tasks||[]).map(t=>`<tr><td><strong>${t.title}</strong></td><td>${t.due_date||'-'}</td><td><span class="badge badge-${t.status}">${this.statusLabel(t.status)}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin tareas</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Actividad</h2></div><div class="card-body">${(c.activities||[]).slice(0,20).map(a=>`<div class="activity-item"><div class="activity-dot"></div><div class="activity-content"><div class="activity-desc">${a.description}</div><div class="activity-time">${this.ago(a.created_at)}</div></div></div>`).join('')||'<p style="color:var(--muted)">Sin actividad</p>'}</div></div>
    </div>`;
  },

  showEmailForm(contactId) {
    this.modal(`<div class="modal-header"><h2>Enviar Email</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Asunto *</label><input type="text" id="em-subject" required></div><div class="form-group"><label>Mensaje</label><textarea id="em-body" rows="8" placeholder="Escribe tu mensaje..."></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.sendEmail(${contactId})">Enviar</button></div>`);
  },
  async sendEmail(contactId) {
    try { await API.emailContact(contactId,{subject:$('em-subject').value,body:$('em-body').value}); this.closeModal(); this.toast('Email enviado'); this.loadPage(); } catch(e){this.toast(e.message,'error');}
  },

  showCallForm(contactId) {
    this.modal(`<div class="modal-header"><h2>Registrar Llamada</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-row"><div class="form-group"><label>Duración (min)</label><input type="number" id="cl-dur" value="5"></div><div class="form-group"><label>Resultado</label><select id="cl-outcome"><option value="completed">Completada</option><option value="no_answer">Sin respuesta</option><option value="voicemail">Buzón de voz</option><option value="busy">Ocupado</option></select></div></div><div class="form-group"><label>Notas</label><textarea id="cl-notes" rows="4"></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.logCall(${contactId})">Guardar</button></div>`);
  },
  async logCall(contactId) {
    try { await API.callContact(contactId,{duration:parseInt($('cl-dur').value),notes:$('cl-notes').value,outcome:$('cl-outcome').value}); this.closeModal(); this.toast('Llamada registrada'); this.loadPage(); } catch(e){this.toast(e.message,'error');}
  },

  // ═══════════════════════════════════════════════
  // COMPANIES
  // ═══════════════════════════════════════════════
  async pgCompanies(el) {
    this.companies = await API.getCompanies();
    el.innerHTML=`<div class="topbar"><h1>Empresas</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showCompanyForm()">+ Nueva Empresa</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${this.companies.length?`<table><thead><tr><th>Nombre</th><th>Dominio</th><th>Industria</th><th>Tamaño</th><th>Revenue</th><th>Contactos</th><th>Acciones</th></tr></thead><tbody>${this.companies.map(c=>`<tr><td><a href="#" onclick="App.showItemDetail('company',${c.id});return false" style="font-weight:600;color:var(--primary)">${c.name}</a></td><td>${c.domain||'-'}</td><td>${c.industry||'-'}</td><td>${c.company_size||'-'}</td><td>${this.money(c.annual_revenue)}</td><td>${c.contact_count||0}</td><td><button class="btn btn-sm btn-outline" onclick="App.showCompanyForm(${c.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delCompany(${c.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin empresas</h3></div>'}</div></div></div>`;
  },
  showCompanyForm(id=null) {
    const c=id?this.companies.find(x=>x.id===id):null;
    this.modal(`<div class="modal-header"><h2>${c?'Editar':'Nueva'} Empresa</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Nombre *</label><input type="text" id="co-name" required value="${c?.name||''}"></div><div class="form-row"><div class="form-group"><label>Dominio</label><input type="text" id="co-domain" value="${c?.domain||''}"></div><div class="form-group"><label>Industria</label><input type="text" id="co-industry" value="${c?.industry||''}"></div></div><div class="form-row"><div class="form-group"><label>Tamaño</label><select id="co-size"><option value="1-10" ${c?.company_size==='1-10'?'selected':''}>1-10</option><option value="11-50" ${c?.company_size==='11-50'?'selected':''}>11-50</option><option value="51-200" ${c?.company_size==='51-200'?'selected':''}>51-200</option><option value="201-500" ${c?.company_size==='201-500'?'selected':''}>201-500</option><option value="500+" ${c?.company_size==='500+'?'selected':''}>500+</option></select></div><div class="form-group"><label>Revenue Anual</label><input type="number" id="co-revenue" value="${c?.annual_revenue||''}"></div></div><div class="form-row"><div class="form-group"><label>Teléfono</label><input type="text" id="co-phone" value="${c?.phone||''}"></div><div class="form-group"><label>Ubicación</label><input type="text" id="co-location" value="${c?.location||''}"></div></div><div class="form-group"><label>Descripción</label><textarea id="co-desc" rows="3">${c?.description||''}</textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveCompany(${id})">${c?'Guardar':'Crear'}</button></div>`);
  },
  async saveCompany(id) { const d={name:$('co-name').value,domain:$('co-domain').value,industry:$('co-industry').value,company_size:$('co-size').value,annual_revenue:parseFloat($('co-revenue').value)||0,phone:$('co-phone').value,location:$('co-location').value,description:$('co-desc').value}; try{await API.saveCompany(id,d);this.closeModal();this.toast('Empresa guardada');this.navigate('companies');}catch(e){this.toast(e.message,'error');} },
  async delCompany(id) { if(!confirm('¿Eliminar?'))return; try{await API.delCompany(id);this.toast('Eliminada');this.navigate('companies');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // DEALS (Pipeline)
  // ═══════════════════════════════════════════════
  async pgDeals(el) {
    this.deals = await API.getDeals();
    this.contacts = await API.getContacts();
    const stages=['prospecting','qualification','proposal','negotiation','closed_won','closed_lost'];
    el.innerHTML=`<div class="topbar"><h1>Pipeline de Ventas</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showDealForm()">+ Nuevo Deal</button></div></div><div class="page-content"><div class="pipeline-container">${stages.map(s=>{const sd=this.deals.filter(d=>d.stage===s);const tot=sd.reduce((sum,d)=>sum+(d.amount||0),0);return `<div class="pipeline-column"><div class="pipeline-column-header"><div><div class="pipeline-column-title">${this.stageLabel(s)}</div><div class="pipeline-column-total">${this.money(tot)}</div></div><div class="pipeline-column-count">${sd.length}</div></div>${sd.map(d=>`<div class="deal-card" onclick="App.viewDeal(${d.id})"><div class="deal-card-title">${d.title}</div><div class="deal-card-contact">${d.first_name?d.first_name+' '+d.last_name:'Sin contacto'}</div><div class="deal-card-amount">${this.money(d.amount)}</div></div>`).join('')}</div>`;}).join('')}</div></div>`;
  },
  showDealForm(id=null) {
    const d=id?this.deals.find(x=>x.id===id):null;
    this.modal(`<div class="modal-header"><h2>${d?'Editar':'Nuevo'} Deal</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Título *</label><input type="text" id="df-title" required value="${d?.title||''}"></div><div class="form-row"><div class="form-group"><label>Monto ($)</label><input type="number" step="0.01" id="df-amount" value="${d?.amount||''}"></div><div class="form-group"><label>Contacto</label><select id="df-contact"><option value="">Sin contacto</option>${this.contacts.map(c=>`<option value="${c.id}" ${d?.contact_id==c.id?'selected':''}>${c.first_name} ${c.last_name}</option>`).join('')}</select></div></div><div class="form-row"><div class="form-group"><label>Etapa</label><select id="df-stage">${['prospecting','qualification','proposal','negotiation','closed_won','closed_lost'].map(s=>`<option value="${s}" ${d?.stage===s?'selected':''}>${this.stageLabel(s)}</option>`).join('')}</select></div><div class="form-group"><label>Probabilidad (%)</label><input type="number" min="0" max="100" id="df-prob" value="${d?.probability||20}"></div></div><div class="form-row"><div class="form-group"><label>Cierre esperado</label><input type="date" id="df-date" value="${d?.expected_close_date||''}"></div><div class="form-group"><label>Pipeline</label><select id="df-pipeline"><option value="default">Ventas</option></select></div></div><div class="form-group"><label>Notas</label><textarea id="df-notes" rows="3">${d?.notes||''}</textarea></div></div><div class="modal-footer">${d?`<button class="btn btn-danger" onclick="App.delDeal(${d.id})">Eliminar</button>`:''}<button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveDeal(${id})">${d?'Guardar':'Crear'}</button></div>`);
  },
  async saveDeal(id) { const d={title:$('df-title').value,amount:parseFloat($('df-amount').value)||0,contact_id:$('df-contact').value||null,stage:$('df-stage').value,probability:parseInt($('df-prob').value)||20,expected_close_date:$('df-date').value||null,notes:$('df-notes').value}; try{await API.saveDeal(id,d);this.closeModal();this.toast('Deal guardado');this.navigate('deals');}catch(e){this.toast(e.message,'error');} },
  async delDeal(id) { if(!confirm('¿Eliminar?'))return; try{await API.delDeal(id);this.closeModal();this.toast('Eliminado');this.navigate('deals');}catch(e){this.toast(e.message,'error');} },
  viewDeal(id) { this._dealId=id; this.page='deal-detail'; this.loadPage(); },
  async pgDealDetail(el) {
    const d = await API.getDeal(this._dealId);
    el.innerHTML=`<div class="topbar"><h1><a href="#" onclick="App.navigate('deals');return false" style="color:var(--muted);text-decoration:none">Deals</a> / ${d.title}</h1><div class="topbar-actions"><button class="btn btn-outline" onclick="App.showDealForm(${d.id})">Editar</button><button class="btn btn-secondary" onclick="App.showQuoteForm(${d.id},${d.contact_id})">Crear Cotización</button></div></div><div class="page-content">
      <div class="detail-info" style="margin-bottom:20px">
        <div class="detail-field"><label>Título</label><span>${d.title}</span></div>
        <div class="detail-field"><label>Monto</label><span>${this.money(d.amount)}</span></div>
        <div class="detail-field"><label>Etapa</label><span class="badge badge-${d.stage}">${this.stageLabel(d.stage)}</span></div>
        <div class="detail-field"><label>Probabilidad</label><span>${d.probability}%</span></div>
        <div class="detail-field"><label>Contacto</label><span>${d.contact_name||'-'}</span></div>
        <div class="detail-field"><label>Cierre esperado</label><span>${d.expected_close_date||'-'}</span></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Cotizaciones</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Título</th><th>Total</th><th>Estado</th></tr></thead><tbody>${(d.quotes||[]).map(q=>`<tr><td><strong>${q.title}</strong></td><td>${this.money(q.total)}</td><td><span class="badge badge-${q.status}">${q.status}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin cotizaciones</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Actividad</h2></div><div class="card-body">${(d.activities||[]).slice(0,10).map(a=>`<div class="activity-item"><div class="activity-dot"></div><div class="activity-content"><div class="activity-desc">${a.description}</div><div class="activity-time">${this.ago(a.created_at)}</div></div></div>`).join('')||'<p style="color:var(--muted)">Sin actividad</p>'}</div></div>
      </div>
    </div>`;
  },

  // ═══════════════════════════════════════════════
  // PRODUCTS
  // ═══════════════════════════════════════════════
  async pgProducts(el) {
    this.products = await API.getProducts();
    el.innerHTML=`<div class="topbar"><h1>Productos</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showProductForm()">+ Nuevo Producto</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${this.products.length?`<table><thead><tr><th>Nombre</th><th>SKU</th><th>Precio</th><th>Costo</th><th>Margin</th><th>Categoría</th><th>Acciones</th></tr></thead><tbody>${this.products.map(p=>{const margin=p.price?Math.round(((p.price-p.cost)/p.price)*100):0;return `<tr><td><a href="#" onclick="App.showItemDetail('product',${p.id});return false" style="font-weight:600;color:var(--primary)">${p.name}</a></td><td>${p.sku||'-'}</td><td>${this.money(p.price)}</td><td>${this.money(p.cost)}</td><td>${margin}%</td><td>${p.category||'-'}</td><td><button class="btn btn-sm btn-outline" onclick="App.showProductForm(${p.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delProduct(${p.id})">X</button></td></tr>`;}).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin productos</h3></div>'}</div></div></div>`;
  },
  showProductForm(id=null) {
    const p=id?this.products.find(x=>x.id===id):null;
    this.modal(`<div class="modal-header"><h2>${p?'Editar':'Nuevo'} Producto</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Nombre *</label><input type="text" id="pr-name" required value="${p?.name||''}"></div><div class="form-row"><div class="form-group"><label>SKU</label><input type="text" id="pr-sku" value="${p?.sku||''}"></div><div class="form-group"><label>Categoría</label><input type="text" id="pr-cat" value="${p?.category||''}"></div></div><div class="form-row"><div class="form-group"><label>Precio ($)</label><input type="number" step="0.01" id="pr-price" value="${p?.price||''}"></div><div class="form-group"><label>Costo ($)</label><input type="number" step="0.01" id="pr-cost" value="${p?.cost||''}"></div></div><div class="form-group"><label>Descripción</label><textarea id="pr-desc" rows="3">${p?.description||''}</textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveProduct(${id})">${p?'Guardar':'Crear'}</button></div>`);
  },
  async saveProduct(id) { const d={name:$('pr-name').value,sku:$('pr-sku').value,category:$('pr-cat').value,price:parseFloat($('pr-price').value)||0,cost:parseFloat($('pr-cost').value)||0,description:$('pr-desc').value}; try{await API.saveProduct(id,d);this.closeModal();this.toast('Producto guardado');this.navigate('products');}catch(e){this.toast(e.message,'error');} },
  async delProduct(id) { if(!confirm('¿Eliminar?'))return; try{await API.delProduct(id);this.toast('Eliminado');this.navigate('products');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // CAMPAIGNS
  // ═══════════════════════════════════════════════
  async pgCampaigns(el) {
    const c = await API.getCampaigns();
    el.innerHTML=`<div class="topbar"><h1>Campañas</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showCampaignForm()">+ Nueva Campaña</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${c.length?`<table><thead><tr><th>Nombre</th><th>Tipo</th><th>Estado</th><th>Enviados</th><th>Aperturas</th><th>Clicks</th><th>Presupuesto</th></tr></thead><tbody>${c.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('campaign',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td>${x.type}</td><td><span class="badge badge-${x.status}">${x.status}</span></td><td>${x.sent||0}</td><td>${x.opens||0}</td><td>${x.clicks||0}</td><td>${this.money(x.budget)}</td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin campañas</h3></div>'}</div></div></div>`;
  },
  showCampaignForm(id=null) {
    this.modal(`<div class="modal-header"><h2>Nueva Campaña</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Nombre *</label><input type="text" id="cmp-name" required></div><div class="form-row"><div class="form-group"><label>Tipo</label><select id="cmp-type"><option value="email">Email</option><option value="social">Social</option><option value="ads">Ads</option><option value="sms">SMS</option></select></div><div class="form-group"><label>Presupuesto</label><input type="number" id="cmp-budget" step="0.01"></div></div><div class="form-group"><label>Asunto</label><input type="text" id="cmp-subject"></div><div class="form-group"><label>Contenido</label><textarea id="cmp-content" rows="4"></textarea></div><div class="form-group"><label>Audiencia</label><input type="text" id="cmp-audience" placeholder="Describe la audiencia objetivo"></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveCampaign()">Crear</button></div>`);
  },
  async saveCampaign() { const d={name:$('cmp-name').value,type:$('cmp-type').value,budget:parseFloat($('cmp-budget').value)||0,subject:$('cmp-subject').value,content:$('cmp-content').value,audience:$('cmp-audience').value}; try{await API.saveCampaign(null,d);this.closeModal();this.toast('Campaña creada');this.navigate('campaigns');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // FORMS
  // ═══════════════════════════════════════════════
  async pgForms(el) {
    const f = await API.getForms();
    el.innerHTML=`<div class="topbar"><h1>Formularios</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showFormBuilder()">+ Nuevo Formulario</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${f.length?`<table><thead><tr><th>Nombre</th><th>Tipo</th><th>Estado</th><th>Envíos</th><th>Acciones</th></tr></thead><tbody>${f.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('form',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td>${x.type}</td><td><span class="badge badge-${x.status}">${x.status}</span></td><td>${x.submission_count||0}</td><td><button class="btn btn-sm btn-outline" onclick="App.showFormBuilder(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delForm(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin formularios</h3></div>'}</div></div></div>`;
  },
  showFormBuilder(id=null) {
    this.modal(`<div class="modal-header"><h2>Crear Formulario</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Nombre *</label><input type="text" id="fm-name" required value=""></div><div class="form-group"><label>Tipo</label><select id="fm-type"><option value="embedded">Embebido</option><option value="popup">Popup</option><option value="standalone">Página Independiente</option></select></div><div class="form-group"><label>Campos (separados por línea: nombre:tipo)</label><textarea id="fm-fields" rows="4" placeholder="nombre:text&#10;email:email&#10;teléfono:phone&#10;empresa:text"></textarea></div><div class="form-preview" id="fm-preview"><h4 style="margin-bottom:10px;color:var(--muted)">Vista Previa</h4><p style="color:var(--muted);font-size:13px">Los campos aparecerán aquí</p></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveForm()">Crear</button></div>`);
    if($('fm-fields')) $('fm-fields').oninput = () => {
      const lines = $('fm-fields').value.split('\n').filter(l=>l.trim());
      $('fm-preview').innerHTML=`<h4 style="margin-bottom:10px;color:var(--muted)">Vista Previa</h4>`+lines.map(l=>{const [name,type]=l.split(':');return `<div class="fg"><label>${name||''}</label><input type="${type||'text'}" placeholder="${name||''}"></div>`;}).join('');
    };
  },
  async saveForm() { const fields=$('fm-fields').value.split('\n').filter(l=>l.trim()).map(l=>{const [name,type]=l.split(':');return {name:name?.trim(),type:type?.trim()||'text'};}); const d={name:$('fm-name').value,type:$('fm-type').value,fields}; try{await API.saveForm(null,d);this.closeModal();this.toast('Formulario creado');this.navigate('forms');}catch(e){this.toast(e.message,'error');} },
  async delForm(id) { if(!confirm('¿Eliminar?'))return; try{await API.delForm(id);this.toast('Eliminado');this.navigate('forms');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // EMAIL TEMPLATES
  // ═══════════════════════════════════════════════
  async pgEmailTemplates(el) {
    const t = await API.getEmailTemplates();
    el.innerHTML=`<div class="topbar"><h1>Email Templates</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showEmailTemplateForm()">+ Nuevo Template</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${t.length?`<table><thead><tr><th>Nombre</th><th>Asunto</th><th>Categoría</th><th>Acciones</th></tr></thead><tbody>${t.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('email-template',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td>${x.subject}</td><td>${x.category}</td><td><button class="btn btn-sm btn-outline" onclick="App.showEmailTemplateForm(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delEmailTemplate(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin templates</h3></div>'}</div></div></div>`;
  },
  showEmailTemplateForm(id=null) {
    const t=id?(API.getEmailTemplates().then(ts=>ts.find(x=>x.id===id))):null;
    this.modal(`<div class="modal-header"><h2>Crear Email Template</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-row"><div class="form-group"><label>Nombre *</label><input type="text" id="et-name" required></div><div class="form-group"><label>Categoría</label><select id="et-cat"><option value="general">General</option><option value="follow-up">Follow-up</option><option value="nurture">Nurture</option><option value="outreach">Outreach</option></select></div></div><div class="form-group"><label>Asunto</label><input type="text" id="et-subject"></div><div class="form-group"><label>Cuerpo del email</label><textarea id="et-body" rows="8" placeholder="Usa {{first_name}} para personalizar"></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveEmailTemplate()">Crear</button></div>`);
  },
  async saveEmailTemplate() { const d={name:$('et-name').value,category:$('et-cat').value,subject:$('et-subject').value,body:$('et-body').value}; try{await API.saveEmailTemplate(null,d);this.closeModal();this.toast('Template creado');this.navigate('email-templates');}catch(e){this.toast(e.message,'error');} },
  async delEmailTemplate(id) { if(!confirm('¿Eliminar?'))return; try{await API.delEmailTemplate(id);this.toast('Eliminado');this.navigate('email-templates');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // SEQUENCES
  // ═══════════════════════════════════════════════
  async pgSequences(el) {
    const s = await API.getSequences();
    el.innerHTML=`<div class="topbar"><h1>Secuencias</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showSequenceForm()">+ Nueva Secuencia</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${s.length?`<table><thead><tr><th>Nombre</th><th>Pasos</th><th>Inscritos</th><th>Estado</th></tr></thead><tbody>${s.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('sequence',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td>${x.steps?.length||0}</td><td>${x.enrolled||0}</td><td><span class="badge badge-${x.status}">${x.status}</span></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin secuencias</h3><p>Crea secuencias automatizadas de email</p></div>'}</div></div></div>`;
  },
  showSequenceForm() {
    this._seqSteps=[];
    this.modal(`<div class="modal-header"><h2>Nueva Secuencia</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Nombre *</label><input type="text" id="sq-name" required></div><div id="sq-steps-container"><h4 style="margin-bottom:8px">Pasos</h4></div><button class="btn btn-sm btn-outline" onclick="App.addSeqStep()" style="margin-bottom:16px">+ Agregar paso</button></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveSequence()">Crear</button></div>`);
  },
  addSeqStep() {
    const num=this._seqSteps.length+1;
    this._seqSteps.push({delay_days:num===1?0:1,subject:'',body:''});
    const div=document.createElement('div');
    div.className='sequence-step';
    div.innerHTML=`<div class="sequence-step-num">Paso ${num}</div><div class="form-row"><div class="form-group"><label>Días de espera</label><input type="number" id="sq-delay-${num-1}" value="${num===1?0:1}" min="0"></div><div class="form-group"><label>Asunto</label><input type="text" id="sq-subject-${num-1}" placeholder="Asunto del email"></div></div><div class="form-group"><label>Mensaje</label><textarea id="sq-body-${num-1}" rows="3" placeholder="Cuerpo del email"></textarea></div>`;
    $('sq-steps-container').appendChild(div);
  },
  async saveSequence() {
    const steps=this._seqSteps.map((_,i)=>({delay_days:parseInt($(`sq-delay-${i}`).value)||0,subject:$(`sq-subject-${i}`).value,body:$(`sq-body-${i}`).value}));
    try{await API.saveSequence(null,{name:$('sq-name').value,steps});this.closeModal();this.toast('Secuencia creada');this.navigate('sequences');}catch(e){this.toast(e.message,'error');}
  },

  // ═══════════════════════════════════════════════
  // MEETINGS
  // ═══════════════════════════════════════════════
  async pgMeetings(el) {
    const m = await API.getMeetings();
    this.contacts = await API.getContacts();
    const today=new Date().toISOString().substring(0,10);
    el.innerHTML=`<div class="topbar"><h1>Reuniones</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showMeetingForm()">+ Nueva Reunión</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${m.length?`<table><thead><tr><th>Título</th><th>Fecha</th><th>Hora</th><th>Duración</th><th>Contacto</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${m.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('meeting',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.title}</a></td><td>${x.date||'-'}</td><td>${x.time||'-'}</td><td>${x.duration}min</td><td>${x.contact_name||'-'}</td><td><span class="badge badge-${x.status}">${x.status}</span></td><td><button class="btn btn-sm btn-outline" onclick="App.showMeetingForm(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delMeeting(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin reuniones</h3></div>'}</div></div></div>`;
  },
  showMeetingForm(id=null) {
    const m=id?null:null;
    this.contacts = this.contacts||[];
    this.modal(`<div class="modal-header"><h2>Nueva Reunión</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Título *</label><input type="text" id="mt-title" required></div><div class="form-row"><div class="form-group"><label>Fecha</label><input type="date" id="mt-date"></div><div class="form-group"><label>Hora</label><input type="time" id="mt-time"></div></div><div class="form-row"><div class="form-group"><label>Duración (min)</label><input type="number" id="mt-dur" value="30"></div><div class="form-group"><label>Contacto</label><select id="mt-contact"><option value="">Sin contacto</option>${this.contacts.map(c=>`<option value="${c.id}">${c.first_name} ${c.last_name}</option>`).join('')}</select></div></div><div class="form-group"><label>Ubicación</label><input type="text" id="mt-location"></div><div class="form-group"><label>Descripción</label><textarea id="mt-desc" rows="3"></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveMeeting()">Crear</button></div>`);
  },
  async saveMeeting() { const d={title:$('mt-title').value,date:$('mt-date').value,time:$('mt-time').value,duration:parseInt($('mt-dur').value)||30,contact_id:$('mt-contact').value||null,location:$('mt-location').value,description:$('mt-desc').value}; try{await API.saveMeeting(null,d);this.closeModal();this.toast('Reunión creada');this.navigate('meetings');}catch(e){this.toast(e.message,'error');} },
  async delMeeting(id) { if(!confirm('¿Eliminar?'))return; try{await API.delMeeting(id);this.toast('Eliminada');this.navigate('meetings');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // QUOTES
  // ═══════════════════════════════════════════════
  async pgQuotes(el) {
    this.quotes = await API.getQuotes();
    el.innerHTML=`<div class="topbar"><h1>Cotizaciones</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showQuoteForm()">+ Nueva Cotización</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${this.quotes.length?`<table><thead><tr><th>Título</th><th>Deal</th><th>Total</th><th>Estado</th><th>Válida hasta</th><th>Acciones</th></tr></thead><tbody>${this.quotes.map(q=>`<tr><td><a href="#" onclick="App.showItemDetail('quote',${q.id});return false" style="font-weight:600;color:var(--primary)">${q.title}</a></td><td>${q.deal_title||'-'}</td><td>${this.money(q.total)}</td><td><span class="badge badge-${q.status}">${q.status}</span></td><td>${q.valid_until||'-'}</td><td><button class="btn btn-sm btn-outline" onclick="App.showQuoteForm(null,${q.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delQuote(${q.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin cotizaciones</h3></div>'}</div></div></div>`;
  },
  showQuoteForm(dealId=null,quoteId=null) {
    this.contacts=this.contacts||[];
    this.deals=this.deals||[];
    this.modal(`<div class="modal-header"><h2>Nueva Cotización</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Título *</label><input type="text" id="qt-title" required></div><div class="form-row"><div class="form-group"><label>Deal</label><select id="qt-deal"><option value="">Sin deal</option>${this.deals.map(d=>`<option value="${d.id}" ${dealId==d.id?'selected':''}>${d.title}</option>`).join('')}</select></div><div class="form-group"><label>Contacto</label><select id="qt-contact"><option value="">Sin contacto</option>${this.contacts.map(c=>`<option value="${c.id}">${c.first_name} ${c.last_name}</option>`).join('')}</select></div></div><div id="qt-items"><h4 style="margin-bottom:8px">Items</h4><div class="quote-item-row"><div class="form-group"><label>Producto</label><input type="text" id="qt-item-0" placeholder="Nombre"></div><div class="form-group"><label>Precio</label><input type="number" step="0.01" id="qt-price-0"></div><div class="form-group"><label>Cantidad</label><input type="number" id="qt-qty-0" value="1"></div><div class="form-group"><label>Total</label><input type="text" id="qt-subtotal-0" disabled></div></div></div><button class="btn btn-sm btn-outline" onclick="App.addQuoteItem()">+ Item</button><div class="form-row" style="margin-top:12px"><div class="form-group"><label>Impuesto ($)</label><input type="number" step="0.01" id="qt-tax" value="0"></div><div class="form-group"><label>Descuento ($)</label><input type="number" step="0.01" id="qt-discount" value="0"></div></div><div class="form-row"><div class="form-group"><label>Válida hasta</label><input type="date" id="qt-valid"></div><div class="form-group"><label>Notas</label><input type="text" id="qt-notes"></div></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveQuote(${quoteId})">Crear</button></div>`);
  },
  addQuoteItem() {
    const n=document.querySelectorAll('.quote-item-row').length;
    const div=document.createElement('div');div.className='quote-item-row';
    div.innerHTML=`<div class="form-group"><input type="text" id="qt-item-${n}" placeholder="Producto"></div><div class="form-group"><input type="number" step="0.01" id="qt-price-${n}"></div><div class="form-group"><input type="number" id="qt-qty-${n}" value="1"></div><div class="form-group"><input type="text" id="qt-subtotal-${n}" disabled></div>`;
    $('qt-items').appendChild(div);
  },
  async saveQuote(id) {
    const items=[];let i=0;
    while($(`qt-item-${i}`)){items.push({name:$(`qt-item-${i}`).value,price:parseFloat($(`qt-price-${i}`).value)||0,quantity:parseInt($(`qt-qty-${i}`).value)||1});i++;}
    const d={title:$('qt-title').value,deal_id:$('qt-deal').value||null,contact_id:$('qt-contact').value||null,items,tax:parseFloat($('qt-tax').value)||0,discount:parseFloat($('qt-discount').value)||0,valid_until:$('qt-valid').value,notes:$('qt-notes').value};
    try{await API.saveQuote(id,d);this.closeModal();this.toast('Cotización guardada');this.navigate('quotes');}catch(e){this.toast(e.message,'error');}
  },
  async delQuote(id) { if(!confirm('¿Eliminar?'))return; try{await API.delQuote(id);this.toast('Eliminada');this.navigate('quotes');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // TASKS
  // ═══════════════════════════════════════════════
  async pgTasks(el) {
    this.tasks = await API.getTasks();
    this.contacts = await API.getContacts();
    this.deals = await API.getDeals();
    el.innerHTML=`<div class="topbar"><h1>Tareas</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showTaskForm()">+ Nueva Tarea</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${this.tasks.length?`<table><thead><tr><th>Título</th><th>Vence</th><th>Prioridad</th><th>Estado</th><th>Contacto</th><th>Deal</th><th>Acciones</th></tr></thead><tbody>${this.tasks.map(t=>`<tr><td><a href="#" onclick="App.showItemDetail('task',${t.id});return false" style="font-weight:600;color:var(--primary)">${t.title}</a></td><td>${t.due_date||'-'}</td><td><span class="badge badge-${t.priority}">${t.priority}</span></td><td><span class="badge badge-${t.status}">${t.status==='pending'?'Pendiente':'Completada'}</span></td><td>${t.first_name?t.first_name+' '+t.last_name:'-'}</td><td>${t.deal_title||'-'}</td><td>${t.status==='pending'?`<button class="btn btn-sm btn-success" onclick="App.completeTask(${t.id})">✓</button>`:''} <button class="btn btn-sm btn-outline" onclick="App.showTaskForm(${t.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delTask(${t.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin tareas</h3></div>'}</div></div></div>`;
  },
  showTaskForm(id=null) {
    const t=id?this.tasks.find(x=>x.id===id):null;
    this.contacts=this.contacts||[];this.deals=this.deals||[];
    this.modal(`<div class="modal-header"><h2>${t?'Editar':'Nueva'} Tarea</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Título *</label><input type="text" id="tk-title" required value="${t?.title||''}"></div><div class="form-group"><label>Descripción</label><textarea id="tk-desc" rows="3">${t?.description||''}</textarea></div><div class="form-row"><div class="form-group"><label>Fecha límite</label><input type="date" id="tk-date" value="${t?.due_date||''}"></div><div class="form-group"><label>Prioridad</label><select id="tk-priority"><option value="low" ${t?.priority==='low'?'selected':''}>Baja</option><option value="medium" ${(!t||t?.priority==='medium')?'selected':''}>Media</option><option value="high" ${t?.priority==='high'?'selected':''}>Alta</option><option value="urgent" ${t?.priority==='urgent'?'selected':''}>Urgente</option></select></div></div><div class="form-row"><div class="form-group"><label>Contacto</label><select id="tk-contact"><option value="">Sin contacto</option>${this.contacts.map(c=>`<option value="${c.id}" ${t?.contact_id==c.id?'selected':''}>${c.first_name} ${c.last_name}</option>`).join('')}</select></div><div class="form-group"><label>Deal</label><select id="tk-deal"><option value="">Sin deal</option>${this.deals.map(d=>`<option value="${d.id}" ${t?.deal_id==d.id?'selected':''}>${d.title}</option>`).join('')}</select></div></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveTask(${id})">${t?'Guardar':'Crear'}</button></div>`);
  },
  async saveTask(id) { const d={title:$('tk-title').value,description:$('tk-desc').value,due_date:$('tk-date').value||null,priority:$('tk-priority').value,contact_id:$('tk-contact').value||null,deal_id:$('tk-deal').value||null,status:id?this.tasks.find(t=>t.id===id)?.status:'pending'}; try{await API.saveTask(id,d);this.closeModal();this.toast('Tarea guardada');this.navigate('tasks');}catch(e){this.toast(e.message,'error');} },
  async completeTask(id) { const t=this.tasks.find(x=>x.id===id); try{await API.saveTask(id,{...t,status:'completed'});this.toast('Completada');this.navigate('tasks');}catch(e){this.toast(e.message,'error');} },
  async delTask(id) { if(!confirm('¿Eliminar?'))return; try{await API.delTask(id);this.toast('Eliminada');this.navigate('tasks');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // PLAYBOOKS
  // ═══════════════════════════════════════════════
  async pgPlaybooks(el) {
    const p = await API.getPlaybooks();
    el.innerHTML=`<div class="topbar"><h1>Playbooks</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showPlaybookForm()">+ Nuevo Playbook</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${p.length?`<table><thead><tr><th>Nombre</th><th>Categoría</th><th>Acciones</th></tr></thead><tbody>${p.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('playbook',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td>${x.category}</td><td><button class="btn btn-sm btn-outline" onclick="App.showPlaybookForm(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delPlaybook(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin playbooks</h3><p>Crea scripts y guías para tu equipo de ventas</p></div>'}</div></div></div>`;
  },
  showPlaybookForm(id=null) {
    this.modal(`<div class="modal-header"><h2>${id?'Editar':'Nuevo'} Playbook</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-row"><div class="form-group"><label>Nombre *</label><input type="text" id="pb-name" required></div><div class="form-group"><label>Categoría</label><select id="pb-cat"><option value="sales">Ventas</option><option value="onboarding">Onboarding</option><option value="support">Soporte</option></select></div></div><div class="form-group"><label>Contenido</label><textarea id="pb-content" rows="10" placeholder="Escribe el script o guía aquí..."></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.savePlaybook()">Crear</button></div>`);
  },
  async savePlaybook() { const d={name:$('pb-name').value,category:$('pb-cat').value,content:$('pb-content').value}; try{await API.savePlaybook(null,d);this.closeModal();this.toast('Playbook creado');this.navigate('playbooks');}catch(e){this.toast(e.message,'error');} },
  async delPlaybook(id) { if(!confirm('¿Eliminar?'))return; try{await API.delPlaybook(id);this.toast('Eliminado');this.navigate('playbooks');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // TICKETS
  // ═══════════════════════════════════════════════
  async pgTickets(el) {
    const t = await API.getTickets();
    this.contacts = await API.getContacts();
    el.innerHTML=`<div class="topbar"><h1>Tickets de Soporte</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showTicketForm()">+ Nuevo Ticket</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${t.length?`<table><thead><tr><th>Asunto</th><th>Contacto</th><th>Prioridad</th><th>Estado</th><th>Categoría</th><th>Acciones</th></tr></thead><tbody>${t.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('ticket',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.subject}</a></td><td>${x.contact_name||'-'}</td><td><span class="badge badge-${x.priority}">${x.priority}</span></td><td><span class="badge badge-${x.status}">${this.statusLabel(x.status)}</span></td><td>${x.category}</td><td><button class="btn btn-sm btn-outline" onclick="App.showTicketForm(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delTicket(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin tickets</h3></div>'}</div></div></div>`;
  },
  showTicketForm(id=null) {
    this.contacts=this.contacts||[];
    this.modal(`<div class="modal-header"><h2>${id?'Editar':'Nuevo'} Ticket</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Asunto *</label><input type="text" id="tk2-subject" required></div><div class="form-row"><div class="form-group"><label>Contacto</label><select id="tk2-contact"><option value="">Sin contacto</option>${this.contacts.map(c=>`<option value="${c.id}">${c.first_name} ${c.last_name}</option>`).join('')}</select></div><div class="form-group"><label>Prioridad</label><select id="tk2-priority"><option value="low">Baja</option><option value="medium" selected>Media</option><option value="high">Alta</option><option value="urgent">Urgente</option></select></div></div><div class="form-row"><div class="form-group"><label>Categoría</label><select id="tk2-category"><option value="general">General</option><option value="technical">Técnico</option><option value="billing">Facturación</option><option value="feature_request">Solicitud</option></select></div><div class="form-group"><label>SLA Fecha límite</label><input type="datetime-local" id="tk2-sla"></div></div><div class="form-group"><label>Descripción</label><textarea id="tk2-desc" rows="4"></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveTicket(${id})">Crear</button></div>`);
  },
  async saveTicket(id) { const d={subject:$('tk2-subject').value,contact_id:$('tk2-contact').value||null,priority:$('tk2-priority').value,category:$('tk2-category').value,sla_due:$('tk2-sla').value||null,description:$('tk2-desc').value}; try{await API.saveTicket(id,d);this.closeModal();this.toast('Ticket creado');this.navigate('tickets');}catch(e){this.toast(e.message,'error');} },
  async delTicket(id) { if(!confirm('¿Eliminar?'))return; try{await API.delTicket(id);this.toast('Eliminado');this.navigate('tickets');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // NPS
  // ═══════════════════════════════════════════════
  async pgNPS(el) {
    const s = await API.getNPS();
    el.innerHTML=`<div class="topbar"><h1>NPS Surveys</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showNPSForm()">+ Nueva Encuesta</button></div></div><div class="page-content">${s.length?s.map(x=>`<div class="card" style="margin-bottom:16px;cursor:pointer" onclick="App.showItemDetail('nps',${x.id})"><div class="card-header"><h2>${x.name}</h2><span class="badge badge-active">${x.status}</span></div><div class="card-body"><div class="stats-grid"><div class="stat-card"><div class="stat-value">${x.nps_score}</div><div class="stat-label">NPS Score</div></div><div class="stat-card"><div class="stat-value">${x.response_count}</div><div class="stat-label">Respuestas</div></div><div class="stat-card"><div class="stat-value">${x.avg_score}</div><div class="stat-label">Promedio</div></div><div class="stat-card"><div class="stat-value" style="color:var(--green)">${x.promoters}</div><div class="stat-label">Promotores (9-10)</div></div><div class="stat-card"><div class="stat-value" style="color:var(--yellow)">${x.passives}</div><div class="stat-label">Pasivos (7-8)</div></div><div class="stat-card"><div class="stat-value" style="color:var(--red)">${x.detractors}</div><div class="stat-label">Detractores (0-6)</div></div></div></div></div>`).join(''):'<div class="empty-state"><h3>Sin encuestas NPS</h3><p>Crea encuestas para medir satisfacción del cliente</p></div>'}</div>`;
  },
  showNPSForm() {
    this.modal(`<div class="modal-header"><h2>Nueva Encuesta NPS</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-group"><label>Nombre *</label><input type="text" id="nps-name" required></div><div class="form-group"><label>Pregunta</label><input type="text" id="nps-question" value="¿Qué tan probable es que nos recomiende?"></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveNPS()">Crear</button></div>`);
  },
  async saveNPS() { try{await API.saveNPS({name:$('nps-name').value,question:$('nps-question').value});this.closeModal();this.toast('Encuesta creada');this.navigate('nps');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // LISTS (Segmentation)
  // ═══════════════════════════════════════════════
  async pgLists(el) {
    const l = await API.getLists();
    el.innerHTML=`<div class="topbar"><h1>Listas / Segmentación</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showListForm()">+ Nueva Lista</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${l.length?`<table><thead><tr><th>Nombre</th><th>Tipo</th><th>Miembros</th><th>Filtros</th><th>Acciones</th></tr></thead><tbody>${l.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('list',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td>${x.type}</td><td>${x.member_count||0}</td><td>${x.filters?.length||0} filtros</td><td><button class="btn btn-sm btn-danger" onclick="App.delList(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin listas</h3></div>'}</div></div></div>`;
  },
  showListForm() {
    this.modal(`<div class="modal-header"><h2>Nueva Lista</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-row"><div class="form-group"><label>Nombre *</label><input type="text" id="ls-name" required></div><div class="form-group"><label>Tipo</label><select id="ls-type"><option value="active">Activa</option><option value="static">Estática</option></select></div></div><div class="form-group"><label>Filtros (campo:operador:valor, uno por línea)</label><textarea id="ls-filters" rows="4" placeholder="status:equals:lead\ncompany:contains:tech\nlead_score:greater_than:50"></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveList()">Crear</button></div>`);
  },
  async saveList() { const filters=$('ls-filters').value.split('\n').filter(l=>l.trim()).map(l=>{const [field,operator,value]=l.split(':');return {field:field?.trim(),operator:operator?.trim(),value:value?.trim()};}); try{await API.saveList(null,{name:$('ls-name').value,type:$('ls-type').value,filters});this.closeModal();this.toast('Lista creada');this.navigate('lists');}catch(e){this.toast(e.message,'error');} },
  async delList(id) { if(!confirm('¿Eliminar?'))return; try{await API.delList(id);this.toast('Eliminada');this.navigate('lists');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // LEAD SCORING
  // ═══════════════════════════════════════════════
  async pgLeadScoring(el) {
    const d = await API.getLeadScoring();
    el.innerHTML=`<div class="topbar"><h1>Lead Scoring</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showLeadRuleForm()">+ Nueva Regla</button></div></div><div class="page-content"><div class="stats-grid"><div class="stat-card"><div class="stat-value">${d.total_contacts}</div><div class="stat-label">Contactos</div></div><div class="stat-card"><div class="stat-value">${d.avg_score}</div><div class="stat-label">Score Promedio</div></div><div class="stat-card"><div class="stat-value">${d.rules.length}</div><div class="stat-label">Reglas Activas</div></div></div><div class="card"><div class="card-header"><h2>Reglas de Scoring</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Campo</th><th>Operador</th><th>Valor</th><th>Puntos</th><th>Acciones</th></tr></thead><tbody>${d.rules.map(r=>`<tr><td>${r.field}</td><td>${r.operator}</td><td>${r.value}</td><td><strong>+${r.points}</strong></td><td><button class="btn btn-sm btn-danger" onclick="App.delLeadRule(${r.id})">X</button></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--muted)">Sin reglas</td></tr>'}</tbody></table></div></div></div>`;
  },
  showLeadRuleForm() {
    this.modal(`<div class="modal-header"><h2>Nueva Regla de Scoring</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-row"><div class="form-group"><label>Campo</label><select id="ls-field"><option value="status">Estado</option><option value="source">Fuente</option><option value="lifecycle_stage">Etapa</option><option value="company">Empresa</option><option value="job_title">Cargo</option></select></div><div class="form-group"><label>Operador</label><select id="ls-op"><option value="equals">Igual a</option><option value="contains">Contiene</option><option value="not_empty">No vacío</option></select></div></div><div class="form-row"><div class="form-group"><label>Valor</label><input type="text" id="ls-value" placeholder="Ej: customer"></div><div class="form-group"><label>Puntos</label><input type="number" id="ls-points" value="10"></div></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveLeadRule()">Crear</button></div>`);
  },
  async saveLeadRule() { try{await API.saveLeadRule({field:$('ls-field').value,operator:$('ls-op').value,value:$('ls-value').value,points:parseInt($('ls-points').value)||10});this.closeModal();this.toast('Regla creada');this.navigate('lead-scoring');}catch(e){this.toast(e.message,'error');} },
  async delLeadRule(id) { if(!confirm('¿Eliminar?'))return; try{await API.delLeadRule(id);this.toast('Eliminada');this.navigate('lead-scoring');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // FORECASTING
  // ═══════════════════════════════════════════════
  async pgForecasting(el) {
    const d = await API.getForecasting();
    el.innerHTML=`<div class="topbar"><h1>Forecasting</h1></div><div class="page-content"><div class="stats-grid"><div class="stat-card"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div><div class="stat-value">${this.money(d.pipeline_total)}</div><div class="stat-label">Pipeline Total</div></div><div class="stat-card"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg></div><div class="stat-value">${this.money(d.weighted_total)}</div><div class="stat-label">Valor Ponderado</div></div><div class="stat-card"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg></div><div class="stat-value">${this.money(d.won_total)}</div><div class="stat-label">Ganados</div></div><div class="stat-card"><div class="stat-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg></div><div class="stat-value">${this.money(d.lost_total)}</div><div class="stat-label">Perdidos</div></div><div class="stat-card"><div class="stat-icon yellow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/></svg></div><div class="stat-value">${d.win_rate}%</div><div class="stat-label">Win Rate</div></div></div>
      <div class="card"><div class="card-header"><h2>Forecast por Mes</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Mes</th><th>Deals</th><th>Total</th><th>Ponderado</th></tr></thead><tbody>${d.forecast.map(f=>`<tr><td><strong>${f.month}</strong></td><td>${f.count}</td><td>${this.money(f.total)}</td><td>${this.money(f.weighted)}</td></tr>`).join('')||'<tr><td colspan="4" style="text-align:center;color:var(--muted)">Sin datos</td></tr>'}</tbody></table></div></div>
    </div>`;
  },

  // ═══════════════════════════════════════════════
  // SNIPPETS
  // ═══════════════════════════════════════════════
  async pgSnippets(el) {
    const s = await API.getSnippets();
    el.innerHTML=`<div class="topbar"><h1>Snippets</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showSnippetForm()">+ Nuevo Snippet</button></div></div><div class="page-content"><div class="card"><div class="card-body" style="padding:0">${s.length?`<table><thead><tr><th>Nombre</th><th>Shortcut</th><th>Contenido</th><th>Acciones</th></tr></thead><tbody>${s.map(x=>`<tr><td><a href="#" onclick="App.showItemDetail('snippet',${x.id});return false" style="font-weight:600;color:var(--primary)">${x.name}</a></td><td><code>${x.shortcut}</code></td><td style="max-width:400px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${x.content}</td><td><button class="btn btn-sm btn-outline" onclick="App.showSnippetForm(${x.id})">Editar</button> <button class="btn btn-sm btn-danger" onclick="App.delSnippet(${x.id})">X</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state"><h3>Sin snippets</h3><p>Crea bloques de texto reutilizables</p></div>'}</div></div></div>`;
  },
  showSnippetForm(id=null) {
    this.modal(`<div class="modal-header"><h2>${id?'Editar':'Nuevo'} Snippet</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="form-row"><div class="form-group"><label>Nombre *</label><input type="text" id="sn-name" required></div><div class="form-group"><label>Shortcut</label><input type="text" id="sn-shortcut" placeholder="/saludo"></div></div><div class="form-group"><label>Contenido</label><textarea id="sn-content" rows="6"></textarea></div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveSnippet()">Crear</button></div>`);
  },
  async saveSnippet() { const d={name:$('sn-name').value,shortcut:$('sn-shortcut').value,content:$('sn-content').value}; try{await API.saveSnippet(null,d);this.closeModal();this.toast('Snippet creado');this.navigate('snippets');}catch(e){this.toast(e.message,'error');} },
  async delSnippet(id) { if(!confirm('¿Eliminar?'))return; try{await API.delSnippet(id);this.toast('Eliminado');this.navigate('snippets');}catch(e){this.toast(e.message,'error');} },

  // ═══════════════════════════════════════════════
  // REPORTS
  // ═══════════════════════════════════════════════
  async pgReports(el) {
    const [pipeline, activity, revenue, contacts, tickets] = await Promise.all([
      API.getReport('pipeline'), API.getReport('sales-activity'), API.getReport('revenue'), API.getReport('contacts'), API.getReport('tickets')
    ]);
    const maxStage = Math.max(...pipeline.map(s=>s.total),1);
    const maxActivity = Math.max(...activity.map(a=>a.emails+a.calls+a.meetings),1);
    el.innerHTML=`<div class="topbar"><h1>Reportes</h1></div><div class="page-content">
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Pipeline por Etapa</h2></div><div class="card-body"><div class="chart-bar">${pipeline.map(s=>`<div class="chart-bar-item"><div class="chart-bar-value">${this.money(s.total)}</div><div class="chart-bar-fill" style="height:${(s.total/maxStage)*80}px"></div><div class="chart-bar-label">${this.stageLabel(s.stage)}</div></div>`).join('')}</div></div></div>
        <div class="card"><div class="card-header"><h2>Actividad de Ventas (7 días)</h2></div><div class="card-body"><div class="chart-bar">${activity.map(a=>{const t=a.emails+a.calls+a.meetings;return `<div class="chart-bar-item"><div class="chart-bar-value">${t}</div><div class="chart-bar-fill" style="height:${(t/maxActivity)*80}px;background:var(--secondary)"></div><div class="chart-bar-label">${a.date.substring(5)}</div></div>`;}).join('')}</div></div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Contactos por Estado</h2></div><div class="card-body">${contacts.byStatus.map(s=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span class="badge badge-${s.label}" style="width:100px">${this.statusLabel(s.label)}</span><div style="flex:1;height:20px;background:var(--bg);border-radius:4px;overflow:hidden"><div style="height:100%;width:${s.value/(Math.max(...contacts.byStatus.map(x=>x.value),1))*100}%;background:var(--primary);border-radius:4px"></div></div><strong>${s.value}</strong></div>`).join('')}</div></div>
        <div class="card"><div class="card-header"><h2>Contactos por Fuente</h2></div><div class="card-body">${contacts.bySource.map(s=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span class="badge badge-${s.label}" style="width:100px">${s.label}</span><div style="flex:1;height:20px;background:var(--bg);border-radius:4px;overflow:hidden"><div style="height:100%;width:${s.value/(Math.max(...contacts.bySource.map(x=>x.value),1))*100}%;background:var(--secondary);border-radius:4px"></div></div><strong>${s.value}</strong></div>`).join('')}</div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Revenue por Mes</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Mes</th><th>Ganados</th><th>Perdidos</th><th>Pipeline</th></tr></thead><tbody>${revenue.map(r=>`<tr><td><strong>${r.month}</strong></td><td style="color:var(--green)">${this.money(r.won)}</td><td style="color:var(--red)">${this.money(r.lost)}</td><td>${this.money(r.pipeline)}</td></tr>`).join('')||'<tr><td colspan="4" style="text-align:center;color:var(--muted)">Sin datos</td></tr>'}</tbody></table></div></div>
      <div class="card"><div class="card-header"><h2>Tickets</h2></div><div class="card-body"><div class="stats-grid"><div class="stat-card"><div class="stat-value">${tickets.total}</div><div class="stat-label">Total</div></div><div class="stat-card"><div class="stat-value">${tickets.open}</div><div class="stat-label">Abiertos</div></div><div class="stat-card"><div class="stat-value">${tickets.in_progress}</div><div class="stat-label">En Progreso</div></div><div class="stat-card"><div class="stat-value">${tickets.resolved}</div><div class="stat-label">Resueltos</div></div></div></div></div>
    </div>`;
  },

  // ═══════════════════════════════════════════════
  // PROFILE
  // ═══════════════════════════════════════════════
  async pgProfile(el) {
    const p = await API.getProfile();
    el.innerHTML=`<div class="topbar"><h1>Mi Perfil</h1></div><div class="page-content">
      <div class="profile-header">
        <div class="profile-avatar-container">
          <div class="user-avatar user-avatar-xl" id="profile-avatar">${p.photo?`<img src="${p.photo}" alt="">`:this.initials(p.name)}</div>
          <div class="avatar-overlay" onclick="document.getElementById('photo-input').click()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
          </div>
          <input type="file" id="photo-input" accept="image/*" style="display:none" onchange="App.uploadPhoto(this)">
        </div>
        <div class="profile-info">
          <h2>${p.name}</h2>
          <p>${p.email}</p>
          <span class="role-badge">${p.role==='admin'?'Administrador':'Operador'}</span>
          <p style="margin-top:8px;font-size:12px;color:var(--muted)">Miembro desde ${new Date(p.created_at).toLocaleDateString('es')}</p>
        </div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Información Personal</h2></div><div class="card-body">
          <div class="form-group"><label>Nombre</label><input type="text" id="pf-name" value="${p.name}"></div>
          <div class="form-group"><label>Email</label><input type="email" id="pf-email" value="${p.email}" disabled style="opacity:.6"></div>
          <div class="form-group"><label>Empresa</label><input type="text" id="pf-company" value="${p.company||''}"></div>
          <button class="btn btn-primary" onclick="App.saveProfile()">Guardar Cambios</button>
        </div></div>
        <div class="card"><div class="card-header"><h2>Cambiar Contraseña</h2></div><div class="card-body">
          <div class="form-group"><label>Contraseña Actual</label><input type="password" id="pf-current-pass" placeholder="••••••••"></div>
          <div class="form-group"><label>Nueva Contraseña</label><input type="password" id="pf-new-pass" placeholder="Mínimo 6 caracteres"></div>
          <div class="form-group"><label>Confirmar Nueva Contraseña</label><input type="password" id="pf-confirm-pass" placeholder="••••••••"></div>
          <button class="btn btn-primary" onclick="App.savePassword()">Actualizar Contraseña</button>
        </div></div>
      </div>
    </div>`;
  },
  async uploadPhoto(input) {
    const file = input.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { this.toast('La imagen no puede superar 2MB','error'); return; }
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target.result;
      try {
        const d = await API.updateProfile({ photo: base64 });
        API.user.photo = d.photo;
        localStorage.setItem('u', JSON.stringify(API.user));
        const av = document.getElementById('sidebar-avatar');
        if (av) av.innerHTML = `<img src="${d.photo}" alt="">`;
        this.toast('Foto actualizada');
        this.loadPage();
      } catch(err) { this.toast(err.message,'error'); }
    };
    reader.readAsDataURL(file);
  },
  async saveProfile() {
    try {
      const d = await API.updateProfile({ name:$('pf-name').value, company:$('pf-company').value });
      API.user.name = d.name;
      API.user.company = d.company;
      localStorage.setItem('u', JSON.stringify(API.user));
      this.toast('Perfil actualizado');
      this.showApp();
    } catch(e) { this.toast(e.message,'error'); }
  },
  async savePassword() {
    const np = $('pf-new-pass').value;
    if (np !== $('pf-confirm-pass').value) { this.toast('Las contraseñas no coinciden','error'); return; }
    if (np.length < 6) { this.toast('La contraseña debe tener al menos 6 caracteres','error'); return; }
    try {
      await API.updatePassword({ current_password:$('pf-current-pass').value, new_password:np });
      this.toast('Contraseña actualizada');
      $('pf-current-pass').value=''; $('pf-new-pass').value=''; $('pf-confirm-pass').value='';
    } catch(e) { this.toast(e.message,'error'); }
  },

  // ═══════════════════════════════════════════════
  // ACTIVITIES
  // ═══════════════════════════════════════════════
  async pgActivities(el) {
    const a = await API.getActivities();
    el.innerHTML=`<div class="topbar"><h1>Actividad Reciente</h1></div><div class="page-content"><div class="card"><div class="card-body">${a.length?a.map(x=>`<div class="activity-item"><div class="activity-dot"></div><div class="activity-content"><div class="activity-desc">${x.description}</div><div class="activity-time">${this.ago(x.created_at)}</div></div></div>`).join(''):'<div class="empty-state"><h3>Sin actividad</h3></div>'}</div></div></div>`;
  },

  // ═══════════════════════════════════════════════
  // OPERATORS (Admin only)
  // ═══════════════════════════════════════════════
  async pgOperators(el) {
    try {
      this.operators = await API.getOperators();
    } catch(e) {
      el.innerHTML=`<div class="topbar"><h1>Operadores</h1></div><div class="page-content"><div class="empty-state"><h3>Sin permisos</h3><p>Solo administradores pueden ver esta sección</p></div></div>`;
      return;
    }
    const totalDeals = this.operators.reduce((s,o)=>s+(o.stats?.deals||0),0);
    const totalValue = this.operators.reduce((s,o)=>s+(o.stats?.deal_value||0),0);
    const totalContacts = this.operators.reduce((s,o)=>s+(o.stats?.contacts||0),0);
    const totalTasks = this.operators.reduce((s,o)=>s+(o.stats?.tasks_pending||0),0);
    el.innerHTML=`<div class="topbar"><h1>Operadores</h1><div class="topbar-actions"><button class="btn btn-primary" onclick="App.showOperatorForm()">+ Nuevo Operador</button></div></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="stat-value">${this.operators.length}</div><div class="stat-label">Total Operadores</div></div>
        <div class="stat-card"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="stat-value">${this.operators.filter(o=>o.status==='active').length}</div><div class="stat-label">Activos</div></div>
        <div class="stat-card"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div><div class="stat-value">${this.money(totalValue)}</div><div class="stat-label">Total Deals</div></div>
        <div class="stat-card"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="stat-value">${totalContacts}</div><div class="stat-label">Contactos Asignados</div></div>
        <div class="stat-card"><div class="stat-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/></svg></div><div class="stat-value">${totalTasks}</div><div class="stat-label">Tareas Pendientes</div></div>
      </div>
      <div class="card"><div class="card-body" style="padding:0">
        <table><thead><tr><th>Operador</th><th>Email</th><th>Rol</th><th>Estado</th><th>Contactos</th><th>Deals</th><th>Valor Deals</th><th>Tareas Pend.</th><th>Última Actividad</th><th>Acciones</th></tr></thead><tbody>
        ${this.operators.map(o=>`<tr>
          <td><div style="display:flex;align-items:center;gap:8px"><div class="user-avatar" style="width:32px;height:32px;font-size:11px;background:${o.role==='admin'?'var(--primary)':'var(--secondary)'}">${this.initials(o.name)}</div><div><strong>${o.name}</strong><div style="font-size:11px;color:var(--muted)">${o.company||''}</div></div></div></td>
          <td>${o.email}</td>
          <td><span class="badge" style="background:${o.role==='admin'?'var(--primary)':'#6366f1'};color:white">${o.role==='admin'?'Administrador':'Operador'}</span></td>
          <td><span class="badge" style="background:${o.status==='active'?'var(--green)':'var(--red)'};color:white">${o.status==='active'?'Activo':'Inactivo'}</span></td>
          <td><strong>${o.stats?.contacts||0}</strong></td>
          <td><strong>${o.stats?.deals||0}</strong></td>
          <td>${this.money(o.stats?.deal_value||0)}</td>
          <td>${o.stats?.tasks_pending||0}</td>
          <td>${o.stats?.last_activity?this.ago(o.stats?.last_activity):'<span style="color:var(--muted)">Sin actividad</span>'}</td>
          <td>
            <button class="btn btn-sm btn-outline" onclick="App.showOperatorForm(${o.id})">Editar</button>
            <button class="btn btn-sm ${o.status==='active'?'btn-danger':'btn-success'}" onclick="App.toggleOperator(${o.id},'${o.status==='active'?'inactive':'active'}')">${o.status==='active'?'Desactivar':'Activar'}</button>
            ${o.id!==API.user.id?`<button class="btn btn-sm btn-danger" onclick="App.delOperator(${o.id})">X</button>`:''}
          </td>
        </tr>`).join('')||'<tr><td colspan="10" style="text-align:center;color:var(--muted)">Sin operadores</td></tr>'}
        </tbody></table>
      </div></div>
    </div>`;
  },

  showOperatorForm(id=null) {
    const o = id ? this.operators.find(x=>x.id===id) : null;
    this.modal(`<div class="modal-header"><h2>${o?'Editar':'Nuevo'} Operador</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body">
      <div class="form-row"><div class="form-group"><label>Nombre *</label><input type="text" id="op-name" required value="${o?.name||''}"></div><div class="form-group"><label>Email *</label><input type="email" id="op-email" required value="${o?.email||''}"></div></div>
      ${!o?'<div class="form-row"><div class="form-group"><label>Contraseña *</label><input type="password" id="op-pass" required></div><div class="form-group"><label>Confirmar</label><input type="password" id="op-pass2"></div></div>':''}
      <div class="form-row"><div class="form-group"><label>Empresa</label><input type="text" id="op-company" value="${o?.company||''}"></div><div class="form-group"><label>Rol</label><select id="op-role"><option value="user" ${o?.role!=='admin'?'selected':''}>Operador</option><option value="admin" ${o?.role==='admin'?'selected':''}>Administrador</option></select></div></div>
    </div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cancelar</button><button class="btn btn-primary" onclick="App.saveOperator(${id})">${o?'Guardar':'Crear'}</button></div>`);
  },

  async saveOperator(id) {
    const pass = $('op-pass')?.value;
    if (!id && pass !== ($('op-pass2')?.value||'')) { this.toast('Las contraseñas no coinciden','error'); return; }
    const d = {name:$('op-name').value,email:$('op-email').value,company:$('op-company').value,role:$('op-role').value};
    if (pass) d.password = pass;
    try { await API.saveOperator(id, d); this.closeModal(); this.toast(id?'Operador actualizado':'Operador creado'); this.navigate('operators'); } catch(e) { this.toast(e.message,'error'); }
  },

  async toggleOperator(id, status) {
    if (!confirm(`¿${status==='active'?'Activar':'Desactivar'} operador?`)) return;
    try { await API.toggleOperatorStatus(id, status); this.toast('Estado actualizado'); this.navigate('operators'); } catch(e) { this.toast(e.message,'error'); }
  },

  async delOperator(id) {
    if (!confirm('¿Eliminar operador? Esta acción no se puede deshacer.')) return;
    try { await API.delOperator(id); this.toast('Operador eliminado'); this.navigate('operators'); } catch(e) { this.toast(e.message,'error'); }
  },

  // ═══════════════════════════════════════════════
  // SECTION OVERVIEW PAGES
  // ═══════════════════════════════════════════════
  async pgSectionCRM(el) {
    const [contacts, companies, deals, products] = await Promise.all([
      API.getContacts(), API.getCompanies(), API.getDeals(), API.getProducts()
    ]);
    const wonDeals = deals.filter(d => d.stage === 'closed_won');
    const pipelineDeals = deals.filter(d => !['closed_won','closed_lost'].includes(d.stage));
    const totalValue = deals.reduce((s,d) => s + (d.amount||0), 0);
    const wonValue = wonDeals.reduce((s,d) => s + (d.amount||0), 0);
    el.innerHTML = `<div class="topbar"><h1>CRM - Resumen</h1></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card" onclick="App.navigate('contacts')" style="cursor:pointer"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="stat-value">${contacts.length}</div><div class="stat-label">Contactos</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todos →</div></div>
        <div class="stat-card" onclick="App.navigate('companies')" style="cursor:pointer"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/></svg></div><div class="stat-value">${companies.length}</div><div class="stat-label">Empresas</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
        <div class="stat-card" onclick="App.navigate('deals')" style="cursor:pointer"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div><div class="stat-value">${deals.length}</div><div class="stat-label">Deals (${this.money(totalValue)})</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver pipeline →</div></div>
        <div class="stat-card" onclick="App.navigate('products')" style="cursor:pointer"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01"/></svg></div><div class="stat-value">${products.length}</div><div class="stat-label">Productos</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver catálogo →</div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Deals Ganados</h2><span style="color:var(--green);font-weight:700">${this.money(wonValue)}</span></div><div class="card-body" style="padding:0"><table><thead><tr><th>Deal</th><th>Monto</th></tr></thead><tbody>${wonDeals.map(d=>`<tr onclick="App.viewDeal(${d.id})" style="cursor:pointer"><td><strong>${d.title}</strong></td><td>${this.money(d.amount)}</td></tr>`).join('')||'<tr><td colspan="2" style="text-align:center;color:var(--muted)">Sin deals ganados</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Pipeline Activo</h2><span style="font-weight:700">${pipelineDeals.length} deals</span></div><div class="card-body" style="padding:0"><table><thead><tr><th>Deal</th><th>Etapa</th><th>Monto</th></tr></thead><tbody>${pipelineDeals.map(d=>`<tr onclick="App.viewDeal(${d.id})" style="cursor:pointer"><td><strong>${d.title}</strong></td><td><span class="badge badge-${d.stage}">${this.stageLabel(d.stage)}</span></td><td>${this.money(d.amount)}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin deals activos</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Contactos por Estado</h2></div><div class="card-body">${this.groupCount(contacts, 'status').map(([k,v])=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span class="badge badge-${k}" style="width:100px">${this.statusLabel(k)}</span><div style="flex:1;height:20px;background:var(--bg);border-radius:4px;overflow:hidden"><div style="height:100%;width:${(v/contacts.length)*100}%;background:var(--primary);border-radius:4px"></div></div><strong>${v}</strong></div>`).join('')}</div></div>
      <div class="card"><div class="card-header"><h2>Últimos Contactos</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('contacts')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Email</th><th>Empresa</th><th>Score</th></tr></thead><tbody>${contacts.slice(0,5).map(c=>`<tr onclick="App.viewContact(${c.id})" style="cursor:pointer"><td><strong>${c.first_name} ${c.last_name}</strong></td><td>${c.email||'-'}</td><td>${c.company||'-'}</td><td><strong>${c.lead_score||0}</strong></td></tr>`).join('')}</tbody></table></div></div>
    </div>`;
  },

  async pgSectionMarketing(el) {
    const [campaigns, forms, templates, sequences] = await Promise.all([
      API.getCampaigns(), API.getForms(), API.getEmailTemplates(), API.getSequences()
    ]);
    el.innerHTML = `<div class="topbar"><h1>Marketing - Resumen</h1></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card" onclick="App.navigate('campaigns')" style="cursor:pointer"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></div><div class="stat-value">${campaigns.length}</div><div class="stat-label">Campañas</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
        <div class="stat-card" onclick="App.navigate('forms')" style="cursor:pointer"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg></div><div class="stat-value">${forms.length}</div><div class="stat-label">Formularios</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todos →</div></div>
        <div class="stat-card" onclick="App.navigate('email-templates')" style="cursor:pointer"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6"/></svg></div><div class="stat-value">${templates.length}</div><div class="stat-label">Templates Email</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todos →</div></div>
        <div class="stat-card" onclick="App.navigate('sequences')" style="cursor:pointer"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div><div class="stat-value">${sequences.length}</div><div class="stat-label">Secuencias</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Campañas Activas</h2><button class="btn btn-sm btn-primary" onclick="App.navigate('campaigns')">+ Nueva</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Tipo</th><th>Estado</th><th>Enviados</th><th>Aperturas</th><th>Clicks</th><th>Presupuesto</th></tr></thead><tbody>${campaigns.map(c=>`<tr><td><a href="#" onclick="App.showItemDetail('campaign',${c.id});return false" style="font-weight:600;color:var(--primary)">${c.name}</a></td><td>${c.type}</td><td><span class="badge badge-${c.status}">${c.status}</span></td><td>${c.sent||0}</td><td>${c.opens||0}</td><td>${c.clicks||0}</td><td>${this.money(c.budget)}</td></tr>`).join('')||'<tr><td colspan="7" style="text-align:center;color:var(--muted)">Sin campañas</td></tr>'}</tbody></table></div></div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Formularios</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('forms')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Tipo</th><th>Envíos</th></tr></thead><tbody>${forms.slice(0,5).map(f=>`<tr><td><a href="#" onclick="App.showItemDetail('form',${f.id});return false" style="font-weight:600;color:var(--primary)">${f.name}</a></td><td>${f.type}</td><td>${f.submission_count||0}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin formularios</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Secuencias</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('sequences')">Ver todas</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Pasos</th><th>Estado</th></tr></thead><tbody>${sequences.map(s=>`<tr><td><a href="#" onclick="App.showItemDetail('sequence',${s.id});return false" style="font-weight:600;color:var(--primary)">${s.name}</a></td><td>${s.steps?.length||0}</td><td><span class="badge badge-${s.status}">${s.status}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin secuencias</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Templates de Email</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('email-templates')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Asunto</th><th>Categoría</th></tr></thead><tbody>${templates.slice(0,5).map(t=>`<tr><td><a href="#" onclick="App.showItemDetail('email-template',${t.id});return false" style="font-weight:600;color:var(--primary)">${t.name}</a></td><td>${t.subject}</td><td>${t.category}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin templates</td></tr>'}</tbody></table></div></div>
    </div>`;
  },

  async pgSectionVentas(el) {
    const [meetings, quotes, tasks, playbooks, deals] = await Promise.all([
      API.getMeetings(), API.getQuotes(), API.getTasks(), API.getPlaybooks(), API.getDeals()
    ]);
    const pendingTasks = tasks.filter(t => t.status === 'pending');
    const upcomingMeetings = meetings.filter(m => m.status === 'scheduled');
    const totalQuotes = quotes.reduce((s,q) => s + (q.total||0), 0);
    const totalPipeline = deals.filter(d => !['closed_won','closed_lost'].includes(d.stage)).reduce((s,d) => s + (d.amount||0), 0);
    el.innerHTML = `<div class="topbar"><h1>Ventas - Resumen</h1></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card" onclick="App.navigate('meetings')" style="cursor:pointer"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg></div><div class="stat-value">${upcomingMeetings.length}</div><div class="stat-label">Reuniones Próximas</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
        <div class="stat-card" onclick="App.navigate('quotes')" style="cursor:pointer"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M12 18v-6M9 15h6"/></svg></div><div class="stat-value">${this.money(totalQuotes)}</div><div class="stat-label">Cotizaciones (${quotes.length})</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
        <div class="stat-card" onclick="App.navigate('tasks')" style="cursor:pointer"><div class="stat-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div><div class="stat-value">${pendingTasks.length}</div><div class="stat-label">Tareas Pendientes</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
        <div class="stat-card" onclick="App.navigate('playbooks')" style="cursor:pointer"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div><div class="stat-value">${playbooks.length}</div><div class="stat-label">Playbooks</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todos →</div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Reuniones Próximas</h2><button class="btn btn-sm btn-primary" onclick="App.navigate('meetings')">+ Nueva</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Título</th><th>Fecha</th><th>Hora</th><th>Duración</th><th>Estado</th></tr></thead><tbody>${upcomingMeetings.map(m=>`<tr><td><a href="#" onclick="App.showItemDetail('meeting',${m.id});return false" style="font-weight:600;color:var(--primary)">${m.title}</a></td><td>${m.date||'-'}</td><td>${m.time||'-'}</td><td>${m.duration}min</td><td><span class="badge badge-${m.status}">${m.status}</span></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--muted)">Sin reuniones programadas</td></tr>'}</tbody></table></div></div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Tareas Pendientes</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('tasks')">Ver todas</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Tarea</th><th>Vence</th><th>Prioridad</th></tr></thead><tbody>${pendingTasks.slice(0,6).map(t=>`<tr><td><a href="#" onclick="App.showItemDetail('task',${t.id});return false" style="font-weight:600;color:var(--primary)">${t.title}</a></td><td>${t.due_date||'-'}</td><td><span class="badge badge-${t.priority}">${t.priority}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin tareas pendientes</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Cotizaciones</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('quotes')">Ver todas</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Título</th><th>Total</th><th>Estado</th></tr></thead><tbody>${quotes.slice(0,5).map(q=>`<tr><td><a href="#" onclick="App.showItemDetail('quote',${q.id});return false" style="font-weight:600;color:var(--primary)">${q.title}</a></td><td>${this.money(q.total)}</td><td><span class="badge badge-${q.status}">${q.status}</span></td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin cotizaciones</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Playbooks</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('playbooks')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Categoría</th></tr></thead><tbody>${playbooks.map(p=>`<tr><td><a href="#" onclick="App.showItemDetail('playbook',${p.id});return false" style="font-weight:600;color:var(--primary)">${p.name}</a></td><td>${p.category}</td></tr>`).join('')||'<tr><td colspan="2" style="text-align:center;color:var(--muted)">Sin playbooks</td></tr>'}</tbody></table></div></div>
    </div>`;
  },

  async pgSectionSoporte(el) {
    const [tickets, nps] = await Promise.all([ API.getTickets(), API.getNPS() ]);
    const open = tickets.filter(t => t.status === 'open');
    const inProgress = tickets.filter(t => t.status === 'in_progress');
    const resolved = tickets.filter(t => t.status === 'resolved');
    const urgent = tickets.filter(t => t.priority === 'urgent');
    el.innerHTML = `<div class="topbar"><h1>Soporte - Resumen</h1></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card" onclick="App.navigate('tickets')" style="cursor:pointer"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><div class="stat-value">${tickets.length}</div><div class="stat-label">Total Tickets</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todos →</div></div>
        <div class="stat-card"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><div class="stat-value">${open.length}</div><div class="stat-label">Abiertos</div></div>
        <div class="stat-card"><div class="stat-icon yellow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/></svg></div><div class="stat-value">${inProgress.length}</div><div class="stat-label">En Progreso</div></div>
        <div class="stat-card"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/></svg></div><div class="stat-value">${resolved.length}</div><div class="stat-label">Resueltos</div></div>
        <div class="stat-card"><div class="stat-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div><div class="stat-value">${urgent.length}</div><div class="stat-label">Urgentes</div></div>
        <div class="stat-card" onclick="App.navigate('nps')" style="cursor:pointer"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10M18 20V4M6 20v-4"/></svg></div><div class="stat-value">${nps.length}</div><div class="stat-label">Encuestas NPS</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Todos los Tickets</h2><button class="btn btn-sm btn-primary" onclick="App.navigate('tickets')">+ Nuevo Ticket</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Asunto</th><th>Prioridad</th><th>Estado</th><th>Categoría</th></tr></thead><tbody>${tickets.map(t=>`<tr><td><a href="#" onclick="App.showItemDetail('ticket',${t.id});return false" style="font-weight:600;color:var(--primary)">${t.subject}</a></td><td><span class="badge badge-${t.priority}">${t.priority}</span></td><td><span class="badge badge-${t.status}">${this.statusLabel(t.status)}</span></td><td>${t.category}</td></tr>`).join('')||'<tr><td colspan="4" style="text-align:center;color:var(--muted)">Sin tickets</td></tr>'}</tbody></table></div></div>
      ${nps.length?`<div class="card"><div class="card-header"><h2>Encuestas NPS</h2></div><div class="card-body">${nps.map(x=>`<div style="display:flex;align-items:center;gap:16px;padding:12px 0;border-bottom:1px solid var(--border);cursor:pointer" onclick="App.showItemDetail('nps',${x.id})"><div style="flex:1"><strong>${x.name}</strong><div style="font-size:12px;color:var(--muted)">${x.question}</div></div><div style="text-align:center"><div style="font-size:20px;font-weight:700">${x.nps_score}</div><div style="font-size:11px;color:var(--muted)">NPS Score</div></div><div style="text-align:center"><div style="font-size:20px;font-weight:700">${x.response_count}</div><div style="font-size:11px;color:var(--muted)">Respuestas</div></div><span class="badge badge-${x.status}">${x.status}</span></div>`).join('')}</div></div>`:''}
    </div>`;
  },

  async pgSectionDatos(el) {
    const [lists, leadScoring, forecasting, snippets] = await Promise.all([
      API.getLists(), API.getLeadScoring(), API.getForecasting(), API.getSnippets()
    ]);
    el.innerHTML = `<div class="topbar"><h1>Datos - Resumen</h1></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card" onclick="App.navigate('lists')" style="cursor:pointer"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></div><div class="stat-value">${lists.length}</div><div class="stat-label">Listas</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todas →</div></div>
        <div class="stat-card" onclick="App.navigate('lead-scoring')" style="cursor:pointer"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div><div class="stat-value">${leadScoring.rules.length}</div><div class="stat-label">Reglas Scoring</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver reglas →</div></div>
        <div class="stat-card" onclick="App.navigate('forecasting')" style="cursor:pointer"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg></div><div class="stat-value">${this.money(forecasting.weighted_total)}</div><div class="stat-label">Forecast Ponderado</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver forecast →</div></div>
        <div class="stat-card" onclick="App.navigate('snippets')" style="cursor:pointer"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg></div><div class="stat-value">${snippets.length}</div><div class="stat-label">Snippets</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver todos →</div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Listas de Segmentación</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('lists')">Ver todas</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Tipo</th><th>Miembros</th></tr></thead><tbody>${lists.map(l=>`<tr><td><a href="#" onclick="App.showItemDetail('list',${l.id});return false" style="font-weight:600;color:var(--primary)">${l.name}</a></td><td>${l.type}</td><td>${l.member_count||0}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin listas</td></tr>'}</tbody></table></div></div>
        <div class="card"><div class="card-header"><h2>Reglas de Scoring</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('lead-scoring')">Ver reglas</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Campo</th><th>Operador</th><th>Valor</th><th>Puntos</th></tr></thead><tbody>${leadScoring.rules.map(r=>`<tr><td>${r.field}</td><td>${r.operator}</td><td>${r.value}</td><td><strong>+${r.points}</strong></td></tr>`).join('')||'<tr><td colspan="4" style="text-align:center;color:var(--muted)">Sin reglas</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Forecast por Mes</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('forecasting')">Ver completo</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Mes</th><th>Deals</th><th>Total</th><th>Ponderado</th></tr></thead><tbody>${forecasting.forecast.map(f=>`<tr><td><strong>${f.month}</strong></td><td>${f.count}</td><td>${this.money(f.total)}</td><td>${this.money(f.weighted)}</td></tr>`).join('')||'<tr><td colspan="4" style="text-align:center;color:var(--muted)">Sin datos</td></tr>'}</tbody></table></div></div>
      <div class="card"><div class="card-header"><h2>Snippets</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('snippets')">Ver todos</button></div><div class="card-body" style="padding:0"><table><thead><tr><th>Nombre</th><th>Shortcut</th><th>Contenido</th></tr></thead><tbody>${snippets.map(s=>`<tr><td><a href="#" onclick="App.showItemDetail('snippet',${s.id});return false" style="font-weight:600;color:var(--primary)">${s.name}</a></td><td><code>${s.shortcut}</code></td><td style="max-width:400px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s.content}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin snippets</td></tr>'}</tbody></table></div></div>
    </div>`;
  },

  async pgSectionReportes(el) {
    const [pipeline, activity, revenue, contacts, tickets, activities] = await Promise.all([
      API.getReport('pipeline'), API.getReport('sales-activity'), API.getReport('revenue'),
      API.getReport('contacts'), API.getReport('tickets'), API.getActivities()
    ]);
    const maxStage = Math.max(...pipeline.map(s=>s.total),1);
    const maxActivity = Math.max(...activity.map(a=>a.emails+a.calls+a.meetings),1);
    el.innerHTML = `<div class="topbar"><h1>Reportes - Resumen</h1></div><div class="page-content">
      <div class="stats-grid">
        <div class="stat-card" onclick="App.navigate('reports')" style="cursor:pointer"><div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg></div><div class="stat-value">${this.money(revenue.reduce((s,r)=>s+r.won,0))}</div><div class="stat-label">Revenue Total Ganado</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver reportes →</div></div>
        <div class="stat-card" onclick="App.navigate('activities')" style="cursor:pointer"><div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg></div><div class="stat-value">${activities.length}</div><div class="stat-label">Actividades</div><div style="font-size:11px;color:var(--primary);margin-top:4px">Ver actividad →</div></div>
        <div class="stat-card"><div class="stat-icon orange"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg></div><div class="stat-value">${tickets.open}</div><div class="stat-label">Tickets Abiertos</div></div>
        <div class="stat-card"><div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="stat-value">${contacts.byStatus.reduce((s,c)=>s+c.value,0)}</div><div class="stat-label">Total Contactos</div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Pipeline por Etapa</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('reports')">Ver completo</button></div><div class="card-body"><div class="chart-bar">${pipeline.map(s=>`<div class="chart-bar-item"><div class="chart-bar-value">${this.money(s.total)}</div><div class="chart-bar-fill" style="height:${(s.total/maxStage)*80}px"></div><div class="chart-bar-label">${this.stageLabel(s.stage)}</div></div>`).join('')}</div></div></div>
        <div class="card"><div class="card-header"><h2>Actividad (7 días)</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('activities')">Ver detalle</button></div><div class="card-body"><div class="chart-bar">${activity.map(a=>{const t=a.emails+a.calls+a.meetings;return `<div class="chart-bar-item"><div class="chart-bar-value">${t}</div><div class="chart-bar-fill" style="height:${(t/maxActivity)*80}px;background:var(--secondary)"></div><div class="chart-bar-label">${a.date.substring(5)}</div></div>`;}).join('')}</div></div></div>
      </div>
      <div class="grid-2">
        <div class="card"><div class="card-header"><h2>Contactos por Estado</h2></div><div class="card-body">${contacts.byStatus.map(s=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span class="badge badge-${s.label}" style="width:100px">${this.statusLabel(s.label)}</span><div style="flex:1;height:20px;background:var(--bg);border-radius:4px;overflow:hidden"><div style="height:100%;width:${s.value/(Math.max(...contacts.byStatus.map(x=>x.value),1))*100}%;background:var(--primary);border-radius:4px"></div></div><strong>${s.value}</strong></div>`).join('')}</div></div>
        <div class="card"><div class="card-header"><h2>Revenue por Mes</h2></div><div class="card-body" style="padding:0"><table><thead><tr><th>Mes</th><th>Ganados</th><th>Perdidos</th></tr></thead><tbody>${revenue.map(r=>`<tr><td><strong>${r.month}</strong></td><td style="color:var(--green)">${this.money(r.won)}</td><td style="color:var(--red)">${this.money(r.lost)}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--muted)">Sin datos</td></tr>'}</tbody></table></div></div>
      </div>
      <div class="card"><div class="card-header"><h2>Actividad Reciente</h2><button class="btn btn-sm btn-outline" onclick="App.navigate('activities')">Ver toda</button></div><div class="card-body">${activities.slice(0,8).map(a=>`<div class="activity-item"><div class="activity-dot"></div><div class="activity-content"><div class="activity-desc">${a.description}</div><div class="activity-time">${this.ago(a.created_at)}</div></div></div>`).join('')}</div></div>
    </div>`;
  },

  groupCount(arr, key) {
    const map = {};
    arr.forEach(item => { const k = item[key] || 'other'; map[k] = (map[k]||0) + 1; });
    return Object.entries(map).sort((a,b) => b[1] - a[1]);
  },

  priorityLabel(s) { return {low:'Baja',medium:'Media',high:'Alta',urgent:'Urgente'}[s]||s; },

  async showItemDetail(type, id) {
    const configs = {
      company: {
        get: async () => { const cs = await API.getCompanies(); return cs.find(c=>c.id===id); },
        title: c => `<a href="#" onclick="App.navigate('companies');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Empresas</a> / ${c.name}`,
        edit: () => `App.closeModal();App.showCompanyForm(${id})`,
        fields: [
          {k:'name',l:'Nombre'},{k:'domain',l:'Dominio'},{k:'industry',l:'Industria'},
          {k:'company_size',l:'Tamaño'},{k:'annual_revenue',l:'Revenue',m:1},
          {k:'phone',l:'Teléfono'},{k:'location',l:'Ubicación'},{k:'description',l:'Descripción'},
          {k:'contact_count',l:'Contactos'}
        ]
      },
      product: {
        get: async () => { const ps = await API.getProducts(); return ps.find(p=>p.id===id); },
        title: p => `<a href="#" onclick="App.navigate('products');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Productos</a> / ${p.name}`,
        edit: () => `App.closeModal();App.showProductForm(${id})`,
        fields: [
          {k:'name',l:'Nombre'},{k:'sku',l:'SKU'},{k:'category',l:'Categoría'},
          {k:'price',l:'Precio',m:1},{k:'cost',l:'Costo',m:1},
          {k:'description',l:'Descripción',custom:'text'}
        ]
      },
      campaign: {
        get: async () => { const cs = await API.getCampaigns(); return cs.find(c=>c.id===id); },
        title: c => `<a href="#" onclick="App.navigate('campaigns');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Campañas</a> / ${c.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'type',l:'Tipo'},{k:'status',l:'Estado',b:1},
          {k:'budget',l:'Presupuesto',m:1},{k:'subject',l:'Asunto'},
          {k:'content',l:'Contenido',custom:'text'},{k:'audience',l:'Audiencia'},
          {k:'sent',l:'Enviados'},{k:'opens',l:'Aperturas'},{k:'clicks',l:'Clicks'}
        ]
      },
      form: {
        get: async () => { const fs = await API.getForms(); return fs.find(f=>f.id===id); },
        title: f => `<a href="#" onclick="App.navigate('forms');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Formularios</a> / ${f.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'type',l:'Tipo'},{k:'status',l:'Estado',b:1},
          {k:'submission_count',l:'Envíos'},
          {k:'fields',l:'Campos',custom:'fields'}
        ]
      },
      'email-template': {
        get: async () => { const ts = await API.getEmailTemplates(); return ts.find(t=>t.id===id); },
        title: t => `<a href="#" onclick="App.navigate('email-templates');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Templates</a> / ${t.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'category',l:'Categoría'},{k:'subject',l:'Asunto'},
          {k:'body',l:'Cuerpo',custom:'text'}
        ]
      },
      sequence: {
        get: async () => { const ss = await API.getSequences(); return ss.find(s=>s.id===id); },
        title: s => `<a href="#" onclick="App.navigate('sequences');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Secuencias</a> / ${s.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'status',l:'Estado',b:1},
          {k:'enrolled',l:'Inscritos'},
          {k:'steps',l:'Pasos',custom:'steps'}
        ]
      },
      meeting: {
        get: async () => { const ms = await API.getMeetings(); return ms.find(m=>m.id===id); },
        title: m => `<a href="#" onclick="App.navigate('meetings');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Reuniones</a> / ${m.title}`,
        fields: [
          {k:'title',l:'Título'},{k:'date',l:'Fecha'},{k:'time',l:'Hora'},
          {k:'duration',l:'Duración (min)'},{k:'contact_name',l:'Contacto'},
          {k:'location',l:'Ubicación'},{k:'description',l:'Descripción',custom:'text'},
          {k:'status',l:'Estado',b:1}
        ]
      },
      quote: {
        get: async () => { const qs = await API.getQuotes(); return qs.find(q=>q.id===id); },
        title: q => `<a href="#" onclick="App.navigate('quotes');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Cotizaciones</a> / ${q.title}`,
        fields: [
          {k:'title',l:'Título'},{k:'deal_title',l:'Deal'},{k:'contact_name',l:'Contacto'},
          {k:'total',l:'Total',m:1},{k:'tax',l:'Impuesto',m:1},{k:'discount',l:'Descuento',m:1},
          {k:'valid_until',l:'Válida hasta'},{k:'notes',l:'Notas'},
          {k:'status',l:'Estado',b:1},
          {k:'items',l:'Items',custom:'items'}
        ]
      },
      task: {
        get: async () => { const ts = await API.getTasks(); return ts.find(t=>t.id===id); },
        title: t => `<a href="#" onclick="App.navigate('tasks');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Tareas</a> / ${t.title}`,
        edit: () => `App.closeModal();App.showTaskForm(${id})`,
        fields: [
          {k:'title',l:'Título'},{k:'description',l:'Descripción',custom:'text'},
          {k:'due_date',l:'Fecha Límite'},{k:'priority',l:'Prioridad',b:1},
          {k:'status',l:'Estado',b:1},
          {k:'contact_name',l:'Contacto',get:(it)=>it.contact_name||(it.first_name?it.first_name+' '+it.last_name:null)},
          {k:'deal_title',l:'Deal'}
        ]
      },
      playbook: {
        get: async () => { const ps = await API.getPlaybooks(); return ps.find(p=>p.id===id); },
        title: p => `<a href="#" onclick="App.navigate('playbooks');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Playbooks</a> / ${p.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'category',l:'Categoría'},
          {k:'content',l:'Contenido',custom:'text'}
        ]
      },
      ticket: {
        get: async () => { const ts = await API.getTickets(); return ts.find(t=>t.id===id); },
        title: t => `<a href="#" onclick="App.navigate('tickets');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Tickets</a> / ${t.subject}`,
        fields: [
          {k:'subject',l:'Asunto'},
          {k:'contact_name',l:'Contacto',get:(it)=>it.contact_name||(it.first_name?it.first_name+' '+it.last_name:null)},
          {k:'priority',l:'Prioridad',b:1},{k:'status',l:'Estado',b:1},
          {k:'category',l:'Categoría'},{k:'sla_due',l:'SLA Fecha Límite'},
          {k:'description',l:'Descripción',custom:'text'}
        ]
      },
      nps: {
        get: async () => { const ns = await API.getNPS(); return ns.find(n=>n.id===id); },
        title: n => `<a href="#" onclick="App.navigate('nps');App.closeModal();return false" style="color:var(--muted);text-decoration:none">NPS</a> / ${n.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'question',l:'Pregunta'},{k:'status',l:'Estado',b:1},
          {k:'nps_score',l:'NPS Score'},{k:'response_count',l:'Respuestas'},
          {k:'avg_score',l:'Promedio'},{k:'promoters',l:'Promotores (9-10)'},
          {k:'passives',l:'Pasivos (7-8)'},{k:'detractors',l:'Detractores (0-6)'}
        ]
      },
      list: {
        get: async () => { const ls = await API.getLists(); return ls.find(l=>l.id===id); },
        title: l => `<a href="#" onclick="App.navigate('lists');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Listas</a> / ${l.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'type',l:'Tipo'},{k:'member_count',l:'Miembros'},
          {k:'filters',l:'Filtros',custom:'filters'}
        ]
      },
      snippet: {
        get: async () => { const ss = await API.getSnippets(); return ss.find(s=>s.id===id); },
        title: s => `<a href="#" onclick="App.navigate('snippets');App.closeModal();return false" style="color:var(--muted);text-decoration:none">Snippets</a> / ${s.name}`,
        fields: [
          {k:'name',l:'Nombre'},{k:'shortcut',l:'Shortcut'},
          {k:'content',l:'Contenido',custom:'text'}
        ]
      }
    };
    const cfg = configs[type];
    if (!cfg) return;
    const item = await cfg.get();
    if (!item) { this.toast('No encontrado','error'); return; }
    const fieldsHtml = cfg.fields.map(f => {
      let val = f.get ? f.get(item) : item[f.k];
      if (f.custom === 'text') {
        val = val ? `<div style="white-space:pre-wrap;background:var(--bg);padding:12px;border-radius:6px;max-height:200px;overflow-y:auto;font-size:13px">${val}</div>` : '-';
      } else if (f.custom === 'fields' && Array.isArray(val)) {
        val = val.map(ff => `${ff.name||'?'} <span style="color:var(--muted)">(${ff.type||'text'})</span>`).join(', ') || '-';
      } else if (f.custom === 'items' && Array.isArray(val)) {
        val = val.map(it => `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--border)"><span>${it.name||'?'}</span><span>${this.money(it.price)} x ${it.quantity||1}</span></div>`).join('') || '-';
      } else if (f.custom === 'steps' && Array.isArray(val)) {
        val = val.map((step,i) => `<div style="padding:6px 0;border-bottom:1px solid var(--border)"><strong>Paso ${i+1}</strong> <span style="color:var(--muted)">(${step.delay_days||0} días)</span><div style="font-size:13px;margin-top:2px">${step.subject||'(sin asunto)'}</div></div>`).join('') || '-';
      } else if (f.custom === 'filters' && Array.isArray(val)) {
        val = val.map(flt => `<span class="badge badge-outline" style="margin:2px">${flt.field} ${flt.operator} ${flt.value}</span>`).join(' ') || '-';
      } else if (f.m) {
        val = this.money(val);
      } else if (f.b) {
        let label = val;
        if (f.k === 'status') label = this.statusLabel(val);
        else if (f.k === 'stage') label = this.stageLabel(val);
        else if (f.k === 'priority') label = this.priorityLabel(val);
        val = `<span class="badge badge-${val}">${label||val}</span>`;
      } else {
        val = val ?? '-';
      }
      return `<div class="detail-field"><label>${f.l}</label><span>${val}</span></div>`;
    }).join('');
    const editBtn = cfg.edit ? `<button class="btn btn-primary" onclick="${cfg.edit()}">Editar</button>` : '';
    this.modal(`<div class="modal-header"><h2>${cfg.title(item)}</h2><button class="modal-close" onclick="App.closeModal()">&times;</button></div><div class="modal-body"><div class="detail-info">${fieldsHtml}</div></div><div class="modal-footer"><button class="btn btn-outline" onclick="App.closeModal()">Cerrar</button>${editBtn}</div>`);
  }
};

$('modal-overlay').addEventListener('click', e => { if(e.target.id==='modal-overlay') App.closeModal(); });
App.init();