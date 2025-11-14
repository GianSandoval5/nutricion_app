# Nutrición App - React Native

Una aplicación React Native para buscar información nutricional de alimentos usando la API de Nutrition Ninjas.

## 🏗️ Arquitectura - Screaming Architecture

La estructura del proyecto "grita" su intención en cada carpeta:

```
nutricion_app/
├── models/              ← Tipos y interfaces de datos
│   └── nutrition.ts     (Nutrient, NutritionQuery, SearchState, etc.)
│
├── services/            ← Lógica de comunicación con APIs
│   └── nutritionService.ts (NutritionService para Ninjas API)
│
├── store/               ← Gestión de estado global (Zustand)
│   └── nutritionStore.ts (useNutritionStore - acciones y estado)
│
├── components/
│   ├── nutrition/       ← Componentes específicos de nutrición
│   │   ├── NutrientCard.tsx (Mostrar nutriente individual)
│   │   ├── NutritionSearch.tsx (Búsqueda)
│   │   ├── SearchStateComponent.tsx (Loading/Error)
│   │   ├── EmptyState.tsx (Sin resultados)
│   │   └── index.ts (Exports)
│   └── [otros...]       ← Componentes UI genéricos
│
├── hooks/               ← Custom hooks
│   ├── useNutrition.ts  (Acceso optimizado al store)
│   └── [otros...]
│
└── app/
    └── (tabs)/
        ├── explore.tsx  ← Pantalla principal de nutrición
        └── [otros...]
```

### Principios de Screaming Architecture

1. **Nombres Claros**: Las carpetas describen exactamente qué contienen
   - `models/` → tipos de datos
   - `services/` → APIs y lógica externa
   - `store/` → estado global
   - `components/nutrition/` → componentes de nutrición

2. **Separación de Responsabilidades**:
   - `models/` ← Estructura de datos
   - `services/` ← Obtener datos
   - `store/` ← Manejar estado
   - `components/` ← Mostrar datos

3. **Fácil de Navegar**: Puedes saber qué hace algo solo por dónde está

## 🔧 Tecnologías

- **React Native** - Framework para apps móviles
- **Expo** - Tooling y servicio de hosting
- **Zustand** - Gestión de estado ligera y simple
- **Axios** - Cliente HTTP
- **TypeScript** - Type safety

## 📡 API - Nutrition Ninjas

### Endpoints disponibles

1. **GET /v1/nutrition** - Búsqueda libre de texto
   ```
   query: "1lb brisket and fries"
   → Retorna array de nutrientes
   ```

2. **GET /v1/nutritionitem** - Alimento específico con cantidad
   ```
   query: "chicken"
   quantity: "2 lbs"
   → Retorna un nutriente
   ```

### Limitaciones (API Key sin Premium)

❌ Bloqueado:
- `calories` - Requerido para cálculos de energía
- `protein_g` - Información de proteína

✅ Disponible:
- `name`, `serving_size_g`, `fat_total_g`, `fat_saturated_g`
- `sodium_mg`, `potassium_mg`, `cholesterol_mg`
- `carbohydrates_total_g`, `fiber_g`, `sugar_g`

## 🚀 Flujo de Datos

```
Usuario escribe búsqueda
    ↓
NutritionSearch (componente)
    ↓
useNutritionStore.searchNutrition() [acción]
    ↓
NutritionService.searchNutrition() [servicio HTTP]
    ↓
API de Ninjas
    ↓
Respuesta → store (Zustand)
    ↓
Componente reacciona → NutrientCard muestra datos
```

## 💾 Estado Global (Zustand Store)

```typescript
interface NutritionStoreState {
  // Estado
  nutrients: Nutrient[]        // Resultados de búsqueda
  loading: SearchState         // 'idle' | 'loading' | 'success' | 'error'
  error: ApiError | null       // Errores
  lastQuery: string            // Última búsqueda
  apiHealthy: boolean          // Salud de API

  // Acciones
  searchNutrition(query)       // Búsqueda libre
  getNutritionItem(query, qty) // Búsqueda con cantidad
  clearResults()               // Limpiar resultados
  clearError()                 // Limpiar errores
  checkApiHealth()             // Verificar API
}
```

## 🎨 Componentes

### NutritionSearch
- Toggle entre "Texto Libre" y "Alimento Específico"
- Inputs para query y cantidad
- Validación básica
- Loading state

### NutrientCard
- Muestra información completa de un nutriente
- Agrupa información por categoría (Calorías, Grasas, etc.)
- Indica campos premium bloqueados (🔒)
- Formato de números con decimales

### SearchStateComponent
- Muestra loading spinner
- Muestra errores con opción de reintentar
- Hints útiles según el tipo de error

### EmptyState
- Bienvenida inicial o sin resultados
- Lista de características
- Motivación para usar la app

## 📱 Pantallas

### NutritionScreen (`app/(tabs)/explore.tsx`)
- ScrollView con toda la UI
- Integra todos los componentes
- Maneja el estado global desde Zustand
- Limpia resultados al desmontar

## 🛠️ Instalación y Setup

```bash
# Instalar dependencias
npm install
# o
yarn install

# Ejecutar en desarrollo
npm start

# Seleccionar plataforma:
# - Presionar 'a' para Android
# - Presionar 'i' para iOS
# - Presionar 'w' para Web
```

## 🔐 Configuración de API Key

**IMPORTANTE**: El API Key está en el código por demostración.

En producción, usar variables de entorno:

```bash
# .env
EXPO_PUBLIC_NUTRITION_API_KEY=tu_api_key_aqui
```

Luego en `nutritionService.ts`:

```typescript
const API_KEY = process.env.EXPO_PUBLIC_NUTRITION_API_KEY!;
```

## 📝 Ejemplos de Búsqueda

### Texto Libre
```
"1lb brisket and fries"
"2 eggs with toast and butter"
"chicken breast, brown rice, broccoli"
```

### Alimento Específico
```
Query: "chicken"
Cantidad: "2 lbs"

Query: "apple"
Cantidad: "100g"

Query: "salmon"
Cantidad: "1 fillet"
```

## 🐛 Manejo de Errores

- **Errores de conexión**: Mensaje claro + botón de reintentar
- **Query vacío**: Validación antes de buscar
- **API inactiva**: Health check automático
- **Respuestas vacías**: EmptyState descriptivo

## 🎯 Características Futuras

- [ ] Historial de búsquedas
- [ ] Guardar alimentos favoritos
- [ ] Gráficos de distribución nutricional (pie charts)
- [ ] Comparador de alimentos
- [ ] Planes de comidas
- [ ] Integración con Fitbit/Health App
- [ ] Modo offline (caché)
- [ ] Búsqueda por código de barras

## 📄 Licencia

MIT
