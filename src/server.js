const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'crm_secret_key_2024';
const DATA_DIR = path.join(__dirname, '../data');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function readDB(name) {
  const file = path.join(DATA_DIR, `${name}.json`);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
function writeDB(name, data) {
  fs.writeFileSync(path.join(DATA_DIR, `${name}.json`), JSON.stringify(data, null, 2));
}
function nextId(items) { return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1; }
function now() { return new Date().toISOString(); }

app.use(cors());
app.use(express.json());
app.use((req, res, next) => { res.set('Cache-Control', 'no-store, no-cache, must-revalidate'); next(); });
app.use(express.static(path.join(__dirname, '../public')));

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, JWT_SECRET, (err, user) => { if (err) return res.sendStatus(403); req.user = user; next(); });
}

function addActivity(userId, type, desc, contactId, dealId, companyId) {
  const a = readDB('activities');
  a.push({ id: nextId(a), user_id: userId, contact_id: contactId||null, deal_id: dealId||null, company_id: companyId||null, type, description: desc, created_at: now() });
  writeDB('activities', a);
}

// ═══════════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════════
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, company } = req.body;
  const users = readDB('users');
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email ya registrado' });
  const isFirst = users.length === 0;
  const user = { id: nextId(users), name, email, password: bcrypt.hashSync(password, 10), company: company||'', role: isFirst ? 'admin' : 'user', status: 'active', created_at: now() };
  users.push(user); writeDB('users', users);
  const token = jwt.sign({ id: user.id, email }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name, email, company, role: user.role, photo: user.photo || null } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = readDB('users').find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.status(400).json({ error: 'Credenciales inválidas' });
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, company: user.company, role: user.role, photo: user.photo || null } });
});

