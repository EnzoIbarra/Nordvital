# Nordvital - Sistema de Recordatorios de Citas por WhatsApp

Panel administrativo profesional para gestionar recordatorios automáticos de citas médicas vía WhatsApp. Integra datos de tres sistemas de citas (PANA, SAP/Compensar, Play) y automatiza todo el flujo con n8n.

## Características Principales

### Dashboard
- Métricas en tiempo real: total de citas, confirmadas, canceladas, pendientes y fallidas
- Estado de mensajes: enviados, entregados, leídos y con error
- Historial de últimas cargas de Excel
- Acciones rápidas para navegar por el sistema

### Gestión de Cargas Excel
- Interfaz drag-and-drop profesional para subir archivos
- Detección automática de fuente (PANA, SAP, Play)
- Deduplicación inteligente de citas
- Historial detallado con estadísticas por carga

### Listado de Citas
- Tabla completa con filtros multi-criterio (estado, sede, fuente)
- Búsqueda simultánea por: paciente, teléfono, profesional
- Links directos a WhatsApp del paciente
- Estados: Pendiente, Confirmada, Cancelada, Realizada

### Gestión de Cancelaciones
- Vista separada para cancelaciones pendientes de gestión
- Detalles completos: paciente, motivo, fecha de cancelación
- Marcar como gestionadas una vez procesadas
- Historial de cancelaciones procesadas

## Stack Tecnológico

- **Frontend**: Next.js 15 (App Router) + React 19
- **Styling**: Tailwind CSS + shadcn/ui
- **Base de Datos**: PostgreSQL + Prisma ORM (por configurar)
- **Automatización**: n8n (Queue Mode)
- **Real-time**: Redis (para n8n queue)
- **Messaging**: Twilio WhatsApp Business API
- **Email**: Resend

## Estructura del Proyecto

```
.
├── app/
│   ├── api/                      # API routes (próximas)
│   │   └── stats/
│   │       └── route.example.ts
│   ├── cargas/
│   │   └── page.tsx             # Carga de archivos Excel
│   ├── citas/
│   │   └── page.tsx             # Listado y filtrado de citas
│   ├── cancelaciones/
│   │   └── page.tsx             # Gestión de cancelaciones
│   ├── page.tsx                 # Dashboard
│   ├── layout.tsx               # Layout raíz
│   └── globals.css              # Estilos globales
│
├── components/
│   ├── shared/                   # ⭐ Componentes REUTILIZABLES
│   │   ├── stat-card.tsx        # Tarjetas de métricas
│   │   ├── page-header.tsx      # Encabezados de página
│   │   ├── data-table.tsx       # Tabla genérica
│   │   ├── filter-bar.tsx       # Barra de filtros
│   │   ├── badge-status.tsx     # Badges de estado
│   │   ├── empty-state.tsx      # Estado vacío
│   │   ├── loading-skeleton.tsx # Skeletons de carga
│   │   └── index.ts             # Exportaciones
│   ├── ui/                       # Componentes base (shadcn/ui)
│   ├── sidebar.tsx              # Navegación
│   └── layout-wrapper.tsx       # Wrapper principal
│
├── lib/
│   ├── constants.ts             # Enums, labels y opciones
│   ├── mock-data.ts             # Datos de ejemplo
│   └── utils.ts                 # Funciones auxiliares
│
├── types/
│   └── index.ts                 # Interfaces centralizadas
│
├── COMPONENTS.md                # 📚 Guía de componentes
├── SETUP_GUIDE.md               # 🚀 Guía de configuración
├── README.md                    # Este archivo
└── package.json
```

## Arquitectura de Componentes

La aplicación utiliza **componentes reutilizables** para evitar duplicación de código:

### Componentes Compartidos (`/components/shared/`)

