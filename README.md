# 🥗 Nutrición App
Una aplicación React Native moderna para buscar información nutricional de alimentos usando la API de Nutrition Ninjas.

**Autor:** `GianSandoval5`  
Repositorio: `https://github.com/GianSandoval5/nutricion_app`

## ✨ Características

- 🔍 **Búsqueda Libre**: Ingresa múltiples alimentos ("1lb brisket and fries")
- 🎯 **Búsqueda Específica**: Busca un alimento con cantidad exacta ("2 lbs chicken")
- 📊 **Información Detallada**: Calorías, proteína, grasas, carbohidratos, minerales
- ⚠️ **Indicadores Premium**: Muestra claramente qué datos necesitan API premium
- 🎨 **Diseño Limpio**: Interfaz intuitiva y fácil de usar
- 💾 **Estado Global**: Gestión eficiente con Zustand
- 🏗️ **Screaming Architecture**: Código autodocumentado y fácil de mantener

## 🚀 Inicio Rápido

### Instalación

```bash
# Instalar dependencias
npm install
# o
yarn install
```

### Ejecutar la app

```bash
npm start
```

Luego selecciona la plataforma:
- **a** - Android Emulator
- **i** - iOS Simulator
- **w** - Web Browser

## 📋 Requisitos

- Node.js 18+
- npm o yarn
- Expo CLI (opcional, pero recomendado)

## 🔧 Tecnologías

| Tecnología | Propósito |
|-----------|-----------|
| React Native | Framework móvil |
| Expo | Tooling y deployment |
| TypeScript | Type safety |
| Zustand | Estado global |
| Axios | Cliente HTTP |

## 📐 Arquitectura

La app sigue **Screaming Architecture** - la estructura del código describe su propósito:

```
models/         → Tipos de datos (Nutrient, SearchState, etc.)
services/       → APIs y lógica externa (NutritionService)
store/          → Estado global (useNutritionStore)
components/nutrition/ → Componentes específicos
hooks/          → Custom hooks (useNutrition)
```

Ver `ARCHITECTURE.md` para detalles completos.

## 🌐 API - Nutrition Ninjas

Esta app usa [api-ninjas.com/nutrition](https://api-ninjas.com)

### Limitaciones (Free Tier)

✅ Disponible:
- Información de grasas, carbohidratos, minerales
- Búsqueda libre y por alimento específico

🔒 Bloqueado (Premium):
- Calorías
- Proteína

## 💡 Ejemplos de Búsqueda

### Texto Libre
```
"1lb brisket and fries"
"2 eggs with toast and butter"
"chicken breast, brown rice, and broccoli"
```

### Alimento Específico
```
Alimento: chicken     | Cantidad: 2 lbs
Alimento: apple       | Cantidad: 100g
Alimento: salmon      | Cantidad: 1 fillet
```

## 📱 Estructura de Pantallas

```
TabNavigator
├── HomeScreen (index.tsx)
└── NutritionScreen (explore.tsx) ← Búsqueda y resultados
    ├── NutritionSearch
    ├── SearchStateComponent
    ├── EmptyState
    └── NutrientCard (repetido por cada resultado)
```

## 🎯 Flujo de Datos

```
Usuario escribe → NutritionSearch
              ↓
         useNutritionStore
              ↓
      NutritionService (HTTP)
              ↓
         Nutrition API
              ↓
        Store actualiza ← Componentes reaccionan
```

## 🛠️ Desarrollo

### Ejecutar con datos Mock

Para desarrollo sin hacer requests reales a la API:

1. En `services/nutritionService.ts`, comenta el import real
2. Descomenta el import de `mockNutritionService.ts`
3. Usa los datos mock para testing

### Agregar nueva funcionalidad

1. **Agregar modelo**: `models/nutrition.ts`
2. **Agregar lógica**: `services/nutritionService.ts`
3. **Agregar estado**: `store/nutritionStore.ts`
4. **Crear UI**: `components/nutrition/NuevoComponente.tsx`

## 📝 Configuración de API Key

Por seguridad, configura la API Key mediante variables de entorno:

```bash
# .env.local
EXPO_PUBLIC_NUTRITION_API_KEY=tu_api_key
```

Luego accede en el código con:
```typescript
const API_KEY = process.env.EXPO_PUBLIC_NUTRITION_API_KEY;
```

## 🐛 Resolución de Problemas

### "API Key no válido"
- Verifica que la key esté correcta en `nutritionService.ts`
- Obtén una nueva key en https://api-ninjas.com/account

### "No hay datos disponibles"
- La API puede estar fuera de línea (raro)
- Verifica tu conexión a internet
- Intenta con otro alimento

### "Errores de compilación TypeScript"
```bash
npm install  # Asegúrate de tener todas las dependencias
npx tsc      # Verifica errores de TypeScript
```

## 🚢 Deploy

### A EAS (Expo Application Services)

```bash
npm install -g eas-cli
eas build --platform all
eas submit --platform all
```

### A Google Play / App Store

Sigue la documentación oficial de Expo:
- [iOS Deployment](https://docs.expo.dev/deploy/build-ios/)
- [Android Deployment](https://docs.expo.dev/deploy/build-android/)

## 📚 Recursos

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Zustand](https://github.com/pmndrs/zustand)
- [Nutrition Ninjas API](https://api-ninjas.com/api/nutrition)

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

---

**Hecho con ❤️ usando React Native + Expo**
