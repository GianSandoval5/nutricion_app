# 📊 Nutrición App - Resumen Visual

## 🎯 ¿Qué hace la app?

```
┌─────────────────────────────────────────┐
│      Usuario ingresa búsqueda           │
│  "1lb brisket and fries" o "2 lbs sal" │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│   App consulta API de Nutrition Ninjas  │
│   Se envía petición HTTP con query      │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│   API retorna información nutricional   │
│   Grasas, carbos, minerales, etc       │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│   App almacena en Zustand store         │
│   Y actualiza la pantalla               │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│   Usuario ve tarjetas con nutrientes    │
│   Información bien organizada           │
└─────────────────────────────────────────┘
```

## 🏗️ Arquitectura en Capas

```
┌─────────────────────────────────┐
│        🎨 PRESENTACIÓN           │
│  (components/nutrition/)         │
│  - NutrientCard                  │
│  - NutritionSearch               │
│  - SearchStateComponent          │
│  - EmptyState                    │
└─────────────┬───────────────────┘
              │
┌─────────────▼───────────────────┐
│      💾 ESTADO GLOBAL            │
│  (store/nutritionStore.ts)       │
│  - nutrients: Nutrient[]         │
│  - loading: SearchState          │
│  - error: ApiError | null        │
│  - searchNutrition()             │
│  - getNutritionItem()            │
└─────────────┬───────────────────┘
              │
┌─────────────▼───────────────────┐
│      🔌 SERVICIOS / APIS         │
│  (services/nutritionService.ts)  │
│  - searchNutrition(query)        │
│  - getNutritionItem(q, qty)      │
│  - checkApiHealth()              │
└─────────────┬───────────────────┘
              │
┌─────────────▼───────────────────┐
│     📊 MODELOS / TIPOS           │
│  (models/nutrition.ts)           │
│  - Nutrient                      │
│  - NutritionQuery                │
│  - SearchState                   │
│  - ApiError                      │
└─────────────────────────────────┘
```

## 📱 Flujo de Pantalla

```
┌─────────────────────────────────┐
│       TAB NAVIGATOR             │
│  [Home]  [Nutrición] ← Aquí     │
└────────────┬────────────────────┘
             │
┌────────────▼────────────────────┐
│    NutritionScreen (explore)    │
├─────────────────────────────────┤
│  [Header: 🥗 Nutrición]         │
│  ─────────────────────────────  │
│  [Búsqueda con Toggle]          │
│  ┌─────────────────────────────┐│
│  │ ◉ Texto Libre ○ Específico ││
│  │ Input: "1lb brisket..."     ││
│  │ [Buscar]                    ││
│  └─────────────────────────────┘│
│  ─────────────────────────────  │
│  [Resultados]                   │
│  ┌─────────────────────────────┐│
│  │ BRISKET                     ││
│  │ ─────────────────────────── ││
│  │ Grasas: 82.9g              ││
│  │ Carbos: 0g                 ││
│  │ Sodio: 217mg               ││
│  │ Calorías: 🔒 Premium       ││
│  │ Proteína: 🔒 Premium       ││
│  └─────────────────────────────┘│
│  ┌─────────────────────────────┐│
│  │ FRIES                       ││
│  │ ─────────────────────────── ││
│  │ Grasas: 14.8g              ││
│  │ Carbos: 41.1g              ││
│  │ Sodio: 212mg               ││
│  │ Calorías: 🔒 Premium       ││
│  │ Proteína: 🔒 Premium       ││
│  └─────────────────────────────┘│
└─────────────────────────────────┘
```

## 🔄 Ciclo de Datos

```
1. USUARIO INTERACTÚA
   ↓
   "Ingresa 'chicken' + '2 lbs'"
   ↓
   
2. COMPONENTE REACCIONA
   ↓
   NutritionSearch.tsx
   → onSearchItem("chicken", "2 lbs")
   ↓
   
3. STORE RECIBE ACCIÓN
   ↓
   useNutritionStore.getNutritionItem()
   → loading = 'loading'
   ↓
   
4. SERVICIO HACE PETICIÓN
   ↓
   NutritionService.getNutritionItem()
   → axios.get('/nutritionitem?query=chicken&quantity=2 lbs')
   ↓
   
5. API RESPONDE
   ↓
   { name: "chicken", calories: 2019.8, ... }
   ↓
   
6. STORE ACTUALIZA
   ↓
   loading = 'success'
   nutrients = [{ name: "chicken", ... }]
   ↓
   
7. COMPONENTES REACCIONAN
   ↓
   NutrientCard muestra resultado
   SearchStateComponent se oculta
   ↓
   
8. USUARIO VE RESULTADO
   ✓ Tarjeta con información nutricional
```

## 📦 Dependencias