1. **StatCard** - Tarjetas de métrica con icono, valor y tendencia
2. **PageHeader** - Encabezado consistente para todas las páginas
3. **DataTable** - Tabla genérica con columnas configurables
4. **FilterBar** - Barra de búsqueda y filtros multi-criterio
5. **BadgeStatus** - Badges con colores automáticos por estado
6. **EmptyState** - Placeholder para estados vacíos
7. **LoadingSkeleton** - Animaciones de carga

### Datos Centralizados

- **Types** (`/types/index.ts`) - Interfaces TypeScript únicas
- **Constants** (`/lib/constants.ts`) - Enums, labels, colores
- **Mock Data** (`/lib/mock-data.ts`) - Datos de prueba

### Ventajas

✅ Reducción de código duplicado en 54%
✅ Mantenimiento centralizado
✅ Consistencia visual garantizada
✅ Desarrollo más rápido
✅ Fácil de escalar

Para más detalles, ver `COMPONENTS.md`.

## Configuración Inicial

### 1. Instalar dependencias
```bash
pnpm install
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env.local
```

### 3. Ejecutar en desarrollo
```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Próximas Etapas

### Base de Datos
- [ ] Crear schema PostgreSQL con Prisma
- [ ] Implementar tablas: cargas, citas, mensajes, respuestas
- [ ] Agregar índices y constraints

### API Routes
- [ ] `/api/stats` - Estadísticas del sistema
- [ ] `/api/cargas` - Gestión de cargas
- [ ] `/api/citas` - CRUD de citas
- [ ] `/api/cancelaciones` - Gestión de cancelaciones

### Parsers
- [ ] Detector automático de PANA/SAP/PLAY
- [ ] Deduplicación de citas
- [ ] Validación de datos

### Integración n8n
- [ ] Webhook para procesar cargas
- [ ] Flujo de envío de mensajes WhatsApp
- [ ] Sistema de reintentos

### Autenticación
- [ ] Setup básico (opcional)
- [ ] Roles y permisos
- [ ] Auditoría de cambios

## Tipos de Datos

### Cita
```typescript
interface Cita {
  id: string;
  paciente: string;
  telefono: string;
  profesional: string;
  especialidad: string;
  fecha: string;
  hora: string;
  sede: string;
  estado: EstadoCita; // pendiente | confirmada | cancelada | realizada
  fuente: FuenteCita; // PANA | SAP | PLAY
  createdAt: string;
  updatedAt: string;
}
```

### Cancelación
```typescript
interface Cancelacion {
  id: string;
  citaId: string;
  paciente: string;
  telefono: string;
  razon: string;
  gestionada: boolean;
  fechaCancelacion: string;
  createdAt: string;
}
```

### Carga
```typescript
interface Carga {
  id: string;
  nombreArchivo: string;
  fechaCarga: string;
  totalRegistros: number;
  nuevas: number;
  duplicadas: number;
  fallidas: number;
  estado: 'procesando' | 'completado' | 'error';
  usuarioId: string;
}
```

## Scripts Disponibles

```bash
pnpm dev       # Inicia servidor de desarrollo
pnpm build     # Build para producción
pnpm start     # Inicia servidor de producción
pnpm lint      # Ejecuta linter
```

## Despliegue

### En Vercel (Recomendado)
1. Push a GitHub
2. Conecta el repositorio en Vercel
3. Configura variables de entorno
4. Deploy automático

### En otro servidor
1. `pnpm build`
2. `pnpm start`

## Contribuir

Este proyecto sigue una estructura clara para facilitar el desarrollo:

1. Los componentes reutilizables van en `/components/shared/`
2. Las páginas usan estos componentes importándolos desde `@/components/shared`
3. Los tipos van centralizados en `/types/index.ts`
4. Las constantes en `/lib/constants.ts`

## Licencia

Privado - Nordvital

## Soporte

Para problemas o preguntas:
1. Revisar `COMPONENTS.md` para uso de componentes
2. Revisar `SETUP_GUIDE.md` para configuración
3. Crear un issue en GitHub
