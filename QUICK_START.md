# 🚀 INSTRUCCIONES FINALES - NUTRICIÓN APP

## ⚠️ PASO 1: Instalar Dependencias

```powershell
# En la terminal, navega a la carpeta del proyecto:
cd c:\Users\GSandoval\studioprojets\REACT_NATIVE\nutricion_app

# Instala las dependencias:
npm install

# Esto descargará:
# - axios: ^1.6.2
# - zustand: ^4.4.1
# Y todas las dependencias existentes
```

**Tiempo aproximado:** 2-5 minutos (depende de tu conexión)

## ✅ PASO 2: Verificar Instalación

```powershell
# Verifica que axios y zustand estén instalados:
npm list axios zustand

# Deberías ver:
# nutricion_app@1.0.0
# ├── axios@1.x.x
# └── zustand@4.x.x
```

## 🎬 PASO 3: Ejecutar la App

```powershell
# Inicia el servidor de Expo:
npm start

# Verás algo como:
# ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
# Starting Expo app...
# 
# Powered by Expo
```

## 📱 PASO 4: Selecciona Plataforma

**Presiona una de estas teclas:**

- `a` → Android Emulator
- `i` → iOS Simulator
- `w` → Web Browser
- `j` → Toggle Debugger
- `o` → Open on web (web)
- `r` → Reload
- `m` → Toggle Menu

**Recomendado para probar:** `w` (Web Browser)

## 🎯 PASO 5: Navega a la Pantalla de Nutrición

La app se abrirá con 2 tabs:
1. Home (index.tsx)
2. **Explore** ← Aquí está la búsqueda de nutrición

**Presiona en "Explore" o el ícono correspondiente**

## 🔍 PASO 6: Haz tu Primera Búsqueda

### Opción A: Búsqueda Libre
```
1. Modo: "Texto Libre" (por defecto)
2. Ingresa: "1lb brisket and fries"
3. Presiona: Buscar
4. Resultado: 2 alimentos con info nutricional
```

### Opción B: Búsqueda Específica
```
1. Selecciona: "Alimento Específico"
2. Alimento: "chicken"
3. Cantidad: "2 lbs"
4. Presiona: Buscar
5. Resultado: 1 alimento con información
```

## 🎨 Qué Verás en los Resultados

Para cada alimento:
```
┌─────────────────────────────┐
│ ALIMENTO                    │
│                             │
│ Calorías & Proteína         │
│ Calorías: 🔒 Premium        │
│ Proteína: 🔒 Premium        │
│                             │
│ Grasas                      │
│ Grasa Total: 82.9g          │
│ Grasa Saturada: 33.2g       │
│                             │
│ Carbohidratos               │
│ Total: 0g                   │
│ Fibra: 0g                   │
│ Azúcar: 0g                  │
│                             │
│ Minerales                   │
│ Sodio: 217mg                │
│ Potasio: 781mg              │
│ Colesterol: 487mg           │
│                             │
│ Tamaño de porción: 453.6g   │
└─────────────────────────────┘
```

## 🐛 Si algo no funciona

### Error: "Cannot find module 'axios'"
```powershell
npm install axios zustand
```

### Error: "API key not valid"
- La API key ya está configurada
- Verifica en: services/nutritionService.ts
- Si necesitas otra: https://api-ninjas.com/account

### No hay resultados
- Probablemente API no responde
- Intenta con búsqueda mock primero

### App se congela
- Reinicia: Presiona `r` en la terminal
- O: Presiona Ctrl+C y `npm start` de nuevo

## 🧪 Testing con Datos Mock

Si quieres evitar llamadas a API:

1. Abre: `store/nutritionStore.ts`
2. Encuentra esta línea:
   ```typescript
   import NutritionService from '../services/nutritionService';
   ```
3. Reemplaza con:
   ```typescript
   import { MockNutritionService as NutritionService } from '../services/mockNutritionService';
   ```
