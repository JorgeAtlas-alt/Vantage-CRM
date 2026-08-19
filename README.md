# Vantage CRM

Plataforma CRM completa diseñada para gestionar ventas, marketing y soporte al cliente desde un solo lugar. Inspirada en las mejores herramientas del mercado, con una interfaz moderna, intuitiva y en español.

## Funcionalidades

### Contactos y Empresas
- Gestión completa de contactos con perfiles detallados
- Registro de empresas con información de industria, tamaño y revenue
- Historial de actividad por contacto (emails, llamadas, reuniones)
- Sistema de puntuación de leads (Lead Scoring)

### Pipeline de Ventas
- Tablero Kanban con 6 etapas: Prospección, Calificación, Propuesta, Negociación, Ganado, Perdido
- Seguimiento de deals con monto, probabilidad y fecha de cierre
- Cotizaciones con items, impuestos y descuentos
- Forecasting de ventas por mes

### Marketing
- Campañas de email, social media, ads y SMS
- Formularios personalizables con vista previa
- Plantillas de email reutilizables
- Secuencias automatizadas de nurturing
- Listas de segmentación con filtros

### Soporte al Cliente
- Sistema de tickets con prioridad, categoría y SLA
- Encuestas NPS para medir satisfacción
- Seguimiento de estado en tiempo real

### Analítica y Reportes
- Dashboard principal con métricas clave
- Reportes de pipeline, actividad y revenue
- Gráficas de contactos por estado y fuente
- Actividad reciente del equipo

### Gestión de Equipo
- Panel de administración de operadores
- Control de roles (Administrador / Operador)
- Perfiles personalizables con foto
- Seguimiento de actividad por usuario

## Tecnologías

- **Backend:** Node.js + Express
- **Almacenamiento:** JSON files (sin base de datos externa)
- **Frontend:** HTML + CSS + JavaScript vanilla
- **Autenticación:** JWT (JSON Web Tokens)
- **Contraseñas:** Bcrypt hashing

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/JorgeAtlas-alt/Vantage-CRM.git
cd Vantage-CRM

# Instalar dependencias
npm install

# Sembrar datos de prueba (opcional)
node seed.js

# Iniciar el servidor
node src/server.js
```

El servidor estará disponible en **http://localhost:3000**

## Credenciales de Prueba

| Usuario | Email | Contraseña | Rol |
|---------|-------|------------|-----|
| Admin | admin@admin.com | admin123 | Administrador |
| Carlos García | carlos@empresa.com | 123456 | Operador |
| María López | maria@empresa.com | 123456 | Operador |

## Estructura del Proyecto

```
Vantage-CRM/
├── public/
│   ├── css/style.css      # Estilos CSS (HubSpot-inspired)
│   ├── js/app.js           # Frontend SPA (Single Page Application)
│   └── index.html          # Punto de entrada
├── src/
│   └── server.js           # API REST + Backend
├── data/                   # Almacenamiento JSON
├── seed.js                 # Script de datos de prueba
└── package.json
```

## API Endpoints

- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET/POST/PUT/DELETE /api/contacts` - CRUD de contactos
- `GET/POST/PUT/DELETE /api/companies` - CRUD de empresas
- `GET/POST/PUT/DELETE /api/deals` - CRUD de deals
- `GET/POST/PUT/DELETE /api/tasks` - CRUD de tareas
- `GET/POST /api/campaigns` - Campañas de marketing
- `GET/POST /api/forms` - Formularios
- `GET/POST /api/sequences` - Secuencias automatizadas
- `GET/POST/PUT/DELETE /api/tickets` - Tickets de soporte
- `GET/POST /api/quotes` - Cotizaciones
- `GET/POST /api/meetings` - Reuniones
- `PUT /api/profile` - Actualizar perfil
- `PUT /api/profile/password` - Cambiar contraseña

## Licencia

Proyecto privado - Todos los derechos reservados.
