# Guía de Componentes Reutilizables

## Estructura de Carpetas

```
components/
├── shared/           # Componentes reutilizables genéricos
│   ├── stat-card.tsx
│   ├── page-header.tsx
│   ├── badge-status.tsx
│   ├── data-table.tsx
│   ├── filter-bar.tsx
│   ├── empty-state.tsx
│   ├── loading-skeleton.tsx
│   └── index.ts
├── ui/              # Componentes base shadcn/ui
├── sidebar.tsx      # Navegación
└── layout-wrapper.tsx # Wrapper principal

lib/
├── constants.ts     # Enums y constantes
├── mock-data.ts     # Datos de ejemplo
└── utils.ts         # Funciones auxiliares

types/
└── index.ts         # Interfaces TypeScript centralizadas
```

## Componentes Compartidos

### 1. **StatCard** - Tarjeta de Métrica
Muestra una métrica con título, valor, icono y tendencia.

```tsx
import { StatCard } from '@/components/shared';
import { Calendar } from 'lucide-react';

<StatCard
  title="Total Citas"
  value={1245}
  icon={Calendar}
  trend={{ value: 12, isPositive: true }}
  subtitle="Vs. mes anterior"
/>
```

**Props:**
- `title: string` - Título de la métrica
- `value: string | number` - Valor a mostrar
- `icon?: LucideIcon` - Icono opcional
- `trend?: { value: number; isPositive: boolean }` - Indicador de tendencia
- `subtitle?: string` - Subtítulo opcional
- `className?: string` - Clases Tailwind personalizadas

### 2. **PageHeader** - Encabezado de Página
Encabezado consistente para todas las páginas.

```tsx
import { PageHeader } from '@/components/shared';
import { Calendar } from 'lucide-react';

<PageHeader
  icon={Calendar}
  title="Citas"
  description="Gestiona y monitorea todas las citas del sistema"
>
  {/* Contenido opcional a la derecha */}
</PageHeader>
```

**Props:**
- `title: string` - Título principal
- `description?: string` - Descripción
- `icon?: LucideIcon` - Icono
- `children?: ReactNode` - Contenido a la derecha

### 3. **BadgeStatus** - Badge de Estado
Muestra un estado con color automático según el tipo.

```tsx
import { BadgeStatus } from '@/components/shared';
import { EstadoCita } from '@/types';

<BadgeStatus status={EstadoCita.CONFIRMADA} type="cita" />
<BadgeStatus status={EstadoMensaje.ENTREGADO} type="mensaje" />
```

**Props:**
- `status: string` - Estado a mostrar
- `type?: 'cita' | 'mensaje' | 'custom'` - Tipo de estado
- `colorMap?: Record<string, string>` - Colores personalizados para 'custom'

### 4. **DataTable** - Tabla Genérica
Tabla reutilizable para mostrar datos con render personalizado.

```tsx
import { DataTable, type TableColumn } from '@/components/shared';
import { Cita } from '@/types';

const columns: TableColumn<Cita>[] = [
  {
    key: 'paciente',
    label: 'Paciente',
    className: 'font-medium',
  },
  {
    key: 'estado',
    label: 'Estado',
    render: (value, item, index) => (
      <BadgeStatus status={value} type="cita" />
    ),
  },
];

<DataTable<Cita>
  columns={columns}
  data={citas}
  onRowClick={(cita) => console.log(cita)}
/>
```

**Props:**
- `columns: TableColumn<T>[]` - Configuración de columnas
- `data: T[]` - Datos a mostrar
- `onRowClick?: (item: T) => void` - Callback de click en fila
- `emptyMessage?: string` - Mensaje cuando no hay datos

### 5. **FilterBar** - Barra de Filtros
Barra con búsqueda y filtros combinables.

