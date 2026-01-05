# RECOLOCATE SAC - Dashboard de Outplacement

Dashboard administrativo para el sistema de gestión de servicios de outplacement de RECOLOCATE SAC.

## 🚀 Características

- **Dashboard Principal**: Vista general con estadísticas y acceso rápido a todos los módulos
- **Gestión de Clientes**: CRUD completo para administrar clientes
- **Gestión de Empresas**: CRUD completo para administrar empresas asociadas
- **Ofertas Laborales**: CRUD completo para publicar y gestionar ofertas de trabajo
- **Catálogos**: Administración centralizada de todos los catálogos del sistema
- **Módulos Adicionales**: Servicios, Contratos, Actividades, Postulaciones y Pagos (en desarrollo)

## 🛠️ Tecnologías

- **Framework**: Next.js 16 con App Router
- **UI**: Shadcn/ui + Radix UI
- **Estilos**: Tailwind CSS 4
- **Lenguaje**: TypeScript
- **Gestión de Estado**: React Hooks + SWR
- **Formularios**: React Hook Form + Zod
- **API Client**: Fetch API con TypeScript

## 📋 Requisitos Previos

- Node.js 18+ 
- pnpm (recomendado) o npm
- Backend API corriendo en `http://localhost:8000`

## 🔧 Instalación

1. Instalar dependencias:
```bash
pnpm install
```

2. Configurar variables de entorno:
Crear un archivo `.env.local` con:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. Ejecutar en modo desarrollo:
```bash
pnpm dev
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
outplacement-api-dashboard/
├── app/                      # App Router de Next.js
│   ├── page.tsx             # Dashboard principal
│   ├── clientes/            # Módulo de clientes
│   ├── empresas/            # Módulo de empresas
│   ├── ofertas/             # Módulo de ofertas laborales
│   ├── catalogos/           # Módulo de catálogos
│   ├── servicios/           # Módulo de servicios (placeholder)
│   ├── contratos/           # Módulo de contratos (placeholder)
│   ├── actividades/         # Módulo de actividades (placeholder)
│   ├── postulaciones/       # Módulo de postulaciones (placeholder)
│   └── pagos/               # Módulo de pagos (placeholder)
├── components/              # Componentes reutilizables
│   └── ui/                  # Componentes de Shadcn/ui
├── lib/                     # Utilidades y configuración
│   └── api.ts              # Cliente API con TypeScript
├── hooks/                   # Custom React Hooks
└── styles/                  # Estilos globales
```

## 🔌 API Integration

El dashboard se conecta a la API REST del backend mediante el cliente en `lib/api.ts`.

### Endpoints Implementados

- **Clientes**: `/clientes/`
- **Empresas**: `/empresas/`
- **Servicios**: `/servicios/`
- **Contratos**: `/contratos/`
- **Actividades**: `/actividades/`
- **Ofertas Laborales**: `/ofertas/`
- **Postulaciones**: `/postulaciones/`
- **Pagos**: `/pagos/`
- **Catálogos**: `/catalogos/*`

## 🎨 Características de UI/UX

- **Diseño Moderno**: Gradientes, glassmorphism y animaciones suaves
- **Responsive**: Adaptado para desktop, tablet y móvil
- **Dark Mode**: Soporte completo para modo oscuro
- **Accesibilidad**: Componentes accesibles de Radix UI
- **Feedback Visual**: Toasts para notificaciones de éxito/error
- **Validación**: Validación de formularios en tiempo real

## 📝 Módulos Implementados

### ✅ Completamente Funcionales

1. **Dashboard Principal**
   - Estadísticas en tiempo real
   - Navegación a todos los módulos
   - Cards informativos

2. **Clientes**
   - Listar todos los clientes
   - Crear nuevo cliente
   - Editar cliente existente
   - Eliminar cliente
   - Validación de DNI (8 dígitos)

3. **Empresas**
   - Listar todas las empresas
   - Crear nueva empresa
   - Editar empresa existente
   - Eliminar empresa
   - Selección de tipo y sector

4. **Ofertas Laborales**
   - Listar todas las ofertas
   - Crear nueva oferta
   - Editar oferta existente
   - Eliminar oferta
   - Asociar con empresa y sector

5. **Catálogos**
   - Gestión de 7 tipos de catálogos
   - Interfaz con tabs
   - Crear nuevos elementos en cada catálogo

### 🚧 En Desarrollo

- Servicios
- Contratos
- Actividades
- Postulaciones
- Pagos

## 🔐 Seguridad

- Validación de datos en cliente y servidor
- Sanitización de inputs
- Manejo seguro de errores
- CORS configurado en el backend

## 🚀 Despliegue

### Desarrollo
```bash
pnpm dev
```

### Producción
```bash
pnpm build
pnpm start
```

### Docker (opcional)
```bash
docker build -t recolocate-dashboard .
docker run -p 3000:3000 recolocate-dashboard
```

## 📚 Documentación Adicional

- [Next.js Documentation](https://nextjs.org/docs)
- [Shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contribución

Este es un proyecto interno de RECOLOCATE SAC.

## 📄 Licencia

Propiedad de RECOLOCATE SAC - Todos los derechos reservados.

## 📞 Contacto

RECOLOCATE SAC
- Web: https://recolocate.com.pe
- API Docs: http://localhost:8000/docs
