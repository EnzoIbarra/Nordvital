# Estructura del Proyecto - Mapa Visual

## 🗂️ Árbol Completo del Proyecto

```
nordvital-admin/
│
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 next.config.mjs
├── 📄 tailwind.config.ts
├── 📄 .gitignore
│
├── 📚 DOCUMENTACIÓN
│   ├── README.md                    ← Empieza aquí
│   ├── COMPONENTS.md                ← Guía de componentes
│   ├── GUIDELINES.md                ← Guía de desarrollo
│   ├── SETUP_GUIDE.md               ← Configuración
│   ├── REFACTORING_SUMMARY.md       ← Cambios realizados
│   └── PROJECT_STRUCTURE.md         ← Este archivo
│
├── 📂 app/                          ← Next.js App Router
│   ├── layout.tsx                   ← Layout raíz
│   ├── globals.css                  ← Estilos globales + tema
│   ├── page.tsx                     ← Dashboard (/)
│   │
│   ├── 📂 cargas/                   ← Cargas de Excel
│   │   └── page.tsx                 ← Página de cargas
│   │
│   ├── 📂 citas/                    ← Listado de citas
│   │   └── page.tsx                 ← Página de citas con filtros
│   │
│   ├── 📂 cancelaciones/            ← Gestión de cancelaciones
│   │   └── page.tsx                 ← Página de cancelaciones
│   │
│   └── 📂 api/                      ← API Routes (próximas)
│       ├── stats/
│       │   └── route.example.ts     ← Ejemplo de endpoint
│       ├── cargas/
│       ├── citas/
│       └── cancelaciones/
│
├── 📂 components/
│   ├── 📂 shared/                   ⭐ COMPONENTES REUTILIZABLES
│   │   ├── stat-card.tsx            ← Tarjetas de métrica
│   │   ├── page-header.tsx          ← Encabezados de página
│   │   ├── data-table.tsx           ← Tabla genérica
│   │   ├── filter-bar.tsx           ← Barra de filtros
│   │   ├── badge-status.tsx         ← Badges de estado
│   │   ├── empty-state.tsx          ← Estado vacío
│   │   ├── loading-skeleton.tsx     ← Skeletons de carga
│   │   └── index.ts                 ← Exportaciones limpias
│   │
│   ├── 📂 ui/                       ← shadcn/ui Components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── badge.tsx
│   │   ├── table.tsx
│   │   └── ... (otros componentes base)
│   │
│   ├── sidebar.tsx                  ← Navegación principal
│   └── layout-wrapper.tsx           ← Wrapper con sidebar
│
├── 📂 lib/
│   ├── constants.ts                 ← Enums, labels, colores
│   ├── mock-data.ts                 ← Datos de prueba
│   └── utils.ts                     ← Funciones auxiliares
│
├── 📂 types/
│   └── index.ts                     ← Interfaces centralizadas
│
├── 📂 hooks/                        ← React Hooks
│   └── use-mobile.tsx
│
└── 📂 public/                       ← Assets estáticos
    └── ... (imágenes, iconos, etc)
```

## 🔗 Flujo de Dependencias

```
┌─────────────────────────────────────────────────────┐
│                   TIPOS CENTRALES                    │
│                  types/index.ts                      │
│  (Cita, Cancelacion, Carga, Enums)                  │
└──────────────────────────┬──────────────────────────┘
                           │
         ┌─────────────────┼─────────────────┐
         │                 │                 │
         ▼                 ▼                 ▼
┌───────────────┐  ┌──────────────┐  ┌──────────────┐
│ lib/constants │  │lib/mock-data │  │   COMPONENTES │
│   (Labels)    │  │   (Mock)     │  │    (UI)       │
└───────────────┘  └──────────────┘  └──────────────┘
         │                 │                 │
         └─────────────────┼─────────────────┘
                           │
         ┌─────────────────┴─────────────────┐
         │                                   │
         ▼                                   ▼
┌──────────────────────┐          ┌──────────────────┐
│  components/shared/  │          │ components/ui/   │
│  (Reutilizables)     │          │ (shadcn base)    │
└──────────────────────┘          └──────────────────┘
         │                                   │
         └──────────────┬────────────────────┘
                        │
         ┌──────────────┴──────────────┐
         │                             │
         ▼                             ▼
┌─────────────────┐          ┌──────────────────┐
│  app/*/page.tsx │          │ layout-wrapper.tsx
│  (Páginas)      │          │ sidebar.tsx      │
└─────────────────┘          └──────────────────┘
         │                             │
         └──────────────┬──────────────┘
                        │
                        ▼
                  ┌───────────────┐
                  │  Layout.tsx   │
                  │  (Layout raíz)│
                  └───────────────┘
```

## 📊 Matriz de Componentes

| Componente | Dashboard | Cargas | Citas | Cancelaciones |
|------------|:---------:|:------:|:-----:|:-------------:|
| StatCard | ✅ (5x) | - | - | - |
| PageHeader | ✅ | ✅ | ✅ | ✅ |
| DataTable | - | ✅ | ✅ | ✅ (2x) |
| FilterBar | - | - | ✅ | - |
| BadgeStatus | - | ✅ | ✅ | ✅ |
| EmptyState | - | ✅ | ✅ | ✅ |
| LoadingSkeleton | - | - | - | - |
| Card (ui) | ✅ | ✅ | ✅ | ✅ |
| Button (ui) | ✅ | ✅ | - | ✅ |
| Input (ui) | - | - | - | - |

