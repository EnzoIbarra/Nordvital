# Guía de Desarrollo - Estructura y Patrones

## 📋 Checklist para Agregar Nuevas Funcionalidades

### 1. Crear Types (si es necesario)
```typescript
// types/index.ts - Agrega nuevas interfaces
export interface MiNuevoTipo {
  id: string;
  // ...
}

export enum MiNuevoEnum {
  OPCION_1 = 'opcion_1',
  OPCION_2 = 'opcion_2',
}
```

### 2. Agregar Constants (si es necesario)
```typescript
// lib/constants.ts
export const MI_NUEVO_ENUM_LABELS: Record<MiNuevoEnum, string> = {
  [MiNuevoEnum.OPCION_1]: 'Opción 1',
  [MiNuevoEnum.OPCION_2]: 'Opción 2',
};

export const MI_NUEVO_ENUM_COLORS: Record<MiNuevoEnum, string> = {
  [MiNuevoEnum.OPCION_1]: 'bg-blue-50 text-blue-700 border-blue-200',
  [MiNuevoEnum.OPCION_2]: 'bg-green-50 text-green-700 border-green-200',
};
```

### 3. Agregar Mock Data (si es necesario)
```typescript
// lib/mock-data.ts
export const mockMiDato: MiNuevoTipo[] = [
  {
    id: '1',
    // ...
  },
];
```

### 4. Crear Componentes Reutilizables (si aplica)
```typescript
// components/shared/mi-componente.tsx
interface MiComponenteProps {
  // props aquí
}

export function MiComponente({ }: MiComponenteProps) {
  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

### 5. Exportar en Index
```typescript
// components/shared/index.ts
export { MiComponente } from './mi-componente';
```

### 6. Usar en Páginas
```typescript
// app/mi-pagina/page.tsx
'use client';

import { PageHeader, MiComponente } from '@/components/shared';
import { mockMiDato } from '@/lib/mock-data';
import { MiNuevoTipo } from '@/types';

export default function MiPagina() {
  return (
    <LayoutWrapper>
      <PageHeader title="Mi Página" />
      <MiComponente data={mockMiDato} />
    </LayoutWrapper>
  );
}
```

## 🎨 Patrones de Componentes

### Patrón 1: Componente Simple Reutilizable
```typescript
interface SimpleCardProps {
  title: string;
  value: string;
  icon?: LucideIcon;
}

export function SimpleCard({ title, value, icon: Icon }: SimpleCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between">
          <div>
            <p className="text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          {Icon && <Icon className="w-5 h-5 text-primary" />}
        </div>
      </CardContent>
    </Card>
  );
}
```

### Patrón 2: Componente con Datos Genéricos
```typescript
interface GenericListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  emptyMessage?: string;
}

export function GenericList<T extends { id: string }>({
  items,
  renderItem,
  emptyMessage = 'Sin datos',
}: GenericListProps<T>) {
  if (items.length === 0) return <p>{emptyMessage}</p>;
  
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
```

### Patrón 3: Página con Filtros y Tabla
```typescript
'use client';

import { useState, useMemo } from 'react';
import { PageHeader, DataTable, FilterBar, EmptyState } from '@/components/shared';
import { mockData } from '@/lib/mock-data';
import { MiTipo, Filtros } from '@/types';

export default function MiPagina() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filtros>({});

  const filtered = useMemo(() => {
    return mockData.filter((item) => {
      const matchSearch = item.nombre.toLowerCase().includes(search.toLowerCase());
      const matchFilter = !filters.tipo || item.tipo === filters.tipo;
      return matchSearch && matchFilter;
    });
  }, [search, filters]);

  const columns: TableColumn<MiTipo>[] = [
    { key: 'nombre', label: 'Nombre' },
    { key: 'tipo', label: 'Tipo', render: (v) => <BadgeStatus status={v} /> },
  ];

  return (
    <LayoutWrapper>
      <PageHeader title="Mi Página" />
      <FilterBar
        filters={[/* ... */]}
        values={filters as Record<string, string>}
        onFilterChange={(k, v) => setFilters(prev => ({ ...prev, [k]: v }))}
        onReset={() => { setSearch(''); setFilters({}); }}
        onSearchChange={setSearch}
      />
      <Card>
        {filtered.length === 0 ? (
          <EmptyState icon={Inbox} title="Sin datos" description="..." />
        ) : (
          <DataTable columns={columns} data={filtered} />
        )}
      </Card>
    </LayoutWrapper>
  );
}
```

## ✅ Mejores Prácticas

### 1. **Centralizar Tipos**
```typescript
// ❌ MAL - Tipo definido en la página
interface Algo {
  id: string;
}