```
nutricion_app (root)
├── react: 19.1.0           (Core framework)
├── react-native: 0.81.5    (Mobile framework)
├── expo: ~54.0.23          (Build tools)
├── axios: ^1.6.2           (HTTP client) ← NUEVO
├── zustand: ^4.4.1         (State mgmt) ← NUEVO
├── expo-router: ~6.0.14    (Routing)
├── typescript: ~5.9.2      (Type safety)
└── ... (más)
```

## 🎯 Casos de Uso

### Caso 1: Búsqueda Libre
```
Usuario: "1lb brisket and fries"
↓
Sistema: Busca ambos alimentos
↓
Resultado: Array de 2 nutrientes
↓
UI: Muestra 2 tarjetas
```

### Caso 2: Búsqueda Específica
```
Usuario: query="chicken", quantity="2 lbs"
↓
Sistema: Calcula nutrientes para 2 lbs
↓
Resultado: 1 nutriente
↓
UI: Muestra 1 tarjeta
```

### Caso 3: Error de Conexión
```
Usuario: Busca sin internet
↓
Sistema: Intenta conectar → falla
↓
Resultado: Error "Network error"
↓
UI: Muestra mensaje + botón "Reintentar"
```

## 🔐 Limitaciones de API (Free Tier)

```
┌──────────────────────────────────┐
│      CAMPOS DISPONIBLES ✅       │
├──────────────────────────────────┤
│ • name                           │
│ • serving_size_g                 │
│ • fat_total_g                    │
│ • fat_saturated_g                │
│ • sodium_mg                      │
│ • potassium_mg                   │
│ • cholesterol_mg                 │
│ • carbohydrates_total_g          │
│ • fiber_g                        │
│ • sugar_g                        │
└──────────────────────────────────┘

┌──────────────────────────────────┐
│    CAMPOS BLOQUEADOS 🔒          │
│    (Requieren API Premium)       │
├──────────────────────────────────┤
│ • calories                       │
│ • protein_g                      │
└──────────────────────────────────┘
```

## 🚀 Performance

```
Búsqueda Free Tier:
├─ Network: ~200-400ms
├─ Parsing: ~10-20ms
├─ State Update: ~5-10ms
└─ Total: ~300-500ms

Búsqueda con Mock:
├─ Simulated delay: ~600-800ms
├─ Parsing: ~5ms
├─ State Update: ~5ms
└─ Total: ~610-810ms (para testing realista)
```

## 🎨 Tema de Colores

```
Primario:    #1a73e8 (Azul)
├─ Headers
├─ Botones principales
├─ Links
└─ Destacados

Secundario:  #f5f5f5 (Gris claro)
├─ Backgrounds
└─ Containers

Error:       #c62828 (Rojo)
├─ Mensajes de error
└─ Bordes de error

Premium:     #ff9800 (Naranja)
├─ Indicadores bloqueados
└─ Advertencias

Texto:       #333 (Casi negro)
├─ Contenido principal
└─ Botones
```

## 📊 Estado Global (Zustand)

```
NutritionStore {
  ┌─ nutrients: Nutrient[]
  │   └─ Resultados de búsqueda actuales
  │
  ├─ loading: SearchState
  │   └─ 'idle' | 'loading' | 'success' | 'error'
  │
  ├─ error: ApiError | null
  │   └─ Mensaje de error si existe
  │
  ├─ lastQuery: string
  │   └─ Último query ejecutado
  │
  ├─ apiHealthy: boolean
  │   └─ Salud de la conexión
  │
  ├─ searchNutrition(query)
  │   └─ Búsqueda libre
  │
  ├─ getNutritionItem(query, qty)
  │   └─ Búsqueda específica
  │
  ├─ clearResults()
  │   └─ Limpia nutrientes
  │
  ├─ clearError()
  │   └─ Limpia errores
  │
  └─ checkApiHealth()
      └─ Verifica conectividad
}
```

## 🎬 User Journey

```
1. App Inicia
   ├─ Load Zustand Store
   ├─ Mount NutritionScreen
   └─ Show EmptyState

2. Usuario Ve Pantalla
   ├─ Header: "🥗 Nutrición"
   ├─ Search Bar con toggle
   └─ Empty state con hints

3. Usuario Busca
   ├─ Selecciona modo (Libre/Específico)
   ├─ Ingresa búsqueda
   └─ Presiona botón

4. App Busca
   ├─ Valida input
   ├─ Muestra loading spinner
   └─ Llama servicio

5. API Responde
   ├─ Store recibe datos
   ├─ loading = 'success'
   └─ Componentes actualizan

6. Usuario Ve Resultados
   ├─ Múltiples tarjetas si es búsqueda libre
   ├─ Una tarjeta si es específica
   └─ Toda información formateada

7. Usuario Puede:
   ├─ Hacer otra búsqueda
   ├─ Scrollear para ver más
   ├─ Navegar a otra pantalla
   └─ Reintentar si hay error
```

---

**Resumen:** La app es una herramienta simple pero poderosa para explorar información nutricional de alimentos de forma intuitiva y rápida. 🎉
