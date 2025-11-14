# 📁 Estructura del Proyecto - Guía Rápida

## Screaming Architecture en Acción

```
nutricion_app/
│
├── 🎨 components/
│   ├── nutrition/              ← Componentes específicos de nutrición
│   │   ├── NutrientCard.tsx       (Tarjeta de un nutriente)
│   │   ├── NutritionSearch.tsx    (Búsqueda con toggle)
│   │   ├── SearchStateComponent.tsx (Loading/Error/Estado)
│   │   ├── EmptyState.tsx         (Sin resultados)
│   │   └── index.ts               (Exports)
│   │
│   ├── ui/                     ← Componentes UI genéricos
│   ├── external-link.tsx
│   ├── haptic-tab.tsx
│   └── ...
│
├── 📊 models/
│   └── nutrition.ts            (Tipos: Nutrient, SearchState, ApiError, etc.)
│
├── 🔌 services/
│   ├── nutritionService.ts    (API calls + lógica)
│   └── mockNutritionService.ts (Datos para testing)
│
├── 💾 store/
│   └── nutritionStore.ts      (Zustand store + acciones)
│
├── 🎣 hooks/
│   ├── useNutrition.ts        (Acceso optimizado al store)
│   ├── use-color-scheme.ts
│   └── use-theme-color.ts
│
├── ⚙️ constants/
│   ├── nutrition.ts           (Configuración de API)
│   └── theme.ts
│
├── 📱 app/
│   ├── _layout.tsx            (Root layout)
│   ├── modal.tsx              (Modal de la app)
│   │
│   └── (tabs)/                (Rutas con tabs)
│       ├── _layout.tsx        (Tab navigator)
│       ├── index.tsx          (Home screen)
│       └── explore.tsx        ← PANTALLA PRINCIPAL DE NUTRICIÓN
│
├── 📚 assets/
│   └── images/
│
├── 📄 Archivos principales
│   ├── package.json           (Dependencias)
│   ├── tsconfig.json          (Configuración TypeScript)
│   ├── eslint.config.js       (Linting)
│   ├── app.json               (Configuración Expo)
│   ├── ARCHITECTURE.md        (Documentación completa)
│   ├── README_APP.md          (README de la app)
│   ├── .env.example           (Variables de entorno)
│   └── PROJECT_STRUCTURE.md   (Este archivo)
```

## 🔄 Flujo de Carga de Archivos

```
app/(tabs)/explore.tsx          ← Usuario llega aquí
    ↓
Importa componentes de components/nutrition/
    ↓
Usa useNutritionStore from store/
    ↓
Store llama nutritionService
    ↓
nutritionService usa models/nutrition types
    ↓
Componentes reciben datos y re-renderizan
```

## 📋 Responsabilidad de Cada Carpeta

| Carpeta | Responsabilidad | Contiene |
|---------|-----------------|----------|
| `models/` | Definir formas de datos | Interfaces, Types, Enums |
| `services/` | Lógica externa | HTTP calls, APIs, DB queries |
| `store/` | Estado global | Zustand store, acciones |
| `components/` | UI visual | Componentes React |
| `hooks/` | Lógica reutilizable | Custom hooks |
| `constants/` | Valores fijos | Config, presets, strings |
| `app/` | Rutas | Pages/screens |
| `assets/` | Archivos estáticos | Imágenes, fuentes |

## 🚀 Para Agregar Nueva Funcionalidad

### Ejemplo: Agregar "Guardar Favoritos"

1. **Modelo** (`models/nutrition.ts`)
   ```typescript
   export interface FavoriteFood extends Nutrient {
     savedAt: Date;
     notes?: string;
   }
   ```

2. **Store** (`store/nutritionStore.ts`)
   ```typescript
   favorites: FavoriteFood[];
   addFavorite: (food: Nutrient) => void;
   removeFavorite: (name: string) => void;
   ```

3. **Componente** (`components/nutrition/FavoriteButton.tsx`)
   ```typescript
   const FavoriteButton = ({ nutrient }) => {
     const { addFavorite } = useNutritionStore();
     return <Button onPress={() => addFavorite(nutrient)} />;
   };
   ```

4. **Pantalla** (`app/(tabs)/favorites.tsx`)
   ```typescript
   const FavoritesScreen = () => {
     const { favorites } = useNutritionStore();
     return <FlatList data={favorites} />;
   };
   ```

## 📝 Archivos Importantes

### `models/nutrition.ts`
```typescript
// Define la "lengua" de tu app
export interface Nutrient { ... }
export type SearchState = 'idle' | 'loading' | 'success' | 'error'
```

### `services/nutritionService.ts`
```typescript
// Habla con el mundo exterior
export const NutritionService = {
  async searchNutrition(query) { ... },
  async getNutritionItem(query, qty) { ... }
}
```

### `store/nutritionStore.ts`
```typescript
// Memoria de la app
export const useNutritionStore = create((set) => ({
  nutrients: [],
  searchNutrition: async (query) => { ... }
}))
```

### `app/(tabs)/explore.tsx`
```typescript
// Lo que ve el usuario
export default function NutritionScreen() {
  const { nutrients, loading } = useNutritionStore();
  return <NutritionSearch /> ...
}
```

## 🔍 Debugging Tips

1. **¿Dónde está la lógica?** → `services/`
2. **¿Dónde está el estado?** → `store/`
3. **¿Dónde están los tipos?** → `models/`
4. **¿Dónde está el UI?** → `components/`
5. **¿Dónde está la pantalla?** → `app/`

## 🎯 Convenciones

- **Carpetas singulares**: `models/`, `services/`, `store/`
- **Archivos camelCase**: `nutritionService.ts`, `useNutrition.ts`
- **Componentes PascalCase**: `NutrientCard.tsx`, `SearchStateComponent.tsx`
- **Type Names**: Terminan en interfaz o type
- **Componentes React**: Empiezan con mayúscula

---

La arquitectura "grita" su propósito - puedes saber qué hace algo solo leyendo dónde está ubicado. 🎉
