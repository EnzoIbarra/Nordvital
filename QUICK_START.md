# ⚡ Quick Start - 5 Minutos

## 1️⃣ Instalar
```bash
pnpm install
pnpm dev
```
Abre http://localhost:3000 ✅

---

## 2️⃣ Entender la Estructura

```
types/index.ts           ← Tipos únicos
  ↓
lib/constants.ts         ← Enums y labels
lib/mock-data.ts         ← Datos de prueba
  ↓
components/shared/       ← Componentes reutilizables
  ↓
app/*/page.tsx          ← Páginas que usan componentes
```

**Clave:** Todo viene de un solo lugar, cambios centralizados.

---

## 3️⃣ Componentes Disponibles

### StatCard - Tarjeta de Métrica
```tsx
import { StatCard } from '@/components/shared';

<StatCard
  title="Total Citas"
  value={1245}
  icon={Calendar}
  trend={{ value: 12, isPositive: true }}
/>
```

### PageHeader - Encabezado
```tsx
import { PageHeader } from '@/components/shared';

<PageHeader
  title="Citas"
  description="Gestiona todas las citas"
  icon={Calendar}
/>
```

### DataTable - Tabla Genérica
```tsx
import { DataTable, type TableColumn } from '@/components/shared';

const columns: TableColumn<Cita>[] = [
  { key: 'paciente', label: 'Paciente' },
  { key: 'estado', label: 'Estado', render: (v) => <Badge>{v}</Badge> },
];

<DataTable columns={columns} data={citas} />
```

### FilterBar - Filtros
```tsx
import { FilterBar, type FilterConfig } from '@/components/shared';

const filters: FilterConfig[] = [
  { key: 'estado', type: 'select', label: 'Estado', options: [...] },
];

<FilterBar
  filters={filters}
  values={values}
  onFilterChange={handleChange}
  onReset={handleReset}
  onSearchChange={setSearch}
/>
```

### BadgeStatus - Estado
```tsx
import { BadgeStatus } from '@/components/shared';

<BadgeStatus status={EstadoCita.CONFIRMADA} type="cita" />
```

### EmptyState - Sin Datos
```tsx
import { EmptyState } from '@/components/shared';

<EmptyState
  icon={Inbox}
  title="Sin citas"
  description="No hay citas para mostrar"
/>
```

---

## 4️⃣ Datos y Tipos

### Importar Tipos
```tsx
import { Cita, EstadoCita, Cancelacion, Carga } from '@/types';
```

### Importar Mock Data
```tsx
import { mockCitas, mockCancelaciones, mockCargas, mockEstadisticas } from '@/lib/mock-data';
```

### Importar Constantes
```tsx
import { ESTADO_CITA_LABELS, FUENTES_CITA, SEDES } from '@/lib/constants';
```

---

## 5️⃣ Crear una Nueva Página

### Template Mínimo
```tsx
'use client';

import { LayoutWrapper } from '@/components/layout-wrapper';
import { PageHeader, DataTable } from '@/components/shared';
import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';
import { mockCitas } from '@/lib/mock-data';
import { Cita } from '@/types';
import { type TableColumn } from '@/components/shared';

export default function MiPagina() {
  const columns: TableColumn<Cita>[] = [
    { key: 'paciente', label: 'Paciente' },
    { key: 'estado', label: 'Estado' },
  ];

  return (
    <LayoutWrapper>
      <div className="p-8">
        <PageHeader icon={Calendar} title="Mi Página" />
        
        <Card>
          <div className="p-6">
            <DataTable columns={columns} data={mockCitas} />
          </div>
        </Card>
      </div>
    </LayoutWrapper>
  );
}
```

### Con Filtros
```tsx
'use client';

import { useState, useMemo } from 'react';
import { FilterBar, DataTable, EmptyState } from '@/components/shared';

export default function MiPagina() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});

  const filtered = useMemo(() => {
    return mockCitas.filter(cita => 
      cita.paciente.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <LayoutWrapper>
      <div className="p-8">
        <FilterBar
          filters={[...]}
          values={filters}
          onFilterChange={(k, v) => setFilters(p => ({ ...p, [k]: v }))}
          onReset={() => { setSearch(''); setFilters({}); }}
          onSearchChange={setSearch}
        />
        
        {filtered.length === 0 ? (
          <EmptyState icon={Inbox} title="Sin datos" description="..." />
        ) : (
          <DataTable columns={columns} data={filtered} />
        )}
      </div>
    </LayoutWrapper>
  );
}
```