// ✅ BIEN - Tipo en /types/index.ts
import { Algo } from '@/types';
```

### 2. **Reutilizar Componentes**
```typescript
// ❌ MAL - Crear el mismo componente dos veces
const Dashboard = () => <Card><p>Métrica: 10</p></Card>;
const Page1 = () => <Card><p>Métrica: 20</p></Card>;

// ✅ BIEN - Usar StatCard reutilizable
const Dashboard = () => <StatCard title="Métrica" value={10} />;
const Page1 = () => <StatCard title="Métrica" value={20} />;
```

### 3. **Extender constantes, no copiar valores**
```typescript
// ❌ MAL - Hard-coded strings
const sedes = ['Sede 1', 'Sede 2', 'Sede 3'];

// ✅ BIEN - Usar constantes centralizadas
import { SEDES } from '@/lib/constants';
const filtro = { options: SEDES.map(s => ({ value: s, label: s })) };
```

### 4. **Usar Mock Data de forma coherente**
```typescript
// ❌ MAL - Mock data local
const mockCitas = [{id: '1', nombre: 'Juan'}];

// ✅ BIEN - Importar mock data centralizado
import { mockCitas } from '@/lib/mock-data';
```

### 5. **Props con tipos genéricos cuando aplica**
```typescript
// ❌ MAL - Props específicas por cada tipo
interface CitasTableProps { citas: Cita[] }
interface UserTableProps { users: User[] }

// ✅ BIEN - Componente genérico
interface DataTableProps<T> { data: T[], columns: Column<T>[] }
```

### 6. **Validar antes de renderizar**
```typescript
// ❌ MAL
const datos = data || [];

// ✅ BIEN
if (!data || data.length === 0) {
  return <EmptyState icon={Box} title="Sin datos" />;
}
```

## 📁 Estructura de una Nueva Página

```
app/
└── nueva-pagina/
    └── page.tsx          # Única página (rara vez hay más)

components/
├── shared/
│   └── componente-nuevo.tsx    # Si es reutilizable
└── nueva-pagina/              # Componentes específicos (si los hay)
    └── sub-componente.tsx

types/
└── index.ts               # Agregar interfaz aquí

lib/
├── constants.ts           # Agregar enums/constantes aquí
└── mock-data.ts          # Agregar datos mock aquí
```

## 🔄 Flujo de Desarrollo

1. **Planificar** - ¿Qué necesito? ¿Dónde va? ¿Es reutilizable?
2. **Types First** - Definir interfaces en `/types/index.ts`
3. **Constants** - Enums y labels en `/lib/constants.ts`
4. **Mock Data** - Datos de prueba en `/lib/mock-data.ts`
5. **Components** - Componentes reutilizables en `/components/shared/`
6. **Pages** - La página usando los componentes
7. **Test** - Verificar con datos mock

## ⚠️ Antipatrones a Evitar

❌ **Tipos en múltiples lugares**
```typescript
// En página 1
interface User { id: string; }
// En página 2
interface Usuario { id: string; }
// Mejor: Un único User en /types/index.ts
```

❌ **Código duplicado entre páginas**
```typescript
// Misma tabla en 3 páginas
// Mejor: Extraer a componente reutilizable
```

❌ **Props innecesariamente complejas**
```typescript
// Pasar 10 props
// Mejor: Agrupar en objetos o usar context

❌ **Hardcoding valores**
```typescript
const estados = ['pendiente', 'confirmada', 'cancelada'];
// Mejor: Importar de constants
```

❌ **Mezclar estilos**
```typescript
// Algunos colores en Tailwind, otros hard-coded
// Mejor: Usar tokens CSS centralizados

❌ **Componentes gigantes**
```typescript
// Page con 500+ líneas
// Mejor: Dividir en sub-componentes
```

## 🚀 Performance Tips

1. **Usar `useMemo` para filtros complejos**
   ```typescript
   const filtered = useMemo(() => applyFilters(data), [data, filters]);
   ```

2. **Lazy load cuando sea posible**
   ```typescript
   const Component = lazy(() => import('./Component'));
   ```

3. **Evitar re-renders innecesarios**
   ```typescript
   // Usar componentes sin estado cuando sea posible
   export function StatCard({ title, value }: StatCardProps) {
     // No hay useState, no hay re-renders
   }
   ```

4. **Memoizar componentes si se usan en listas**
   ```typescript
   export const CartItem = memo(function CartItem({ item }) {
     return <div>{item.name}</div>;
   });
   ```

## 📚 Recursos

- [Guía de Componentes](./COMPONENTS.md)
- [Guía de Setup](./SETUP_GUIDE.md)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