```tsx
import { FilterBar, type FilterConfig } from '@/components/shared';

const filterConfigs: FilterConfig[] = [
  {
    key: 'estado',
    type: 'select',
    label: 'Estado',
    options: [
      { value: 'pendiente', label: 'Pendiente' },
      { value: 'confirmada', label: 'Confirmada' },
    ],
  },
  {
    key: 'sede',
    type: 'select',
    label: 'Sede',
    options: SEDES.map((s) => ({ value: s, label: s })),
  },
];

<FilterBar
  filters={filterConfigs}
  values={filters}
  onFilterChange={handleFilterChange}
  onReset={handleReset}
  onSearchChange={setSearch}
  showSearch={true}
/>
```

### 6. **EmptyState** - Estado Vacío
Componente para mostrar cuando no hay datos.

```tsx
import { EmptyState } from '@/components/shared';
import { Inbox } from 'lucide-react';

<EmptyState
  icon={Inbox}
  title="Sin datos"
  description="No hay elementos para mostrar"
  action={{
    label: 'Crear nuevo',
    onClick: () => navigate('/new'),
  }}
/>
```

### 7. **LoadingSkeleton** - Esqueleto de Carga
Animación de carga mientras se obtienen datos.

```tsx
import { LoadingSkeleton, TableLoadingSkeleton } from '@/components/shared';

<LoadingSkeleton count={5} />
<TableLoadingSkeleton rows={3} />
```

## Tipos Centralizados

Todos los tipos están en `/types/index.ts`:

```tsx
export enum EstadoCita {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  CANCELADA = 'cancelada',
  REALIZADA = 'realizada',
}

export interface Cita {
  id: string;
  paciente: string;
  telefono: string;
  profesional: string;
  // ...
}
```

## Constantes Reutilizables

En `/lib/constants.ts`:

```tsx
export const ESTADO_CITA_LABELS: Record<EstadoCita, string> = { ... }
export const ESTADO_CITA_COLORS: Record<EstadoCita, string> = { ... }
export const FUENTES_CITA = [ ... ]
export const SEDES = [ ... ]
```

## Datos Mock

En `/lib/mock-data.ts`:

```tsx
export const mockCitas: Cita[] = [ ... ]
export const mockCancelaciones: Cancelacion[] = [ ... ]
export const mockCargas: Carga[] = [ ... ]
export const mockEstadisticas: EstadisticasGenerales = { ... }
```

## Patrones de Uso

### Patrón 1: Página con Tabla
```tsx
'use client';
import { PageHeader, DataTable, FilterBar } from '@/components/shared';
import { mockCitas } from '@/lib/mock-data';
import { Cita } from '@/types';

export default function Page() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  
  const filtered = mockCitas.filter(...);
  
  return (
    <LayoutWrapper>
      <PageHeader title="..." />
      <FilterBar {...} />
      <DataTable columns={columns} data={filtered} />
    </LayoutWrapper>
  );
}
```

### Patrón 2: Dashboard con Tarjetas
```tsx
'use client';
import { StatCard, PageHeader } from '@/components/shared';

export default function Dashboard() {
  return (
    <LayoutWrapper>
      <PageHeader title="Dashboard" />
      <div className="grid gap-4 md:grid-cols-5">
        {stats.map(stat => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>
    </LayoutWrapper>
  );
}
```

## Beneficios de Esta Estructura

✅ **DRY (Don't Repeat Yourself)** - Un componente, muchos usos
✅ **Tipos centralizados** - Menos errores y mejor autocompletado
✅ **Fácil de mantener** - Cambios en un solo lugar
✅ **Consistencia visual** - Mismo estilo en toda la app
✅ **Rápido de desarrollar** - Componentes listos para usar
✅ **Escalable** - Fácil de agregar nuevos componentes

## Próximas Mejoras

- [ ] Componentes para formularios reutilizables
- [ ] Paginación genérica para tablas grandes
- [ ] Componente de Modal genérico
- [ ] Componente de Confirmación de eliminación
- [ ] Sistema de notificaciones/toasts centralizado