---

## 6️⃣ Agregar Navegación

En `lib/constants.ts`:
```typescript
export const NAVIGATION_ITEMS = [
  { href: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/mi-pagina', label: 'Mi Página', icon: 'MyIcon' },
  // ...
];
```

En `components/sidebar.tsx`, ya está listos los imports de iconos.

---

## 7️⃣ Cambios Comunes

### Cambiar Colores
```typescript
// En lib/constants.ts
export const ESTADO_CITA_COLORS = {
  [EstadoCita.CONFIRMADA]: 'bg-green-50 text-green-700 border-green-200',
  // ...
};
```

### Agregar un Enum
```typescript
// En types/index.ts
export enum NuevoEstado {
  OPCION_1 = 'opcion_1',
  OPCION_2 = 'opcion_2',
}

// En lib/constants.ts
export const NUEVO_ESTADO_LABELS = {
  [NuevoEstado.OPCION_1]: 'Opción 1',
  [NuevoEstado.OPCION_2]: 'Opción 2',
};
```

### Agregar una Interfaz
```typescript
// En types/index.ts
export interface MiTipo {
  id: string;
  nombre: string;
  estado: NuevoEstado;
}

// En lib/mock-data.ts
export const mockMiTipo: MiTipo[] = [
  { id: '1', nombre: 'Item 1', estado: NuevoEstado.OPCION_1 },
];
```

---

## 8️⃣ Debugging

### Componente no aparece
```typescript
// ✓ Verificar que está en components/shared/index.ts
export { MiComponente } from './mi-componente';

// ✓ Verificar que importas correctamente
import { MiComponente } from '@/components/shared';
```

### Tipos no se reconocen
```typescript
// ✓ Verificar que está en types/index.ts
export interface MiTipo { ... }

// ✓ Reinicia servidor
// Ctrl+C, pnpm dev
```

### Estilos no aplican
```tsx
// ✓ Usa clases Tailwind válidas
className="text-lg font-bold text-primary"

// ✓ No uses inline styles
// style={{ color: 'blue' }}  ← MAL

// ✓ Reinicia servidor
// Ctrl+C, pnpm dev
```

---

## 9️⃣ Archivos que Necesitas Editar

### Para agregar una página
1. Crear `app/mi-pagina/page.tsx`
2. Agregar a `NAVIGATION_ITEMS` en `lib/constants.ts`

### Para agregar un componente reutilizable
1. Crear `components/shared/mi-componente.tsx`
2. Exportar en `components/shared/index.ts`
3. Importar en páginas que lo necesitan

### Para centralizar datos
1. Agregar tipos en `types/index.ts`
2. Agregar constantes en `lib/constants.ts`
3. Agregar mock en `lib/mock-data.ts`

---

## 🔟 Recursos Rápidos

| Necesito... | Dónde está | Archivo |
|------------|-----------|---------|
| Tipos | Interfaces | `/types/index.ts` |
| Colores | Enums de colores | `/lib/constants.ts` |
| Labels | Traducción de valores | `/lib/constants.ts` |
| Datos de prueba | Mock data | `/lib/mock-data.ts` |
| Componentes | Reutilizables | `/components/shared/` |
| Estilos base | shadcn/ui | `/components/ui/` |
| Navegación | Sidebar | `/components/sidebar.tsx` |
| Layout | Wrapper | `/components/layout-wrapper.tsx` |

---

## 📚 Documentación Completa

Para más detalles, ver:
- **README.md** - Descripción del proyecto
- **COMPONENTS.md** - Guía detallada de componentes
- **GUIDELINES.md** - Patrones y mejores prácticas
- **DEVELOPER_CHECKLIST.md** - Checklist para desarrollo
- **PROJECT_STRUCTURE.md** - Estructura visual del proyecto

---

## ✅ Checklist de Setup

- [ ] `pnpm install` ✓
- [ ] `pnpm dev` en localhost:3000 ✓
- [ ] Páginas cargan: Dashboard, Cargas, Citas, Cancelaciones
- [ ] Filtros funcionan en Citas
- [ ] Datos se ven correctamente
- [ ] Navegación en sidebar funciona

¡Todo listo! 🚀

**Siguiente paso:** Revisar `COMPONENTS.md` para conocer todos los componentes disponibles.
