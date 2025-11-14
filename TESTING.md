# 🧪 Guía de Testing - Nutrición App

## Quick Start: Testing Sin API Real

### Opción 1: Usar Mock Service

```typescript
// En store/nutritionStore.ts, comenta:
// import NutritionService from '../services/nutritionService';

// Y descomenta:
import { MockNutritionService as NutritionService } from '../services/mockNutritionService';
```

Luego los datos vienen del mock sin hacer requests reales.

## Probando la App Localmente

### 1. Test: Búsqueda Libre

**Pasos:**
1. Abre la pantalla de Nutrición (explore tab)
2. Selecciona "Texto Libre"
3. Ingresa: `1lb brisket and fries`
4. Presiona "Buscar"

**Esperado:**
- ✅ Muestra 2 resultados (brisket + fries)
- ✅ Cada uno con información completa
- ✅ Sin errores

### 2. Test: Búsqueda Específica

**Pasos:**
1. Selecciona "Alimento Específico"
2. Ingresa alimento: `chicken`
3. Ingresa cantidad: `2 lbs`
4. Presiona "Buscar"

**Esperado:**
- ✅ Muestra 1 resultado
- ✅ El nombre incluye la cantidad
- ✅ Todos los datos presentes

### 3. Test: Indicadores Premium

**Pasos:**
1. Busca cualquier alimento
2. Observa la tarjeta de resultado

**Esperado:**
- ✅ "Calorías: 🔒 Premium"
- ✅ "Proteína: 🔒 Premium"
- ✅ Otros datos disponibles normalmente

### 4. Test: Validación de Input

**Pasos:**
1. Presiona "Buscar" sin escribir nada

**Esperado:**
- ✅ Muestra error: "Por favor ingresa una búsqueda"
- ✅ No hace request a API

### 5. Test: Toggle entre Modos

**Pasos:**
1. Presiona "Texto Libre" / "Alimento Específico"
2. Observa los campos de input

**Esperado:**
- ✅ Cambian los placeholders
- ✅ En "Alimento Específico" aparece campo de cantidad
- ✅ En "Texto Libre" desaparece

## Testing Manual - Datos Mock

Los datos mock están en `services/mockNutritionService.ts`:

```typescript
// Datos disponibles para pruebas:
MOCK_NUTRIENTS[0]  // brisket
MOCK_NUTRIENTS[1]  // fries
MOCK_SINGLE_NUTRIENT  // chicken (2019.8 cal)
MOCK_APPLE  // manzana (95 cal)
```

**Para probar:** Busca "brisket", "fries", "chicken" o "apple"

## Escenarios de Error (Testing)

### Simular Error de Conexión

1. Desconecta internet
2. Intenta buscar
3. **Esperado:** Muestra error + botón reintentar

### Simular API Lenta

En `nutritionService.ts`, aumenta el delay:

```typescript
await new Promise(r => setTimeout(r, 5000)); // 5 segundos
```

Luego verás el loading spinner más tiempo.

## Checklist de Testing Completo

- [ ] Búsqueda libre retorna múltiples resultados
- [ ] Búsqueda específica retorna 1 resultado
- [ ] Los datos se muestran correctamente formateados
- [ ] Campos premium muestran 🔒
- [ ] Validación evita búsquedas vacías
- [ ] Loading spinner aparece durante búsqueda
- [ ] Errores se muestran correctamente
- [ ] Botón reintentar funciona
- [ ] Toggle entre modos funciona
- [ ] EmptyState se muestra cuando no hay resultados
- [ ] Números están formateados (1 decimal)
- [ ] ScrollView permite scrollear múltiples resultados
- [ ] Está responsive en diferentes tamaños

## Debugging - React DevTools

```bash
npm start
# Presiona: Shift + M en la terminal
# Abre: React Native Debugger
```

Puedes:
- Ver componente tree
- Inspeccionar props
- Ver cambios de estado

## Debugging - Zustand Store

Abre la consola y prueba:

```javascript
// En la consola del debugger:
const store = require('./store/nutritionStore').useNutritionStore;
store.getState(); // Ver estado actual

// Trigger una búsqueda:
store.getState().searchNutrition("apple");

// Ver error:
store.getState().error;
```

## Performance Testing

### 1. Renders innecesarios

En cada componente, agrega:

```typescript
const MyComponent = () => {
  console.log('MyComponent rendered');
  return ...
}
```

Luego busca y observa qué se renderiza innecesariamente.

### 2. Tamaño del bundle

```bash
npm install -g expo-bundle-analyzer
expo-bundle-analyzer
```

## Testing en Diferentes Dispositivos

### iOS Simulator
```bash
npm start
# Presiona: i
```

### Android Emulator
```bash
npm start
# Presiona: a
```

### Web Browser
```bash
npm start
# Presiona: w
```

**Nota:** Algunos estilos pueden variar entre plataformas.

## Casos Edge

Prueba estos casos especiales:

1. **Búsqueda con caracteres especiales:**
   ```
   "1½ cups broccoli"
   ```

2. **Búsqueda muy larga:**
   ```
   "chicken breast and brown rice with extra virgin olive oil and fresh lime juice"
   ```

3. **Búsqueda con números:**
   ```
   "2 eggs & 3 slices toast"
   ```

4. **Búsqueda vacía después de búsqueda válida:**
   - Busca algo
   - Borra todo
   - Presiona buscar

## CI/CD (Continuous Integration)

Para automatizar testing en el futuro:

```yaml
# .github/workflows/test.yml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run lint
      - run: npm run type-check
```

## Reporting Bugs

Cuando encuentres un bug, documenta:

1. **Pasos para reproducir:**
   - Pantalla: Nutrición
   - Modo: Búsqueda Libre
   - Input: "1lb brisket"

2. **Comportamiento esperado:**
   - Mostrar 2 resultados

3. **Comportamiento actual:**
   - Error de conexión

4. **Logs/Screenshots:**
   - Adjuntar error

---

**Buen testing = App confiable** ✅