4. Recarga la app (`r` en terminal)

Datos mock disponibles:
- "brisket" → 2 resultados (brisket + fries)
- "chicken" → 1 resultado
- "apple" → 1 resultado

## 📱 Probando en Diferentes Plataformas

### Android
```powershell
npm start
# Presiona: a
# Asegúrate de tener Android Emulator corriendo
```

### iOS
```powershell
npm start
# Presiona: i
# Requiere Mac + Xcode
```

### Web
```powershell
npm start
# Presiona: w
# Se abre en navegador automáticamente
```

## 🎓 Entender el Código

### Punto de Entrada
```
app/(tabs)/explore.tsx  ← Pantalla que ves
```

### Flujo de Código
```
explore.tsx
    ↓ (usa)
useNutritionStore
    ↓ (llama)
nutritionService
    ↓ (HTTP)
API Ninjas
    ↓ (retorna)
Datos nutricionales
    ↓ (UI)
NutrientCard muestra
```

### Estructuras
- Tipos: `models/nutrition.ts`
- Lógica: `services/nutritionService.ts`
- Estado: `store/nutritionStore.ts`
- UI: `components/nutrition/`

## 📚 Documentación Disponible

Puedes leer estos archivos para aprender más:

1. **PROJECT_SUMMARY.md** - Resumen completo (COMIENZA AQUÍ)
2. **SETUP_COMPLETE.md** - Guía de setup
3. **ARCHITECTURE.md** - Arquitectura detallada
4. **PROJECT_STRUCTURE.md** - Estructura de carpetas
5. **TESTING.md** - Cómo hacer testing
6. **VISUAL_GUIDE.md** - Diagramas visuales
7. **README_APP.md** - README principal

## 🔄 Cambiar entre Modo Real y Mock

### Usar API Real (Default)
```typescript
// En store/nutritionStore.ts
import NutritionService from '../services/nutritionService';
```

### Usar Datos Mock
```typescript
// En store/nutritionStore.ts
import { MockNutritionService as NutritionService } 
  from '../services/mockNutritionService';
```

## ⚙️ Configuración Avanzada

### Cambiar API Key (futuro)
```bash
# Crea archivo .env.local
EXPO_PUBLIC_NUTRITION_API_KEY=tu_nueva_key
```

### Cambiar Colores
```
constants/theme.ts  ← Edita aquí
```

### Cambiar Timeouts
```
constants/nutrition.ts  ← API_CONFIG.TIMEOUT
```

## 🎯 Checklist Final

- [ ] Instalaste con `npm install`
- [ ] Ejecutaste con `npm start`
- [ ] Viste la app en Android/iOS/Web
- [ ] Hiciste una búsqueda
- [ ] Viste resultados nutricionales
- [ ] Leíste PROJECT_SUMMARY.md
- [ ] Entiendes la arquitectura

## 🎉 ¡Listo!

Tu app está funcionando correctamente si:
- ✅ Ves el header "🥗 Nutrición"
- ✅ Los botones de toggle funcionan
- ✅ Puedes escribir búsquedas
- ✅ Los resultados se muestran formateados
- ✅ No hay errores en rojo en la consola

## 📞 Soporte Rápido

| Problema | Solución |
|----------|----------|
| No arranca | `npm install` → `npm start` |
| Errores de tipos | `npm install` completamente |
| No hay datos | Verifica API key en nutritionService.ts |
| App lenta | Normal: espera 300-500ms por API |
| Quiero mock | Cambia import en store/nutritionStore.ts |

## 🚀 Próximos Pasos

1. **Explora el código** - Navega por las carpetas
2. **Lee la arquitectura** - Entiende el diseño
3. **Modifica componentes** - Personaliza UI
4. **Agrega características** - Amplía funcionamiento
5. **Deploy** - Sube a producción

---

**¡Felicidades! Tu app de Nutrición está lista.** 🥗✨

Cualquier problema, revisa los archivos de documentación.