## 🎨 Flujo de Datos

### Página de Citas - Ejemplo Completo

```
┌────────────────────────────┐
│   app/citas/page.tsx       │
│ (Component raíz)           │
└──────────────┬─────────────┘
               │
               │ 1. Importa tipos
               ▼
┌────────────────────────────┐
│   types/index.ts           │
│ (Interface Cita)           │
└────────────────────────────┘
               │
               │ 2. Importa datos mock
               ▼
┌────────────────────────────┐
│   lib/mock-data.ts         │
│ (mockCitas)                │
└────────────────────────────┘
               │
               │ 3. Importa componentes
               ▼
┌────────────────────────────┐
│   components/shared/       │
│ ├── page-header.tsx        │
│ ├── filter-bar.tsx         │
│ ├── data-table.tsx         │
│ ├── badge-status.tsx       │
│ └── empty-state.tsx        │
└────────────────────────────┘
               │
               │ 4. Renderiza
               ▼
┌────────────────────────────┐
│   Página Completa          │
│   (Citas con filtros)      │
└────────────────────────────┘
```

### Proceso de Filtrado

```
Estado Inicial:
├── search = ''
├── filters = {}
└── mockCitas = [Cita[], ...]

Usuario filtra:
├── setSearch('Juan')
└── setFilters({ estado: 'confirmada' })

useMemo() calcula:
├── Filtra por búsqueda
├── Filtra por estado
└── Retorna citas filtradas

Renderiza:
├── FilterBar (muestra filtros actuales)
├── DataTable (muestra resultados)
└── Activo si hay datos, EmptyState si no
```

## 🔄 Ciclo de Vida de una Página

```
1. Usuario navega a /citas
   │
   ▼
2. NextJS carga app/citas/page.tsx
   │
   ▼
3. Componente importa:
   ├── mockCitas (data)
   ├── Cita type (tipos)
   ├── FUENTES_CITA (constantes)
   └── Componentes shared (UI)
   │
   ▼
4. useState para search y filters
   │
   ▼
5. useMemo filtra mockCitas
   │
   ▼
6. Renderiza:
   ├── PageHeader
   ├── FilterBar
   ├── Si hay datos: DataTable
   └── Si no: EmptyState
   │
   ▼
7. Usuario interactúa:
   ├── Escribe en búsqueda → setSearch()
   ├── Selecciona filtro → setFilters()
   ├── useMemo se recalcula
   └── DataTable se actualiza (re-render)
```

## 📦 Importación Típica en Páginas

```typescript
// Todas las páginas siguen este patrón

'use client';

// 1. UI base (Next.js, React)
import { useState, useMemo } from 'react';

// 2. Componentes shadcn/ui
import { Card } from '@/components/ui/card';

// 3. Layout
import { LayoutWrapper } from '@/components/layout-wrapper';

// 4. Componentes reutilizables
import {
  PageHeader,
  DataTable,
  FilterBar,
  EmptyState,
  type TableColumn,
  type FilterConfig,
} from '@/components/shared';

// 5. Iconos
import { Calendar } from 'lucide-react';

// 6. Datos mock
import { mockCitas } from '@/lib/mock-data';

// 7. Tipos
import { Cita, FiltrosCitas } from '@/types';

// 8. Constantes
import { FUENTES_CITA, SEDES } from '@/lib/constants';

export default function Page() {
  // Lógica del componente
}
```

## 🎯 Puntos de Extensión

Para agregar nuevas funcionalidades:

### 1. Nuevo Componente Reutilizable
```
Crear: components/shared/mi-componente.tsx
Exportar en: components/shared/index.ts
```

### 2. Nuevo Tipo
```
Agregar en: types/index.ts
```

### 3. Nuevas Constantes
```
Agregar en: lib/constants.ts
```

### 4. Nuevos Mock Data
```
Agregar en: lib/mock-data.ts
```

### 5. Nueva Página
```
Crear: app/mi-pagina/page.tsx
Agregar a: components/sidebar.tsx (navegación)
```

## 🔍 Patrones de Búsqueda

**Para encontrar:**
- ❓ ¿Dónde están los tipos? → `/types/index.ts`
- ❓ ¿Dónde están los colores? → `/lib/constants.ts` (`ESTADO_CITA_COLORS`)
- ❓ ¿Dónde está la tabla? → `/components/shared/data-table.tsx`
- ❓ ¿Dónde están los datos de prueba? → `/lib/mock-data.ts`
- ❓ ¿Dónde está la navegación? → `/components/sidebar.tsx`
- ❓ ¿Dónde está el tema? → `/app/globals.css`

## 📈 Escalabilidad

### Fase 1: Estado Actual ✅
- 4 páginas principales
- 7 componentes reutilizables
- Datos mock

### Fase 2: Agregar API
```
app/
└── api/
    ├── stats/route.ts
    ├── cargas/route.ts
    ├── citas/route.ts
    └── cancelaciones/route.ts
```

### Fase 3: Agregar Más Páginas
```
app/
├── usuarios/page.tsx
├── reportes/page.tsx
├── configuracion/page.tsx
└── audit-log/page.tsx
```

### Fase 4: Agregar Más Componentes
```
components/shared/
├── modal.tsx
├── form-field.tsx
├── toast.tsx
├── dropdown-menu.tsx
└── pagination.tsx
```

---

**Nota:** Esta estructura es escalable. Cada nueva característica se integra sin afectar el código existente.