// ═══════════════════════════════════════════════
// CONTACTS
// ═══════════════════════════════════════════════
app.get('/api/contacts', auth, (req, res) => {
  let contacts = readDB('contacts').filter(c => c.user_id === req.user.id);
  if (req.query.search) {
    const s = req.query.search.toLowerCase();
    contacts = contacts.filter(c => `${c.first_name} ${c.last_name} ${c.email} ${c.company}`.toLowerCase().includes(s));
  }
  if (req.query.status) contacts = contacts.filter(c => c.status === req.query.status);
  res.json(contacts.sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});

app.get('/api/contacts/:id', auth, (req, res) => {
  const c = readDB('contacts').find(x => x.id === parseInt(req.params.id) && x.user_id === req.user.id);
  if (!c) return res.status(404).json({ error: 'No encontrado' });
  const activities = readDB('activities').filter(a => a.contact_id === c.id).sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
  const deals = readDB('deals').filter(d => d.contact_id === c.id);
  const tasks = readDB('tasks').filter(t => t.contact_id === c.id);
  const emails = readDB('emails').filter(e => e.contact_id === c.id);
  const calls = readDB('calls').filter(cl => cl.contact_id === c.id);
  const meetings = readDB('meetings').filter(m => m.contact_id === c.id);
  res.json({ ...c, activities, deals, tasks, emails, calls, meetings });
});

app.post('/api/contacts', auth, (req, res) => {
  const contacts = readDB('contacts');
  const c = { id: nextId(contacts), user_id: req.user.id, ...req.body, lead_score: 0, lifecycle_stage: req.body.lifecycle_stage || 'subscriber', created_at: now(), updated_at: now() };
  contacts.push(c); writeDB('contacts', contacts);
  addActivity(req.user.id, 'contact_created', `Contacto ${c.first_name} ${c.last_name} creado`, c.id);
  res.json(c);
});

app.put('/api/contacts/:id', auth, (req, res) => {
  const contacts = readDB('contacts');
  const idx = contacts.findIndex(x => x.id === parseInt(req.params.id) && x.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  contacts[idx] = { ...contacts[idx], ...req.body, updated_at: now() };
  writeDB('contacts', contacts);
  res.json(contacts[idx]);
});

app.delete('/api/contacts/:id', auth, (req, res) => {
  let contacts = readDB('contacts');
  contacts = contacts.filter(c => !(c.id === parseInt(req.params.id) && c.user_id === req.user.id));
  writeDB('contacts', contacts);
  res.json({ success: true });
});

app.post('/api/contacts/:id/email', auth, (req, res) => {
  const emails = readDB('emails');
  const e = { id: nextId(emails), user_id: req.user.id, contact_id: parseInt(req.params.id), subject: req.body.subject, body: req.body.body, template_id: req.body.template_id||null, sent_at: now(), opened: false, clicked: false };
  emails.push(e); writeDB('emails', emails);
  addActivity(req.user.id, 'email_sent', `Email enviado: ${e.subject}`, parseInt(req.params.id));
  res.json(e);
});

app.post('/api/contacts/:id/call', auth, (req, res) => {
  const calls = readDB('calls');
  const c = { id: nextId(calls), user_id: req.user.id, contact_id: parseInt(req.params.id), duration: req.body.duration||0, notes: req.body.notes||'', outcome: req.body.outcome||'completed', called_at: now() };
  calls.push(c); writeDB('calls', calls);
  addActivity(req.user.id, 'call_logged', `Llamada registrada: ${c.duration}min - ${c.outcome}`, parseInt(req.params.id));
  res.json(c);
});

// ═══════════════════════════════════════════════
// COMPANIES
// ═══════════════════════════════════════════════
app.get('/api/companies', auth, (req, res) => {
  let companies = readDB('companies').filter(c => c.user_id === req.user.id);
  const contacts = readDB('contacts').filter(c => c.user_id === req.user.id);
  companies = companies.map(comp => ({ ...comp, contact_count: contacts.filter(c => c.company === comp.name).length }));
  res.json(companies.sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});

app.post('/api/companies', auth, (req, res) => {
  const companies = readDB('companies');
  const c = { id: nextId(companies), user_id: req.user.id, ...req.body, company_score: 0, created_at: now(), updated_at: now() };
  companies.push(c); writeDB('companies', companies);
  res.json(c);
});

app.put('/api/companies/:id', auth, (req, res) => {
  const companies = readDB('companies');
  const idx = companies.findIndex(x => x.id === parseInt(req.params.id) && x.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  companies[idx] = { ...companies[idx], ...req.body, updated_at: now() };
  writeDB('companies', companies);
  res.json(companies[idx]);
});

app.delete('/api/companies/:id', auth, (req, res) => {
  let companies = readDB('companies');
  companies = companies.filter(c => !(c.id === parseInt(req.params.id) && c.user_id === req.user.id));
  writeDB('companies', companies);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// DEALS
// ═══════════════════════════════════════════════
app.get('/api/deals', auth, (req, res) => {
  const deals = readDB('deals').filter(d => d.user_id === req.user.id);
  const contacts = readDB('contacts');
  const enriched = deals.map(d => {
    const c = contacts.find(ct => ct.id === d.contact_id);
    return { ...d, first_name: c?.first_name||'', last_name: c?.last_name||'' };
  });
  res.json(enriched.sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});

app.get('/api/deals/:id', auth, (req, res) => {
  const d = readDB('deals').find(x => x.id === parseInt(req.params.id) && x.user_id === req.user.id);
  if (!d) return res.status(404).json({ error: 'No encontrado' });
  const c = readDB('contacts').find(ct => ct.id === d.contact_id);
  const activities = readDB('activities').filter(a => a.deal_id === d.id);
  const quotes = readDB('quotes').filter(q => q.deal_id === d.id);
  res.json({ ...d, contact_name: c ? `${c.first_name} ${c.last_name}` : '', activities, quotes });
});

app.post('/api/deals', auth, (req, res) => {
  const deals = readDB('deals');
  const d = { id: nextId(deals), user_id: req.user.id, contact_id: req.body.contact_id?parseInt(req.body.contact_id):null, title: req.body.title, amount: parseFloat(req.body.amount)||0, stage: req.body.stage||'prospecting', probability: parseInt(req.body.probability)||20, pipeline: req.body.pipeline||'default', expected_close_date: req.body.expected_close_date||null, notes: req.body.notes||'', products: req.body.products||[], created_at: now(), updated_at: now() };
  deals.push(d); writeDB('deals', deals);
  addActivity(req.user.id, 'deal_created', `Deal "${d.title}" creado por ${d.amount}`, null, d.id);
  res.json(d);
});

app.put('/api/deals/:id', auth, (req, res) => {
  const deals = readDB('deals');
  const idx = deals.findIndex(x => x.id === parseInt(req.params.id) && x.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  const old = deals[idx];
  deals[idx] = { ...old, ...req.body, updated_at: now() };
  if (req.body.stage && req.body.stage !== old.stage) {
    addActivity(req.user.id, 'deal_stage_changed', `Deal "${old.title}" movido a ${req.body.stage}`, old.contact_id, old.id);
  }
  writeDB('deals', deals);
  res.json(deals[idx]);
});

app.delete('/api/deals/:id', auth, (req, res) => {
  let deals = readDB('deals');
  deals = deals.filter(d => !(d.id === parseInt(req.params.id) && d.user_id === req.user.id));
  writeDB('deals', deals);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// TASKS
// ═══════════════════════════════════════════════
app.get('/api/tasks', auth, (req, res) => {
  let tasks = readDB('tasks').filter(t => t.user_id === req.user.id);
  if (req.query.status) tasks = tasks.filter(t => t.status === req.query.status);
  const contacts = readDB('contacts');
  const deals = readDB('deals');
  res.json(tasks.map(t => ({ ...t, first_name: contacts.find(c=>c.id===t.contact_id)?.first_name||'', last_name: contacts.find(c=>c.id===t.contact_id)?.last_name||'', deal_title: deals.find(d=>d.id===t.deal_id)?.title||'' })).sort((a,b) => (a.due_date||'9999') < (b.due_date||'9999') ? -1 : 1));
});

app.post('/api/tasks', auth, (req, res) => {
  const tasks = readDB('tasks');
  const t = { id: nextId(tasks), user_id: req.user.id, contact_id: req.body.contact_id?parseInt(req.body.contact_id):null, deal_id: req.body.deal_id?parseInt(req.body.deal_id):null, title: req.body.title, description: req.body.description||'', due_date: req.body.due_date||null, priority: req.body.priority||'medium', status: 'pending', created_at: now() };
  tasks.push(t); writeDB('tasks', tasks);
  res.json(t);
});

app.put('/api/tasks/:id', auth, (req, res) => {
  const tasks = readDB('tasks');
  const idx = tasks.findIndex(t => t.id === parseInt(req.params.id) && t.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  tasks[idx] = { ...tasks[idx], ...req.body };
  writeDB('tasks', tasks);
  res.json(tasks[idx]);
});

app.delete('/api/tasks/:id', auth, (req, res) => {
  let tasks = readDB('tasks');
  tasks = tasks.filter(t => !(t.id === parseInt(req.params.id) && t.user_id === req.user.id));
  writeDB('tasks', tasks);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// PRODUCTS
// ═══════════════════════════════════════════════
app.get('/api/products', auth, (req, res) => {
  res.json(readDB('products').filter(p => p.user_id === req.user.id).sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});
app.post('/api/products', auth, (req, res) => {
  const products = readDB('products');
  const p = { id: nextId(products), user_id: req.user.id, name: req.body.name, sku: req.body.sku||'', price: parseFloat(req.body.price)||0, cost: parseFloat(req.body.cost)||0, description: req.body.description||'', category: req.body.category||'', status: req.body.status||'active', created_at: now() };
  products.push(p); writeDB('products', products);
  res.json(p);
});
app.put('/api/products/:id', auth, (req, res) => {
  const products = readDB('products');
  const idx = products.findIndex(p => p.id === parseInt(req.params.id) && p.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  products[idx] = { ...products[idx], ...req.body };
  writeDB('products', products);
  res.json(products[idx]);
});
app.delete('/api/products/:id', auth, (req, res) => {
  let products = readDB('products');
  products = products.filter(p => !(p.id === parseInt(req.params.id) && p.user_id === req.user.id));
  writeDB('products', products);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// EMAIL TEMPLATES
// ═══════════════════════════════════════════════
app.get('/api/email-templates', auth, (req, res) => {
  res.json(readDB('email_templates').filter(t => t.user_id === req.user.id));
});
app.post('/api/email-templates', auth, (req, res) => {
  const templates = readDB('email_templates');
  const t = { id: nextId(templates), user_id: req.user.id, name: req.body.name, subject: req.body.subject, body: req.body.body, category: req.body.category||'general', created_at: now() };
  templates.push(t); writeDB('email_templates', templates);
  res.json(t);
});
app.put('/api/email-templates/:id', auth, (req, res) => {
  const templates = readDB('email_templates');
  const idx = templates.findIndex(t => t.id === parseInt(req.params.id) && t.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  templates[idx] = { ...templates[idx], ...req.body };
  writeDB('email_templates', templates);
  res.json(templates[idx]);
});
app.delete('/api/email-templates/:id', auth, (req, res) => {
  let templates = readDB('email_templates');
  templates = templates.filter(t => !(t.id === parseInt(req.params.id) && t.user_id === req.user.id));
  writeDB('email_templates', templates);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// SEQUENCES (Email Automation)
// ═══════════════════════════════════════════════
app.get('/api/sequences', auth, (req, res) => {
  res.json(readDB('sequences').filter(s => s.user_id === req.user.id));
});
app.post('/api/sequences', auth, (req, res) => {
  const seqs = readDB('sequences');
  const s = { id: nextId(seqs), user_id: req.user.id, name: req.body.name, steps: req.body.steps||[], status: req.body.status||'draft', enrolled: 0, completed: 0, replies: 0, created_at: now() };
  seqs.push(s); writeDB('sequences', seqs);
  res.json(s);
});
app.put('/api/sequences/:id', auth, (req, res) => {
  const seqs = readDB('sequences');
  const idx = seqs.findIndex(s => s.id === parseInt(req.params.id) && s.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  seqs[idx] = { ...seqs[idx], ...req.body };
  writeDB('sequences', seqs);
  res.json(seqs[idx]);
});
app.delete('/api/sequences/:id', auth, (req, res) => {
  let seqs = readDB('sequences');
  seqs = seqs.filter(s => !(s.id === parseInt(req.params.id) && s.user_id === req.user.id));
  writeDB('sequences', seqs);
  res.json({ success: true });
});
app.post('/api/sequences/:id/enroll', auth, (req, res) => {
  const seqs = readDB('sequences');
  const idx = seqs.findIndex(s => s.id === parseInt(req.params.id) && s.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  seqs[idx].enrolled = (seqs[idx].enrolled||0) + (req.body.contact_ids?.length || 1);
  writeDB('sequences', seqs);
  addActivity(req.user.id, 'sequence_enrolled', `${req.body.contact_ids?.length||1} contactos inscritos en "${seqs[idx].name}"`);
  res.json(seqs[idx]);
});

// ═══════════════════════════════════════════════
// QUOTES
// ═══════════════════════════════════════════════
app.get('/api/quotes', auth, (req, res) => {
  const quotes = readDB('quotes').filter(q => q.user_id === req.user.id);
  const deals = readDB('deals');
  res.json(quotes.map(q => ({ ...q, deal_title: deals.find(d=>d.id===q.deal_id)?.title||'' })).sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});
app.post('/api/quotes', auth, (req, res) => {
  const quotes = readDB('quotes');
  const q = { id: nextId(quotes), user_id: req.user.id, deal_id: req.body.deal_id?parseInt(req.body.deal_id):null, contact_id: req.body.contact_id?parseInt(req.body.contact_id):null, title: req.body.title, items: req.body.items||[], subtotal: 0, tax: parseFloat(req.body.tax)||0, discount: parseFloat(req.body.discount)||0, total: 0, status: 'draft', valid_until: req.body.valid_until||null, notes: req.body.notes||'', created_at: now() };
  q.subtotal = q.items.reduce((s,i) => s + (i.price*i.quantity), 0);
  q.total = q.subtotal + q.tax - q.discount;
  quotes.push(q); writeDB('quotes', quotes);
  res.json(q);
});
app.put('/api/quotes/:id', auth, (req, res) => {
  const quotes = readDB('quotes');
  const idx = quotes.findIndex(q => q.id === parseInt(req.params.id) && q.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  quotes[idx] = { ...quotes[idx], ...req.body };
  if (quotes[idx].items) {
    quotes[idx].subtotal = quotes[idx].items.reduce((s,i) => s + (i.price*i.quantity), 0);
    quotes[idx].total = quotes[idx].subtotal + (quotes[idx].tax||0) - (quotes[idx].discount||0);
  }
  writeDB('quotes', quotes);
  res.json(quotes[idx]);
});
app.delete('/api/quotes/:id', auth, (req, res) => {
  let quotes = readDB('quotes');
  quotes = quotes.filter(q => !(q.id === parseInt(req.params.id) && q.user_id === req.user.id));
  writeDB('quotes', quotes);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// TICKETS (Support/Help Desk)
// ═══════════════════════════════════════════════
app.get('/api/tickets', auth, (req, res) => {
  let tickets = readDB('tickets').filter(t => t.user_id === req.user.id);
  if (req.query.status) tickets = tickets.filter(t => t.status === req.query.status);
  const contacts = readDB('contacts');
  res.json(tickets.map(t => ({ ...t, contact_name: contacts.find(c=>c.id===t.contact_id)?.first_name ? `${contacts.find(c=>c.id===t.contact_id)?.first_name} ${contacts.find(c=>c.id===t.contact_id)?.last_name}` : '' })).sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});
app.post('/api/tickets', auth, (req, res) => {
  const tickets = readDB('tickets');
  const t = { id: nextId(tickets), user_id: req.user.id, contact_id: req.body.contact_id?parseInt(req.body.contact_id):null, subject: req.body.subject, description: req.body.description||'', priority: req.body.priority||'medium', status: 'open', category: req.body.category||'general', sla_due: req.body.sla_due||null, created_at: now(), updated_at: now() };
  tickets.push(t); writeDB('tickets', tickets);
  addActivity(req.user.id, 'ticket_created', `Ticket creado: ${t.subject}`);
  res.json(t);
});
app.put('/api/tickets/:id', auth, (req, res) => {
  const tickets = readDB('tickets');
  const idx = tickets.findIndex(t => t.id === parseInt(req.params.id) && t.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  tickets[idx] = { ...tickets[idx], ...req.body, updated_at: now() };
  writeDB('tickets', tickets);
  res.json(tickets[idx]);
});
app.delete('/api/tickets/:id', auth, (req, res) => {
  let tickets = readDB('tickets');
  tickets = tickets.filter(t => !(t.id === parseInt(req.params.id) && t.user_id === req.user.id));
  writeDB('tickets', tickets);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// FORMS
// ═══════════════════════════════════════════════
app.get('/api/forms', auth, (req, res) => {
  const forms = readDB('forms').filter(f => f.user_id === req.user.id);
  const submissions = readDB('form_submissions');
  res.json(forms.map(f => ({ ...f, submission_count: submissions.filter(s => s.form_id === f.id).length })));
});
app.post('/api/forms', auth, (req, res) => {
  const forms = readDB('forms');
  const f = { id: nextId(forms), user_id: req.user.id, name: req.body.name, fields: req.body.fields||[], type: req.body.type||'embedded', status: 'active', created_at: now() };
  forms.push(f); writeDB('forms', forms);
  res.json(f);
});
app.put('/api/forms/:id', auth, (req, res) => {
  const forms = readDB('forms');
  const idx = forms.findIndex(f => f.id === parseInt(req.params.id) && f.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  forms[idx] = { ...forms[idx], ...req.body };
  writeDB('forms', forms);
  res.json(forms[idx]);
});
app.delete('/api/forms/:id', auth, (req, res) => {
  let forms = readDB('forms');
  forms = forms.filter(f => !(f.id === parseInt(req.params.id) && f.user_id === req.user.id));
  writeDB('forms', forms);
  res.json({ success: true });
});
app.post('/api/forms/:id/submit', (req, res) => {
  const subs = readDB('form_submissions');
  const s = { id: nextId(subs), form_id: parseInt(req.params.id), data: req.body, submitted_at: now() };
  subs.push(s); writeDB('form_submissions', subs);
  const form = readDB('forms').find(f => f.id === parseInt(req.params.id));
  if (form) {
    const contacts = readDB('contacts');
    const email = req.body.email || req.body.Email;
    if (email && !contacts.find(c => c.email === email)) {
      const nc = { id: nextId(contacts), user_id: form.user_id, first_name: req.body.first_name||req.body.name||email.split('@')[0], last_name: req.body.last_name||'', email, phone: req.body.phone||'', company: req.body.company||'', job_title: req.body.job_title||'', status: 'lead', source: 'form', lifecycle_stage: 'lead', lead_score: 0, notes: `Registrado vía formulario "${form.name}"`, created_at: now(), updated_at: now() };
      contacts.push(nc); writeDB('contacts', contacts);
    }
  }
  res.json(s);
});

// ═══════════════════════════════════════════════
// CAMPAIGNS
// ═══════════════════════════════════════════════
app.get('/api/campaigns', auth, (req, res) => {
  res.json(readDB('campaigns').filter(c => c.user_id === req.user.id).sort((a,b) => new Date(b.created_at) - new Date(a.created_at)));
});
app.post('/api/campaigns', auth, (req, res) => {
  const campaigns = readDB('campaigns');
  const c = { id: nextId(campaigns), user_id: req.user.id, name: req.body.name, type: req.body.type||'email', status: 'draft', subject: req.body.subject||'', content: req.body.content||'', audience: req.body.audience||'', sent: 0, opens: 0, clicks: 0, conversions: 0, budget: parseFloat(req.body.budget)||0, start_date: req.body.start_date||null, end_date: req.body.end_date||null, created_at: now() };
  campaigns.push(c); writeDB('campaigns', campaigns);
  res.json(c);
});
app.put('/api/campaigns/:id', auth, (req, res) => {
  const campaigns = readDB('campaigns');
  const idx = campaigns.findIndex(c => c.id === parseInt(req.params.id) && c.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  campaigns[idx] = { ...campaigns[idx], ...req.body };
  writeDB('campaigns', campaigns);
  res.json(campaigns[idx]);
});
app.delete('/api/campaigns/:id', auth, (req, res) => {
  let campaigns = readDB('campaigns');
  campaigns = campaigns.filter(c => !(c.id === parseInt(req.params.id) && c.user_id === req.user.id));
  writeDB('campaigns', campaigns);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// MEETINGS
// ═══════════════════════════════════════════════
app.get('/api/meetings', auth, (req, res) => {
  let meetings = readDB('meetings').filter(m => m.user_id === req.user.id);
  if (req.query.date) meetings = meetings.filter(m => m.date === req.query.date);
  const contacts = readDB('contacts');
  res.json(meetings.map(m => ({ ...m, contact_name: contacts.find(c=>c.id===m.contact_id)?.first_name ? `${contacts.find(c=>c.id===m.contact_id)?.first_name} ${contacts.find(c=>c.id===m.contact_id)?.last_name}` : '' })).sort((a,b) => new Date(b.date) - new Date(a.date)));
});
app.post('/api/meetings', auth, (req, res) => {
  const meetings = readDB('meetings');
  const m = { id: nextId(meetings), user_id: req.user.id, contact_id: req.body.contact_id?parseInt(req.body.contact_id):null, deal_id: req.body.deal_id?parseInt(req.body.deal_id):null, title: req.body.title, description: req.body.description||'', date: req.body.date, time: req.body.time||'', duration: parseInt(req.body.duration)||30, location: req.body.location||'', status: req.body.status||'scheduled', created_at: now() };
  meetings.push(m); writeDB('meetings', meetings);
  addActivity(req.user.id, 'meeting_created', `Reunión "${m.title}" programada para ${m.date}`);
  res.json(m);
});
app.put('/api/meetings/:id', auth, (req, res) => {
  const meetings = readDB('meetings');
  const idx = meetings.findIndex(m => m.id === parseInt(req.params.id) && m.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  meetings[idx] = { ...meetings[idx], ...req.body };
  writeDB('meetings', meetings);
  res.json(meetings[idx]);
});
app.delete('/api/meetings/:id', auth, (req, res) => {
  let meetings = readDB('meetings');
  meetings = meetings.filter(m => !(m.id === parseInt(req.params.id) && m.user_id === req.user.id));
  writeDB('meetings', meetings);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// PLAYBOOKS
// ═══════════════════════════════════════════════
app.get('/api/playbooks', auth, (req, res) => {
  res.json(readDB('playbooks').filter(p => p.user_id === req.user.id));
});
app.post('/api/playbooks', auth, (req, res) => {
  const playbooks = readDB('playbooks');
  const p = { id: nextId(playbooks), user_id: req.user.id, name: req.body.name, content: req.body.content||'', category: req.body.category||'sales', created_at: now() };
  playbooks.push(p); writeDB('playbooks', playbooks);
  res.json(p);
});
app.put('/api/playbooks/:id', auth, (req, res) => {
  const playbooks = readDB('playbooks');
  const idx = playbooks.findIndex(p => p.id === parseInt(req.params.id) && p.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  playbooks[idx] = { ...playbooks[idx], ...req.body };
  writeDB('playbooks', playbooks);
  res.json(playbooks[idx]);
});
app.delete('/api/playbooks/:id', auth, (req, res) => {
  let playbooks = readDB('playbooks');
  playbooks = playbooks.filter(p => !(p.id === parseInt(req.params.id) && p.user_id === req.user.id));
  writeDB('playbooks', playbooks);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// SNIPPETS
// ═══════════════════════════════════════════════
app.get('/api/snippets', auth, (req, res) => {
  res.json(readDB('snippets').filter(s => s.user_id === req.user.id));
});
app.post('/api/snippets', auth, (req, res) => {
  const snippets = readDB('snippets');
  const s = { id: nextId(snippets), user_id: req.user.id, name: req.body.name, shortcut: req.body.shortcut||'', content: req.body.content||'', category: req.body.category||'general', created_at: now() };
  snippets.push(s); writeDB('snippets', snippets);
  res.json(s);
});
app.put('/api/snippets/:id', auth, (req, res) => {
  const snippets = readDB('snippets');
  const idx = snippets.findIndex(s => s.id === parseInt(req.params.id) && s.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  snippets[idx] = { ...snippets[idx], ...req.body };
  writeDB('snippets', snippets);
  res.json(snippets[idx]);
});
app.delete('/api/snippets/:id', auth, (req, res) => {
  let snippets = readDB('snippets');
  snippets = snippets.filter(s => !(s.id === parseInt(req.params.id) && s.user_id === req.user.id));
  writeDB('snippets', snippets);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// NPS SURVEYS
// ═══════════════════════════════════════════════
app.get('/api/nps', auth, (req, res) => {
  const surveys = readDB('nps_surveys').filter(s => s.user_id === req.user.id);
  const responses = readDB('nps_responses');
  res.json(surveys.map(s => {
    const rs = responses.filter(r => r.survey_id === s.id);
    const scores = rs.map(r => r.score);
    const avg = scores.length ? (scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(1) : 0;
    const promoters = scores.filter(s => s >= 9).length;
    const passives = scores.filter(s => s >= 7 && s <= 8).length;
    const detractors = scores.filter(s => s <= 6).length;
    const nps = scores.length ? Math.round(((promoters - detractors) / scores.length) * 100) : 0;
    return { ...s, response_count: rs.length, avg_score: avg, nps_score: nps, promoters, passives, detractors };
  }));
});
app.post('/api/nps', auth, (req, res) => {
  const surveys = readDB('nps_surveys');
  const s = { id: nextId(surveys), user_id: req.user.id, name: req.body.name, question: req.body.question||'¿Qué tan probable es que nos recomiende?', status: 'active', created_at: now() };
  surveys.push(s); writeDB('nps_surveys', surveys);
  res.json(s);
});
app.post('/api/nps/:id/respond', (req, res) => {
  const responses = readDB('nps_responses');
  const r = { id: nextId(responses), survey_id: parseInt(req.params.id), contact_id: req.body.contact_id||null, score: parseInt(req.body.score), comment: req.body.comment||'', created_at: now() };
  responses.push(r); writeDB('nps_responses', responses);
  res.json(r);
});

// ═══════════════════════════════════════════════
// LISTS (Segmentation)
// ═══════════════════════════════════════════════
app.get('/api/lists', auth, (req, res) => {
  const lists = readDB('lists').filter(l => l.user_id === req.user.id);
  const contacts = readDB('contacts').filter(c => c.user_id === req.user.id);
  res.json(lists.map(l => {
    let filtered = contacts;
    if (l.filters) {
      l.filters.forEach(f => {
        if (f.field && f.operator && f.value !== undefined) {
          filtered = filtered.filter(c => {
            const val = String(c[f.field]||'').toLowerCase();
            const cmp = String(f.value).toLowerCase();
            switch(f.operator) {
              case 'equals': return val === cmp;
              case 'not_equals': return val !== cmp;
              case 'contains': return val.includes(cmp);
              case 'not_contains': return !val.includes(cmp);
              case 'greater_than': return parseFloat(val) > parseFloat(cmp);
              case 'less_than': return parseFloat(val) < parseFloat(cmp);
              default: return true;
            }
          });
        }
      });
    }
    return { ...l, member_count: filtered.length };
  }));
});
app.post('/api/lists', auth, (req, res) => {
  const lists = readDB('lists');
  const l = { id: nextId(lists), user_id: req.user.id, name: req.body.name, type: req.body.type||'active', filters: req.body.filters||[], created_at: now() };
  lists.push(l); writeDB('lists', lists);
  res.json(l);
});
app.put('/api/lists/:id', auth, (req, res) => {
  const lists = readDB('lists');
  const idx = lists.findIndex(l => l.id === parseInt(req.params.id) && l.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  lists[idx] = { ...lists[idx], ...req.body };
  writeDB('lists', lists);
  res.json(lists[idx]);
});
app.delete('/api/lists/:id', auth, (req, res) => {
  let lists = readDB('lists');
  lists = lists.filter(l => !(l.id === parseInt(req.params.id) && l.user_id === req.user.id));
  writeDB('lists', lists);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// LEAD SCORING
// ═══════════════════════════════════════════════
app.get('/api/lead-scoring', auth, (req, res) => {
  const rules = readDB('lead_scoring_rules').filter(r => r.user_id === req.user.id);
  const contacts = readDB('contacts').filter(c => c.user_id === req.user.id);
  contacts.forEach(c => {
    let score = 0;
    rules.forEach(r => {
      const val = String(c[r.field]||'').toLowerCase();
      const cmp = String(r.value).toLowerCase();
      let match = false;
      switch(r.operator) {
        case 'equals': match = val === cmp; break;
        case 'contains': match = val.includes(cmp); break;
        case 'not_empty': match = val !== ''; break;
        case 'greater_than': match = parseFloat(c[r.field]||0) > parseFloat(r.value); break;
      }
      if (match) score += r.points;
    });
    c.lead_score = Math.max(0, score);
  });
  writeDB('contacts', contacts);
  res.json({ rules, total_contacts: contacts.length, avg_score: contacts.length ? (contacts.reduce((s,c)=>s+c.lead_score,0)/contacts.length).toFixed(1) : 0 });
});
app.post('/api/lead-scoring/rules', auth, (req, res) => {
  const rules = readDB('lead_scoring_rules');
  const r = { id: nextId(rules), user_id: req.user.id, field: req.body.field, operator: req.body.operator, value: req.body.value, points: parseInt(req.body.points)||10, created_at: now() };
  rules.push(r); writeDB('lead_scoring_rules', rules);
  res.json(r);
});
app.delete('/api/lead-scoring/rules/:id', auth, (req, res) => {
  let rules = readDB('lead_scoring_rules');
  rules = rules.filter(r => !(r.id === parseInt(req.params.id) && r.user_id === req.user.id));
  writeDB('lead_scoring_rules', rules);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// FORECASTING
// ═══════════════════════════════════════════════
app.get('/api/forecasting', auth, (req, res) => {
  const deals = readDB('deals').filter(d => d.user_id === req.user.id && !['closed_lost'].includes(d.stage));
  const allDeals = readDB('deals').filter(d => d.user_id === req.user.id);
  const months = {};
  const forecast = deals.map(d => {
    const month = d.expected_close_date ? d.expected_close_date.substring(0,7) : 'Sin fecha';
    if (!months[month]) months[month] = { month, total: 0, weighted: 0, count: 0 };
    months[month].total += d.amount;
    months[month].weighted += d.amount * (d.probability/100);
    months[month].count++;
    return { ...d, weighted_amount: d.amount * (d.probability/100) };
  });
  const won = allDeals.filter(d => d.stage === 'closed_won').reduce((s,d) => s + d.amount, 0);
  const lost = allDeals.filter(d => d.stage === 'closed_lost').reduce((s,d) => s + d.amount, 0);
  const pipeline = deals.reduce((s,d) => s + d.amount, 0);
  const weighted = deals.reduce((s,d) => s + (d.amount * d.probability/100), 0);
  res.json({ forecast: Object.values(months), pipeline_total: pipeline, weighted_total: weighted, won_total: won, lost_total: lost, win_rate: allDeals.length ? Math.round((allDeals.filter(d=>d.stage==='closed_won').length / allDeals.length)*100) : 0 });
});

// ═══════════════════════════════════════════════
// ACTIVITIES
// ═══════════════════════════════════════════════
app.get('/api/activities', auth, (req, res) => {
  res.json(readDB('activities').filter(a => a.user_id === req.user.id).sort((a,b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 100));
});

// ═══════════════════════════════════════════════
// EMAILS (Sent log)
// ═══════════════════════════════════════════════
app.get('/api/emails', auth, (req, res) => {
  res.json(readDB('emails').filter(e => e.user_id === req.user.id).sort((a,b) => new Date(b.sent_at) - new Date(a.sent_at)));
});

// ═══════════════════════════════════════════════
// CALLS
// ═══════════════════════════════════════════════
app.get('/api/calls', auth, (req, res) => {
  const calls = readDB('calls').filter(c => c.user_id === req.user.id);
  const contacts = readDB('contacts');
  res.json(calls.map(c => ({ ...c, contact_name: contacts.find(ct=>ct.id===c.contact_id)?.first_name ? `${contacts.find(ct=>ct.id===c.contact_id)?.first_name} ${contacts.find(ct=>ct.id===c.contact_id)?.last_name}` : '' })).sort((a,b) => new Date(b.called_at) - new Date(a.called_at)));
});

// ═══════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════
app.get('/api/dashboard', auth, (req, res) => {
  const uid = req.user.id;
  const contacts = readDB('contacts').filter(c => c.user_id === uid);
  const deals = readDB('deals').filter(d => d.user_id === uid);
  const tasks = readDB('tasks').filter(t => t.user_id === uid);
  const tickets = readDB('tickets').filter(t => t.user_id === uid);
  const companies = readDB('companies').filter(c => c.user_id === uid);
  const emails = readDB('emails').filter(e => e.user_id === uid);
  const calls = readDB('calls').filter(c => c.user_id === uid);
  const meetings = readDB('meetings').filter(m => m.user_id === uid);
  const campaigns = readDB('campaigns').filter(c => c.user_id === uid);
  const products = readDB('products').filter(p => p.user_id === uid);
  const quotes = readDB('quotes').filter(q => q.user_id === uid);

  const pipeline = deals.filter(d => !['closed_won','closed_lost'].includes(d.stage));
  const won = deals.filter(d => d.stage === 'closed_won');
  const lost = deals.filter(d => d.stage === 'closed_lost');

  const stages = {};
  deals.forEach(d => {
    if (!stages[d.stage]) stages[d.stage] = { stage: d.stage, count: 0, total: 0 };
    stages[d.stage].count++;
    stages[d.stage].total += d.amount||0;
  });

  const thisMonth = new Date().toISOString().substring(0,7);
  const monthDeals = deals.filter(d => d.created_at?.startsWith(thisMonth));
  const monthContacts = contacts.filter(c => c.created_at?.startsWith(thisMonth));

  res.json({
    stats: {
      totalContacts: contacts.length,
      totalCompanies: companies.length,
      totalDeals: deals.length,
      pipelineValue: pipeline.reduce((s,d)=>s+(d.amount||0),0),
      weightedValue: pipeline.reduce((s,d)=>s+(d.amount||d.probability/100),0),
      wonValue: won.reduce((s,d)=>s+(d.amount||0),0),
      lostValue: lost.reduce((s,d)=>s+(d.amount||0),0),
      pendingTasks: tasks.filter(t=>t.status==='pending').length,
      openTickets: tickets.filter(t=>t.status==='open'||t.status==='in_progress').length,
      totalEmails: emails.length,
      totalCalls: calls.length,
      totalMeetings: meetings.length,
      totalCampaigns: campaigns.length,
      totalProducts: products.length,
      totalQuotes: quotes.length,
      winRate: deals.length ? Math.round((won.length/deals.length)*100) : 0,
      newContactsThisMonth: monthContacts.length,
      newDealsThisMonth: monthDeals.length
    },
    dealsByStage: Object.values(stages),
    recentContacts: contacts.slice(0, 5),
    recentDeals: deals.slice(0, 5),
    recentActivities: readDB('activities').filter(a => a.user_id === uid).sort((a,b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 10),
    upcomingMeetings: meetings.filter(m => m.status === 'scheduled').slice(0, 5),
    overdueTasks: tasks.filter(t => t.status === 'pending' && t.due_date && t.due_date < thisMonth)
  });
});

// ═══════════════════════════════════════════════
// REPORTS
// ═══════════════════════════════════════════════
app.get('/api/reports/pipeline', auth, (req, res) => {
  const deals = readDB('deals').filter(d => d.user_id === req.user.id);
  const stages = {};
  const stageOrder = ['prospecting','qualification','proposal','negotiation','closed_won','closed_lost'];
  stageOrder.forEach(s => stages[s] = { stage: s, count: 0, total: 0, deals: [] });
  deals.forEach(d => {
    if (stages[d.stage]) {
      stages[d.stage].count++;
      stages[d.stage].total += d.amount||0;
      stages[d.stage].deals.push(d);
    }
  });
  res.json(Object.values(stages));
});

app.get('/api/reports/sales-activity', auth, (req, res) => {
  const emails = readDB('emails').filter(e => e.user_id === req.user.id);
  const calls = readDB('calls').filter(c => c.user_id === req.user.id);
  const meetings = readDB('meetings').filter(m => m.user_id === req.user.id);
  const deals = readDB('deals').filter(d => d.user_id === req.user.id);
  const byDay = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const key = d.toISOString().substring(0,10);
    byDay[key] = { date: key, emails: 0, calls: 0, meetings: 0, deals_created: 0 };
  }
  emails.forEach(e => { const d = e.sent_at?.substring(0,10); if (byDay[d]) byDay[d].emails++; });
  calls.forEach(c => { const d = c.called_at?.substring(0,10); if (byDay[d]) byDay[d].calls++; });
  meetings.forEach(m => { const d = m.created_at?.substring(0,10); if (byDay[d]) byDay[d].meetings++; });
  deals.forEach(d => { const dt = d.created_at?.substring(0,10); if (byDay[dt]) byDay[dt].deals_created++; });
  res.json(Object.values(byDay));
});

app.get('/api/reports/revenue', auth, (req, res) => {
  const deals = readDB('deals').filter(d => d.user_id === req.user.id);
  const byMonth = {};
  deals.forEach(d => {
    const m = d.created_at?.substring(0,7) || 'Sin fecha';
    if (!byMonth[m]) byMonth[m] = { month: m, won: 0, lost: 0, pipeline: 0, count: 0 };
    byMonth[m].count++;
    if (d.stage === 'closed_won') byMonth[m].won += d.amount||0;
    else if (d.stage === 'closed_lost') byMonth[m].lost += d.amount||0;
    else byMonth[m].pipeline += d.amount||0;
  });
  res.json(Object.values(byMonth).sort((a,b) => a.month < b.month ? 1 : -1));
});

app.get('/api/reports/contacts', auth, (req, res) => {
  const contacts = readDB('contacts').filter(c => c.user_id === req.user.id);
  const byStatus = {};
  const bySource = {};
  const byMonth = {};
  contacts.forEach(c => {
    byStatus[c.status] = (byStatus[c.status]||0) + 1;
    bySource[c.source] = (bySource[c.source]||0) + 1;
    const m = c.created_at?.substring(0,7) || 'Sin fecha';
    byMonth[m] = (byMonth[m]||0) + 1;
  });
  res.json({ byStatus: Object.entries(byStatus).map(([k,v])=>({label:k,value:v})), bySource: Object.entries(bySource).map(([k,v])=>({label:k,value:v})), byMonth: Object.entries(byMonth).map(([k,v])=>({month:k,count:v})) });
});

app.get('/api/reports/tickets', auth, (req, res) => {
  const tickets = readDB('tickets').filter(t => t.user_id === req.user.id);
  const byStatus = {};
  const byPriority = {};
  const byCategory = {};
  tickets.forEach(t => {
    byStatus[t.status] = (byStatus[t.status]||0) + 1;
    byPriority[t.priority] = (byPriority[t.priority]||0) + 1;
    byCategory[t.category] = (byCategory[t.category]||0) + 1;
  });
  res.json({ total: tickets.length, open: byStatus.open||0, in_progress: byStatus.in_progress||0, resolved: byStatus.resolved||0, closed: byStatus.closed||0, byPriority: Object.entries(byPriority).map(([k,v])=>({label:k,value:v})), byCategory: Object.entries(byCategory).map(([k,v])=>({label:k,value:v})) });
});

// ═══════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════
app.get('/api/settings/pipelines', auth, (req, res) => {
  const pipelines = readDB('pipelines').filter(p => p.user_id === req.user.id);
  if (!pipelines.length) {
    const defaultPipeline = { id: 1, user_id: req.user.id, name: 'Ventas', stages: ['prospecting','qualification','proposal','negotiation','closed_won','closed_lost'], created_at: now() };
    writeDB('pipelines', [defaultPipeline]);
    return res.json([defaultPipeline]);
  }
  res.json(pipelines);
});

app.put('/api/settings/pipelines/:id', auth, (req, res) => {
  const pipelines = readDB('pipelines');
  const idx = pipelines.findIndex(p => p.id === parseInt(req.params.id) && p.user_id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  pipelines[idx] = { ...pipelines[idx], ...req.body };
  writeDB('pipelines', pipelines);
  res.json(pipelines[idx]);
});

app.get('/api/settings/properties', auth, (req, res) => {
  const props = readDB('custom_properties').filter(p => p.user_id === req.user.id);
  res.json(props);
});

app.post('/api/settings/properties', auth, (req, res) => {
  const props = readDB('custom_properties');
  const p = { id: nextId(props), user_id: req.user.id, object: req.body.object, name: req.body.name, label: req.body.label, type: req.body.type||'text', options: req.body.options||[], required: req.body.required||false, created_at: now() };
  props.push(p); writeDB('custom_properties', props);
  res.json(p);
});

app.delete('/api/settings/properties/:id', auth, (req, res) => {
  let props = readDB('custom_properties');
  props = props.filter(p => !(p.id === parseInt(req.params.id) && p.user_id === req.user.id));
  writeDB('custom_properties', props);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// OPERATORS (Admin only)
// ═══════════════════════════════════════════════
function adminOnly(req, res, next) {
  const users = readDB('users');
  const user = users.find(u => u.id === req.user.id);
  if (!user || user.role !== 'admin') return res.status(403).json({ error: 'Solo administradores' });
  req.dbUser = user;
  next();
}

app.get('/api/operators', auth, adminOnly, (req, res) => {
  const users = readDB('users');
  const activities = readDB('activities');
  const contacts = readDB('contacts');
  const deals = readDB('deals');
  const tasks = readDB('tasks');
  res.json(users.map(u => {
    const uActivities = activities.filter(a => a.user_id === u.id);
    const uContacts = contacts.filter(c => c.user_id === u.id);
    const uDeals = deals.filter(d => d.user_id === u.id);
    const uTasks = tasks.filter(t => t.user_id === u.id);
    return {
      id: u.id, name: u.name, email: u.email, company: u.company, role: u.role, status: u.status || 'active', photo: u.photo || null, created_at: u.created_at,
      stats: {
        activities: uActivities.length,
        contacts: uContacts.length,
        deals: uDeals.length,
        deal_value: uDeals.reduce((s,d) => s + (d.amount||0), 0),
        tasks: uTasks.length,
        tasks_pending: uTasks.filter(t => t.status === 'pending').length,
        last_activity: uActivities.length ? uActivities.sort((a,b) => new Date(b.created_at) - new Date(a.created_at))[0].created_at : null
      }
    };
  }));
});

app.post('/api/operators', auth, adminOnly, (req, res) => {
  const { name, email, password, company, role } = req.body;
  const users = readDB('users');
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email ya registrado' });
  const user = { id: nextId(users), name, email, password: bcrypt.hashSync(password, 10), company: company||'', role: role || 'user', status: 'active', created_at: now() };
  users.push(user); writeDB('users', users);
  addActivity(req.user.id, 'operator_created', `Operador "${name}" creado`);
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role, status: user.status });
});

app.put('/api/operators/:id', auth, adminOnly, (req, res) => {
  const users = readDB('users');
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  const update = { ...req.body };
  if (update.password) update.password = bcrypt.hashSync(update.password, 10);
  else delete update.password;
  users[idx] = { ...users[idx], ...update };
  writeDB('users', users);
  res.json({ id: users[idx].id, name: users[idx].name, email: users[idx].email, role: users[idx].role, status: users[idx].status });
});

app.delete('/api/operators/:id', auth, adminOnly, (req, res) => {
  if (parseInt(req.params.id) === req.user.id) return res.status(400).json({ error: 'No puedes eliminarte a ti mismo' });
  let users = readDB('users');
  users = users.filter(u => u.id !== parseInt(req.params.id));
  writeDB('users', users);
  res.json({ success: true });
});

app.put('/api/operators/:id/status', auth, adminOnly, (req, res) => {
  const users = readDB('users');
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  users[idx].status = req.body.status;
  writeDB('users', users);
  res.json({ id: users[idx].id, status: users[idx].status });
});

// ═══════════════════════════════════════════════
// PROFILE
// ═══════════════════════════════════════════════
app.get('/api/profile', auth, (req, res) => {
  const user = readDB('users').find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'No encontrado' });
  res.json({ id: user.id, name: user.name, email: user.email, company: user.company, role: user.role, photo: user.photo || null, created_at: user.created_at });
});

app.put('/api/profile', auth, (req, res) => {
  const users = readDB('users');
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  const { name, company, photo } = req.body;
  if (name) users[idx].name = name;
  if (company !== undefined) users[idx].company = company;
  if (photo !== undefined) users[idx].photo = photo;
  writeDB('users', users);
  res.json({ id: users[idx].id, name: users[idx].name, email: users[idx].email, company: users[idx].company, role: users[idx].role, photo: users[idx].photo || null });
});

app.put('/api/profile/password', auth, (req, res) => {
  const { current_password, new_password } = req.body;
  const users = readDB('users');
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  if (!bcrypt.compareSync(current_password, users[idx].password)) return res.status(400).json({ error: 'Contraseña actual incorrecta' });
  users[idx].password = bcrypt.hashSync(new_password, 10);
  writeDB('users', users);
  res.json({ success: true });
});

// ═══════════════════════════════════════════════
// START
// ═══════════════════════════════════════════════
app.listen(PORT, () => {
  console.log(`\n  Vantage CRM running on http://localhost:${PORT}\n`);
});