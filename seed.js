const API_URL = 'http://localhost:3000/api';

async function req(method, path, data, token) {
  const h = { 'Content-Type': 'application/json' };
  if (token) h['Authorization'] = `Bearer ${token}`;
  const cfg = { method, headers: h };
  if (data) cfg.body = JSON.stringify(data);
  const r = await fetch(`${API_URL}${path}`, cfg);
  return r.json();
}

async function main() {
  // Login as admin
  const login = await req('POST', '/auth/login', { email: 'admin@admin.com', password: 'admin123' });
  const T = login.token;
  console.log('Logged in as admin');

  // Create 2 more operators
  await req('POST', '/operators', { name: 'María López', email: 'maria@empresa.com', password: '123456', company: 'Mi Empresa', role: 'user' }, T);
  await req('POST', '/operators', { name: 'Pedro Ruiz', email: 'pedro@empresa.com', password: '123456', company: 'Mi Empresa', role: 'user' }, T);
  console.log('Operators created');

  // Companies
  const companies = [
    { name: 'TechCorp MX', domain: 'techcorp.mx', industry: 'Tecnología', company_size: '51-200', annual_revenue: 2500000, phone: '+52 55 1234 5678', location: 'Ciudad de México', description: 'Empresa de desarrollo de software' },
    { name: 'Grupo Salinas', domain: 'gruposalinas.com', industry: 'Manufactura', company_size: '201-500', annual_revenue: 15000000, phone: '+52 55 9876 5432', location: 'Monterrey', description: 'Grupo industrial diversificado' },
    { name: 'FinanzasPro', domain: 'finanzaspro.mx', industry: 'Finanzas', company_size: '11-50', annual_revenue: 800000, phone: '+52 33 5555 1234', location: 'Guadalajara', description: 'Consultoría financiera' },
    { name: 'EcoVerde Solutions', domain: 'ecoverde.mx', industry: 'Medio Ambiente', company_size: '1-10', annual_revenue: 150000, phone: '+52 55 2222 3333', location: 'Puebla', description: 'Soluciones sustentables para empresas' },
    { name: 'RedDigital Agency', domain: 'reddigital.mx', industry: 'Marketing Digital', company_size: '11-50', annual_revenue: 600000, phone: '+52 81 4444 5555', location: 'Monterrey', description: 'Agencia de marketing digital' },
    { name: 'Logística Express', domain: 'logexpress.mx', industry: 'Logística', company_size: '51-200', annual_revenue: 4200000, phone: '+52 55 6666 7777', location: 'Ciudad de México', description: 'Transporte y distribución' },
    { name: 'MediCare Plus', domain: 'medicareplus.mx', industry: 'Salud', company_size: '201-500', annual_revenue: 8000000, phone: '+52 55 8888 9999', location: 'Querétaro', description: 'Clínicas y servicios médicos' },
    { name: 'EduTech Global', domain: 'edutech.mx', industry: 'Educación', company_size: '11-50', annual_revenue: 400000, phone: '+52 55 1111 2222', location: 'Mérida', description: 'Plataformas educativas digitales' },
  ];
  for (const c of companies) await req('POST', '/companies', c, T);
  console.log(`${companies.length} companies created`);

  // Contacts
  const contacts = [
    { first_name: 'Ana', last_name: 'Martínez', email: 'ana.martinez@techcorp.mx', phone: '+52 55 1111 0001', company: 'TechCorp MX', job_title: 'CTO', status: 'customer', source: 'website', lifecycle_stage: 'customer', lead_score: 85, notes: 'Decisor技术 principal' },
    { first_name: 'Roberto', last_name: 'Hernández', email: 'r.hernandez@gruposalinas.com', phone: '+52 81 2222 0002', company: 'Grupo Salinas', job_title: 'Director de Compras', status: 'lead', source: 'referral', lifecycle_stage: 'lead', lead_score: 62 },
    { first_name: 'Laura', last_name: 'García', email: 'laura@finanzaspro.mx', phone: '+52 33 3333 0003', company: 'FinanzasPro', job_title: 'CEO', status: 'customer', source: 'ads', lifecycle_stage: 'customer', lead_score: 92 },
    { first_name: 'Miguel', last_name: 'Sánchez', email: 'miguel@ecoverde.mx', phone: '+52 55 4444 0004', company: 'EcoVerde Solutions', job_title: 'Fundador', status: 'prospect', source: 'social', lifecycle_stage: 'opportunity', lead_score: 55 },
    { first_name: 'Sofia', last_name: 'Rodríguez', email: 'sofia@reddigital.mx', phone: '+52 81 5555 0005', company: 'RedDigital Agency', job_title: 'Directora de Cuentas', status: 'customer', source: 'email', lifecycle_stage: 'customer', lead_score: 78 },
    { first_name: 'Fernando', last_name: 'López', email: 'flopez@logexpress.mx', phone: '+52 55 6666 0006', company: 'Logística Express', job_title: 'Gerente de Operaciones', status: 'lead', source: 'form', lifecycle_stage: 'lead', lead_score: 40 },
    { first_name: 'Carmen', last_name: 'Torres', email: 'ctorres@medicareplus.mx', phone: '+52 55 7777 0007', company: 'MediCare Plus', job_title: 'Directora Médica', status: 'opportunity', source: 'website', lifecycle_stage: 'opportunity', lead_score: 71 },
    { first_name: 'Diego', last_name: 'Morales', email: 'diego@edutech.mx', phone: '+52 99 8888 0008', company: 'EduTech Global', job_title: 'VP de Tecnología', status: 'subscriber', source: 'organic', lifecycle_stage: 'subscriber', lead_score: 30 },
    { first_name: 'Isabella', last_name: 'Ramírez', email: 'isabella@techcorp.mx', phone: '+52 55 1111 0009', company: 'TechCorp MX', job_title: 'Head of Marketing', status: 'prospect', source: 'social', lifecycle_stage: 'lead', lead_score: 48 },
    { first_name: 'Alejandro', last_name: 'Vargas', email: 'a.vargas@gruposalinas.com', phone: '+52 81 2222 0010', company: 'Grupo Salinas', job_title: 'Director TI', status: 'lead', source: 'referral', lifecycle_stage: 'lead', lead_score: 58 },
    { first_name: 'Valentina', last_name: 'Díaz', email: 'valentina@finanzaspro.mx', phone: '+52 33 3333 0011', company: 'FinanzasPro', job_title: 'Analista Senior', status: 'customer', source: 'ads', lifecycle_stage: 'customer', lead_score: 65 },
    { first_name: 'Jorge', last_name: 'Cruz', email: 'jorge@ecoverde.mx', phone: '+52 55 4444 0012', company: 'EcoVerde Solutions', job_title: ' Gerente Comercial', status: 'prospect', source: 'website', lifecycle_stage: 'opportunity', lead_score: 72 },
    { first_name: 'Paula', last_name: 'Navarro', email: 'paula@reddigital.mx', phone: '+52 81 5555 0013', company: 'RedDigital Agency', job_title: 'Diseñadora UX', status: 'subscriber', source: 'organic', lifecycle_stage: 'subscriber', lead_score: 22 },
    { first_name: 'Ricardo', last_name: 'Peña', email: 'ricardo@logexpress.mx', phone: '+52 55 6666 0014', company: 'Logística Express', job_title: 'Gerente de Ventas', status: 'lead', source: 'email', lifecycle_stage: 'lead', lead_score: 45 },
    { first_name: 'Gabriela', last_name: 'Ortega', email: 'gabriela@medicareplus.mx', phone: '+52 55 7777 0015', company: 'MediCare Plus', job_title: 'Coord. de Calidad', status: 'customer', source: 'referral', lifecycle_stage: 'customer', lead_score: 80 },
    { first_name: ' Andrés', last_name: 'Flores', email: 'andres@edutech.mx', phone: '+52 99 8888 0016', company: 'EduTech Global', job_title: 'Desarrollador Lead', status: 'lead', source: 'form', lifecycle_stage: 'lead', lead_score: 35 },
    { first_name: 'Luciana', last_name: 'Ríos', email: 'luciana@techcorp.mx', phone: '+52 55 1111 0017', company: 'TechCorp MX', job_title: 'VP de Producto', status: 'customer', source: 'website', lifecycle_stage: 'customer', lead_score: 88 },
    { first_name: 'Mateo', last_name: 'Castillo', email: 'mateo@gruposalinas.com', phone: '+52 81 2222 0018', company: 'Grupo Salinas', job_title: 'Jefe de Innovación', status: 'opportunity', source: 'ads', lifecycle_stage: 'opportunity', lead_score: 67 },
  ];
  for (const c of contacts) await req('POST', '/contacts', c, T);
  console.log(`${contacts.length} contacts created`);

  // Deals
  const dealData = [
    { title: 'Licencia Enterprise TechCorp', amount: 48000, contact_id: 1, stage: 'closed_won', probability: 100, expected_close_date: '2026-07-15', notes: 'Contrato anual firmado' },
    { title: 'Implementación ERP Grupo Salinas', amount: 120000, contact_id: 2, stage: 'proposal', probability: 60, expected_close_date: '2026-09-30', notes: 'En espera de aprobación de dirección' },
    { title: 'Consultoría Fiscal Q3', amount: 15000, contact_id: 3, stage: 'closed_won', probability: 100, expected_close_date: '2026-08-01', notes: 'Retainer trimestral' },
    { title: 'App Móvil EcoVerde', amount: 35000, contact_id: 4, stage: 'negotiation', probability: 75, expected_close_date: '2026-08-30', notes: 'Negociando términos de pago' },
    { title: 'Campaña Digital Q4 RedDigital', amount: 22000, contact_id: 5, stage: 'closed_won', probability: 100, expected_close_date: '2026-08-10', notes: 'Campaña lanzada exitosamente' },
    { title: 'Automatización Logística', amount: 85000, contact_id: 6, stage: 'qualification', probability: 30, expected_close_date: '2026-11-15', notes: 'Reunión de discovery programada' },
    { title: 'Sistema de Citas MediCare', amount: 65000, contact_id: 7, stage: 'proposal', probability: 55, expected_close_date: '2026-09-15', notes: 'Propuesta enviada, esperando revisión' },
    { title: 'Plataforma E-learning v2', amount: 28000, contact_id: 8, stage: 'prospecting', probability: 20, expected_close_date: '2026-12-01', notes: 'Primer contacto realizado' },
    { title: 'Rebranding TechCorp', amount: 42000, contact_id: 9, stage: 'negotiation', probability: 80, expected_close_date: '2026-08-25', notes: 'Casi cerrado, pendiente firma' },
    { title: 'Migración Cloud TI', amount: 95000, contact_id: 10, stage: 'qualification', probability: 35, expected_close_date: '2026-10-30', notes: 'Evaluando opciones' },
    { title: 'Auditoría Financiera Anual', amount: 18000, contact_id: 11, stage: 'closed_won', probability: 100, expected_close_date: '2026-07-20', notes: 'Completada con éxito' },
    { title: 'App de Sustentabilidad', amount: 45000, contact_id: 12, stage: 'proposal', probability: 50, expected_close_date: '2026-09-01', notes: 'Segunda ronda de propuesta' },
    { title: 'Marketing Automation Suite', amount: 31000, contact_id: 13, stage: 'prospecting', probability: 15, expected_close_date: '2026-12-15', notes: 'Lead inbound, primer llamada' },
    { title: 'Portal de Rastreo GPS', amount: 55000, contact_id: 14, stage: 'closed_lost', probability: 0, expected_close_date: '2026-07-10', notes: 'Perdido por presupuesto' },
    { title: 'Sistema de Pacientes VIP', amount: 78000, contact_id: 15, stage: 'closed_won', probability: 100, expected_close_date: '2026-08-05', notes: 'Contrato firmado' },
    { title: 'Bootcamp React Avanzado', amount: 12000, contact_id: 16, stage: 'prospecting', probability: 10, expected_close_date: '2027-01-15', notes: 'Interesado en formación corporativa' },
    { title: 'Dashboard Analytics Pro', amount: 38000, contact_id: 17, stage: 'closed_won', probability: 100, expected_close_date: '2026-07-28', notes: 'Implementado y entregado' },
    { title: 'Innovation Lab Startup', amount: 52000, contact_id: 18, stage: 'negotiation', probability: 70, expected_close_date: '2026-08-20', notes: 'Descuento especial negociado' },
  ];
  for (const d of dealData) await req('POST', '/deals', d, T);
  console.log(`${dealData.length} deals created`);

  // Products
  const products = [
    { name: 'CRM Enterprise', sku: 'CRM-ENT', price: 12000, cost: 3000, category: 'Software', description: 'Licencia anual CRM completo' },
    { name: 'CRM Starter', sku: 'CRM-STR', price: 4800, cost: 1200, category: 'Software', description: 'CRM básico para equipos pequeños' },
    { name: 'Consultoría Estratégica', sku: 'CON-EST', price: 250, cost: 80, category: 'Servicios', description: 'Hora de consultoría especializada' },
    { name: 'Implementación On-Site', sku: 'IMP-ONS', price: 15000, cost: 4000, category: 'Servicios', description: 'Instalación y configuración en sitio' },
    { name: 'Soporte Premium 24/7', sku: 'SUP-PRM', price: 3600, cost: 900, category: 'Soporte', description: 'Soporte técnico prioritario' },
    { name: 'Capacitación Avanzada', sku: 'CAP-ADV', price: 5000, cost: 1500, category: 'Formación', description: 'Curso intensivo de 3 días' },
    { name: 'API Access Pro', sku: 'API-PRO', price: 8000, cost: 2000, category: 'Software', description: 'Acceso API con 1M requests/mes' },
    { name: 'Dashboard Analytics', sku: 'DASH-ANL', price: 6500, cost: 1800, category: 'Software', description: 'Módulo de analytics avanzado' },
  ];
  for (const p of products) await req('POST', '/products', p, T);
  console.log(`${products.length} products created`);

  // Tasks
  const tasks = [
    { title: 'Follow-up con Ana Martínez', description: 'Confirmar implementación Q3', due_date: '2026-08-22', priority: 'high', contact_id: 1, status: 'pending' },
    { title: 'Enviar propuesta a Grupo Salinas', description: 'Actualización de propuesta ERP', due_date: '2026-08-20', priority: 'urgent', contact_id: 2, status: 'pending' },
    { title: 'Demo para EcoVerde', description: 'Preparar demo personalizada de app móvil', due_date: '2026-08-25', priority: 'medium', contact_id: 4, status: 'pending' },
    { title: 'Revisión de contrato RedDigital', description: 'Verificar cláusulas de renovación', due_date: '2026-08-18', priority: 'high', contact_id: 5, status: 'pending' },
    { title: 'Llamada de prospección Logística Express', description: 'Agendar discovery call', due_date: '2026-08-23', priority: 'medium', contact_id: 6, status: 'pending' },
    { title: 'Preparar presentación para MediCare', description: 'Slides de sistema de citas', due_date: '2026-08-21', priority: 'high', contact_id: 7, status: 'pending' },
    { title: 'Cotizar proyecto EduTech', description: 'Armar presupuesto detallado', due_date: '2026-08-28', priority: 'low', contact_id: 8, status: 'pending' },
    { title: 'Reunión de cierre con TechCorp', description: 'Firmar contrato de renovación', due_date: '2026-08-19', priority: 'urgent', contact_id: 1, status: 'pending' },
    { title: 'Auditoría de implementación finanzas', description: 'Revisar métricas Q2', due_date: '2026-08-17', priority: 'high', contact_id: 11, status: 'completed' },
    { title: 'Actualizar base de datos de contactos', description: 'Limpiar emails inválidos', due_date: '2026-08-30', priority: 'low', status: 'pending' },
    { title: 'Preparar reporte mensual ventas', description: 'Agosto 2026', due_date: '2026-08-31', priority: 'medium', status: 'pending' },
    { title: 'Onboarding cliente novo', description: 'Sesión de configuración inicial', due_date: '2026-08-24', priority: 'high', contact_id: 15, status: 'pending' },
  ];
  for (const t of tasks) await req('POST', '/tasks', t, T);
  console.log(`${tasks.length} tasks created`);

  // Tickets
  const tickets = [
    { subject: 'Error al exportar reportes en CSV', contact_id: 3, priority: 'high', category: 'technical', description: 'El archivo CSV se genera corrupto cuando hay más de 10k registros', status: 'in_progress' },
    { subject: 'Solicitud de factura internacional', contact_id: 15, priority: 'medium', category: 'billing', description: 'Necesita factura en USD para oficina en USA', status: 'open' },
    { subject: 'Función de dashboard personalizado', contact_id: 5, priority: 'medium', category: 'feature_request', description: 'Solicitan widgets arrastrables en el dashboard', status: 'open' },
    { subject: 'Lentitud en carga de contactos', contact_id: 1, priority: 'urgent', category: 'technical', description: 'La lista de contactos tarda más de 10 segundos en cargar', status: 'in_progress' },
    { subject: 'Capacitación para equipo nuevo', contact_id: 11, priority: 'low', category: 'general', description: 'Necesitan sesión de onboarding para 5 usuarios nuevos', status: 'resolved' },
    { subject: 'Integración con Slack no funciona', contact_id: 7, priority: 'high', category: 'technical', description: 'Las notificaciones dejan de llegar después de 24h', status: 'open' },
    { subject: 'Solicitar cambio de plan', contact_id: 9, priority: 'medium', category: 'billing', description: 'Quiere cambiar de Starter a Enterprise', status: 'resolved' },
  ];
  for (const t of tickets) await req('POST', '/tickets', t, T);
  console.log(`${tickets.length} tickets created`);

  // Campaigns
  const campaigns = [
    { name: 'Black Friday 2026', type: 'email', budget: 5000, subject: 'Hasta 50% de descuento en licencias CRM', content: 'Aprovecha nuestras ofertas exclusivas...', audience: 'Clientes existentes y leads calientes', status: 'active' },
    { name: 'Lanzamiento App Móvil', type: 'social', budget: 3000, subject: 'Nuestra nueva app ya está disponible', content: 'Descarga la nueva app CRM Pro...', audience: 'Todos los contactos', status: 'active' },
    { name: 'Webinar Automatización Ventas', type: 'email', budget: 1500, subject: 'Aprende a automatizar tu pipeline', content: 'Regístrate para nuestro webinar gratuito...', audience: 'Leads con score > 50', status: 'completed' },
    { name: 'Retargeting Google Ads', type: 'ads', budget: 8000, subject: 'CRM Pro - La solución que necesitas', content: 'Anuncios de retargeting para visitantes del sitio', audience: 'Visitantes web últimos 30 días', status: 'active' },
    { name: 'Newsletter Mensual Agosto', type: 'email', budget: 500, subject: 'Novedades CRM Pro - Agosto 2026', content: 'Resumen de nuevas funciones y tips...', audience: 'Suscriptores newsletter', status: 'sent' },
  ];
  for (const c of campaigns) await req('POST', '/campaigns', c, T);
  console.log(`${campaigns.length} campaigns created`);

  // Email Templates
  const templates = [
    { name: 'Bienvenida Nuevo Cliente', subject: '¡Bienvenido a CRM Pro, {{first_name}}!', body: 'Hola {{first_name}},\n\nGracias por confiar en CRM Pro. Estamos aquí para ayudarte a sacar el máximo provecho de nuestra plataforma.\n\nTu asesor asignado se pondrá en contacto contigo pronto.\n\nSaludos,\nEl equipo CRM Pro', category: 'onboarding' },
    { name: 'Seguimiento Post-Demo', subject: '¿Qué te pareció la demo, {{first_name}}?', body: 'Hola {{first_name}},\n\nEspero que la demostración te haya gustado. Me encantaría responder cualquier pregunta que tengas.\n\n¿Podemos agendar una llamada de 15 minutos esta semana?\n\nSaludos', category: 'follow-up' },
    { name: 'Propuesta Comercial', subject: 'Propuesta CRM Pro para {{company}}', body: 'Estimado/a {{first_name}},\n\nAdjunto encontrará nuestra propuesta comercial personalizada para {{company}}.\n\nIncluimos:\n- Licencia Enterprise ilimitada\n- Implementación personalizada\n- Soporte premium 24/7\n- Capacitación para tu equipo\n\nQuedamos a la espera de sus comentarios.\n\nSaludos cordiales', category: 'sales' },
    { name: 'Invitación Webinar', subject: 'Webinar Gratuito: Automatiza tus Ventas', body: 'Hola {{first_name}},\n\nTe invitamos a nuestro webinar gratuito donde aprenderás a automatizar tu pipeline de ventas.\n\n📅 Fecha: 25 de Agosto\n🕐 Hora: 10:00 AM CST\n\nReserva tu lugar ahora.\n\nSaludos', category: 'nurture' },
    { name: 'Renovación de Contrato', subject: 'Tu renovación se acerca, {{first_name}}', body: 'Hola {{first_name}},\n\nTu contrato con CRM Pro vence el {{expiry_date}}.\n\nRenueva ahora y obtén un 15% de descuento por 1 año.\n\n¿Te gustaría que revisemos juntos las opciones?\n\nSaludos', category: 'follow-up' },
  ];
  for (const t of templates) await req('POST', '/email-templates', t, T);
  console.log(`${templates.length} email templates created`);

  // Meetings
  const meetings = [
    { title: 'Demo CRM Enterprise - TechCorp', date: '2026-08-22', time: '10:00', duration: 60, contact_id: 1, location: 'Zoom', description: 'Demostración completa del módulo Enterprise', status: 'scheduled' },
    { title: 'Negociación Final - RedDigital', date: '2026-08-20', time: '14:00', duration: 45, contact_id: 5, location: 'Oficina RedDigital', description: 'Última ronda de negociación para campaña Q4', status: 'scheduled' },
    { title: 'Discovery Call - Logística Express', date: '2026-08-25', time: '11:00', duration: 30, contact_id: 6, location: 'Google Meet', description: 'Primera llamada para entender necesidades', status: 'scheduled' },
    { title: 'Revisión de Propuesta - MediCare', date: '2026-08-21', time: '09:30', duration: 60, contact_id: 7, location: 'Presencial', description: 'Revisar propuesta de sistema de citas', status: 'scheduled' },
    { title: 'Cierre de Contrato - TechCorp', date: '2026-08-19', time: '16:00', duration: 30, contact_id: 1, location: 'Zoom', description: 'Firma de renovación anual', status: 'completed' },
    { title: 'Lunch & Learn - FinanzasPro', date: '2026-08-18', time: '13:00', duration: 90, contact_id: 11, location: 'Restaurante El Celler', description: 'Alm商贸ador de Networking', status: 'completed' },
    { title: 'Workshop Capacitación - MediCare', date: '2026-08-28', time: '09:00', duration: 180, contact_id: 15, location: 'MediCare HQ', description: 'Capacitación para equipo de 15 personas', status: 'scheduled' },
  ];
  for (const m of meetings) await req('POST', '/meetings', m, T);
  console.log(`${meetings.length} meetings created`);

  // Quotes
  const quotes = [
    { title: 'Cotización Enterprise TechCorp', deal_id: 1, contact_id: 1, items: [{ name: 'CRM Enterprise (10 usuarios)', price: 12000, quantity: 1 }, { name: 'Implementación On-Site', price: 15000, quantity: 1 }, { name: 'Soporte Premium 24/7', price: 3600, quantity: 1 }], tax: 5460, discount: 0, valid_until: '2026-09-30', notes: 'Contrato anual con 10% descuento adicional' },
    { title: 'Propuesta App EcoVerde', deal_id: 4, contact_id: 4, items: [{ name: 'Desarrollo App Móvil', price: 35000, quantity: 1 }, { name: 'API Access Pro', price: 8000, quantity: 1 }], tax: 6720, discount: 2000, valid_until: '2026-09-15', notes: 'Incluye 3 meses de soporte' },
    { title: 'Campaña Digital RedDigital', deal_id: 5, contact_id: 5, items: [{ name: 'Gestión de Campaña Q4', price: 18000, quantity: 1 }, { name: 'Dashboard Analytics', price: 6500, quantity: 1 }], tax: 3960, discount: 0, valid_until: '2026-08-30', notes: '' },
  ];
  for (const q of quotes) await req('POST', '/quotes', q, T);
  console.log(`${quotes.length} quotes created`);

  // Sequences
  const sequences = [
    { name: 'Onboarding Nuevo Cliente', steps: [
      { delay_days: 0, subject: '¡Bienvenido!', body: 'Hola, bienvenido a CRM Pro...' },
      { delay_days: 1, subject: 'Guía de inicio rápido', body: 'Aquí tienes los primeros pasos...' },
      { delay_days: 3, subject: '¿Necesitas ayuda?', body: 'Nuestro equipo está disponible...' },
      { delay_days: 7, subject: 'Tips avanzados', body: 'Descubre funciones poderosas...' },
    ], status: 'active' },
    { name: 'Re-engagement Leads Fríos', steps: [
      { delay_days: 0, subject: 'Te extrañamos, {{first_name}}', body: 'Hace tiempo que no hablamos...' },
      { delay_days: 2, subject: 'Novedades que te interesan', body: 'Hemos lanzado nuevas funciones...' },
      { delay_days: 5, subject: 'Última oportunidad', body: 'Antes de cerrar tu cuenta...' },
    ], status: 'active' },
  ];
  for (const s of sequences) await req('POST', '/sequences', s, T);
  console.log(`${sequences.length} sequences created`);

  // Playbooks
  const playbooks = [
    { name: 'Script de Prospección Inbound', category: 'sales', content: '1. Saludo personalizado\n2. Pregunta sobre desafío principal\n3. Presentar solución relevance\n4. Caso de éxito similar\n5. Próximo paso: agendar demo' },
    { name: 'Guía de Onboarding Cliente', category: 'onboarding', content: '1. Configuración inicial (1er día)\n2. Importación de datos (día 2-3)\n3. Capacitación del equipo (día 5)\n4. Revisión de 30 días\n5. Optimización continua' },
    { name: 'Protocolo de Soporte Nivel 1', category: 'support', content: '1. Confirmar recepción del ticket (< 1h)\n2. Clasificar por urgencia\n3. Buscar solución en base de conocimiento\n4. Escalar si es necesario\n5. Seguimiento post-resolución' },
  ];
  for (const p of playbooks) await req('POST', '/playbooks', p, T);
  console.log(`${playbooks.length} playbooks created`);

  // Snippets
  const snippets = [
    { name: 'Saludo Formal', shortcut: '/saludo', content: 'Estimado/a [Nombre],\n\nEspero que se encuentre bien. Me dirijo a usted para...' },
    { name: 'Cierre de邮件', shortcut: '/despedida', content: 'Quedo a la espera de su respuesta.\n\nSaludos cordiales,\nCRM Pro Team' },
    { name: 'Solicitar Demo', shortcut: '/demo', content: 'Nos encantaría mostrarte cómo CRM Pro puede transformar tu proceso de ventas. ¿Te gustaría agendar una demostración de 30 minutos esta semana?' },
    { name: 'Agradecimiento', shortcut: '/gracias', content: '¡Muchas gracias por tu tiempo, [Nombre]! Ha sido un placer conversar contigo. No dudes en contactarme si tienes alguna pregunta.' },
  ];
  for (const s of snippets) await req('POST', '/snippets', s, T);
  console.log(`${snippets.length} snippets created`);

  // NPS
  const npsData = [
    { name: 'Encuesta Satisfacción Q2 2026', question: '¿Qué tan probable es que nos recomiende a un colega?' },
    { name: 'Feedback Post-Implementación', question: '¿Qué tan satisfecho está con nuestra implementación?' },
  ];
  for (const n of npsData) await req('POST', '/nps', n, T);
  console.log(`${npsData.length} NPS surveys created`);

  // Lists
  const lists = [
    { name: 'Leads Calientes', type: 'active', filters: [{ field: 'lead_score', operator: 'greater_than', value: '70' }] },
    { name: 'Clientes Enterprise', type: 'static', filters: [{ field: 'status', operator: 'equals', value: 'customer' }, { field: 'company', operator: 'not_empty', value: '' }] },
    { name: 'Sin Actividad 30 días', type: 'active', filters: [{ field: 'status', operator: 'equals', value: 'lead' }, { field: 'lead_score', operator: 'less_than', value: '40' }] },
  ];
  for (const l of lists) await req('POST', '/lists', l, T);
  console.log(`${lists.length} lists created`);

  // Lead Scoring Rules
  const rules = [
    { field: 'status', operator: 'equals', value: 'customer', points: 30 },
    { field: 'status', operator: 'equals', value: 'opportunity', points: 20 },
    { field: 'source', operator: 'equals', value: 'referral', points: 15 },
    { field: 'source', operator: 'equals', value: 'website', points: 10 },
    { field: 'job_title', operator: 'contains', value: 'Director', points: 20 },
    { field: 'job_title', operator: 'contains', value: 'CEO', points: 25 },
    { field: 'company', operator: 'not_empty', value: '', points: 5 },
  ];
  for (const r of rules) await req('POST', '/lead-scoring/rules', r, T);
  console.log(`${rules.length} lead scoring rules created`);

  // Custom Properties
  const props = [
    { name: 'linkedin_url', label: 'LinkedIn URL', type: 'text', entity: 'contact' },
    { name: 'annual_budget', label: 'Presupuesto Anual', type: 'number', entity: 'company' },
  ];
  for (const p of props) await req('POST', '/settings/properties', p, T);
  console.log(`${props.length} custom properties created`);

  console.log('\n✅ ¡Base de datos llena! Abre http://localhost:3000');
}

main().catch(console.error);
