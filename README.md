# RECOLOCATE SAC - Sistema de Outplacement

Sistema completo de gestión de servicios de outplacement con backend FastAPI y dashboard Next.js.

## 🏗️ Arquitectura del Proyecto

```
bd2pf/
├── backend/                 # API REST con FastAPI
│   ├── routers/            # Endpoints organizados por módulo
│   ├── models.py           # Modelos SQLAlchemy
│   ├── schemas.py          # Esquemas Pydantic
│   ├── crud.py             # Operaciones CRUD
│   └── database.py         # Configuración de base de datos
├── frontend/               # Frontend React (legacy)
├── outplacement-api-dashboard/  # Dashboard Next.js (nuevo)
│   ├── app/               # Páginas y rutas
│   ├── components/        # Componentes UI
│   └── lib/              # API client y utilidades
└── docker-compose.yml     # Orquestación de servicios
```

## 🚀 Inicio Rápido

### Opción 1: Docker (Recomendado)

```bash
# Iniciar todos los servicios
make up

# Ver logs
make logs

# Detener servicios
make down
```

### Opción 2: Manual

#### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

#### Dashboard
```bash
cd outplacement-api-dashboard
pnpm install
pnpm dev
```

## 📋 URLs de Acceso

- **Dashboard**: http://localhost:3000
- **API Backend**: http://localhost:8000
- **API Docs (Swagger)**: http://localhost:8000/docs
- **API Docs (ReDoc)**: http://localhost:8000/redoc

## 🔧 Tecnologías

### Backend
- FastAPI
- SQLAlchemy
- MySQL
- Pydantic
- Uvicorn

### Dashboard
- Next.js 16
- TypeScript
- Shadcn/ui
- Tailwind CSS 4
- React Hook Form
- Zod

## 📊 Módulos Implementados

### Backend (100% Completo)
- ✅ Clientes
- ✅ Empresas
- ✅ Servicios
- ✅ Contratos
- ✅ Actividades
- ✅ Ofertas Laborales
- ✅ Postulaciones
- ✅ Pagos
- ✅ Catálogos (7 tipos)

### Dashboard
- ✅ Dashboard Principal con estadísticas
- ✅ Clientes (CRUD completo)
- ✅ Empresas (CRUD completo)
- ✅ Ofertas Laborales (CRUD completo)
- ✅ Catálogos (gestión completa)
- 🚧 Servicios (placeholder)
- 🚧 Contratos (placeholder)
- 🚧 Actividades (placeholder)
- 🚧 Postulaciones (placeholder)
- 🚧 Pagos (placeholder)

## 🗄️ Base de Datos

El sistema utiliza MySQL con las siguientes tablas principales:

- `cliente` - Información de clientes
- `empresa` - Empresas asociadas
- `servicio` - Servicios de outplacement
- `contrato` - Contratos con clientes
- `actividad` - Actividades y eventos
- `oferta_laboral` - Ofertas de trabajo
- `postuacion` - Postulaciones de clientes
- `pago` - Registro de pagos

### Tablas de Catálogo
- `tipo_empresa`
- `tipo_servicio`
- `tipo_actividad`
- `sector_laboral`
- `metodo_pago`
- `estado_pago`
- `estado_postuacion`

## 📝 Comandos Make Disponibles

```bash
make up          # Iniciar servicios con Docker
make down        # Detener servicios
make logs        # Ver logs de todos los servicios
make restart     # Reiniciar servicios
make clean       # Limpiar contenedores y volúmenes
```

## 🔐 Variables de Entorno

### Backend
```env
DATABASE_URL=mysql+pymysql://user:password@localhost:3306/outplacement
```

### Dashboard
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📖 Documentación

- [Backend README](./backend/README.md)
- [Dashboard README](./outplacement-api-dashboard/README.md)
- [API Documentation](http://localhost:8000/docs)

## 🧪 Testing

### Backend
```bash
cd backend
pytest
```

### Dashboard
```bash
cd outplacement-api-dashboard
pnpm test
```

## 🚀 Despliegue

### Desarrollo
```bash
make up
```

### Producción
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contribución

Este es un proyecto interno de RECOLOCATE SAC.

## 📄 Licencia

Propiedad de RECOLOCATE SAC - Todos los derechos reservados.

## 📞 Contacto

**RECOLOCATE SAC**
- Website: https://recolocate.com.pe
- Email: contacto@recolocate.com.pe

---

Desarrollado con ❤️ para RECOLOCATE SAC
