/**
 * Constantes y configuración de la app
 */

export const API_CONFIG = {
  BASE_URL: 'https://api.api-ninjas.com/v1',
  TIMEOUT: 10000, // 10 segundos
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 segundo
};

export const PREMIUM_FEATURES = {
  CALORIES: {
    label: 'Calorías',
    locked: true,
    description: 'Requiere API Premium',
  },
  PROTEIN: {
    label: 'Proteína',
    locked: true,
    description: 'Requiere API Premium',
  },
};

export const FREE_FEATURES = {
  FATS: 'Grasas',
  CARBOHYDRATES: 'Carbohidratos',
  FIBER: 'Fibra',
  SUGAR: 'Azúcar',
  SODIUM: 'Sodio',
  POTASSIUM: 'Potasio',
  CHOLESTEROL: 'Colesterol',
  SERVING_SIZE: 'Tamaño de Porción',
};

export const SEARCH_MODES = {
  TEXT: 'text',
  ITEM: 'item',
} as const;

export const QUANTITIES_PRESETS = [
  '100g',
  '1 cup',
  '1 tbsp',
  '1 oz',
  '1 lbs',
  '2 lbs',
  '1 fillet',
  '1 medium',
] as const;
