/**
 * Datos Mock para testing sin hacer requests a la API
 */

import type { Nutrient } from '../models/nutrition';

export const MOCK_NUTRIENTS: Nutrient[] = [
  {
    name: 'brisket',
    serving_size_g: 453.592,
    fat_total_g: 82.9,
    fat_saturated_g: 33.2,
    sodium_mg: 217,
    potassium_mg: 781,
    cholesterol_mg: 487,
    carbohydrates_total_g: 0,
    fiber_g: 0,
    sugar_g: 0,
    calories: 1312.3,
    protein_g: 132,
  },
  {
    name: 'fries',
    serving_size_g: 100,
    fat_total_g: 14.8,
    fat_saturated_g: 2.3,
    sodium_mg: 212,
    potassium_mg: 124,
    cholesterol_mg: 0,
    carbohydrates_total_g: 41.1,
    fiber_g: 3.8,
    sugar_g: 0.3,
    calories: 317.7,
    protein_g: 3.4,
  },
];

export const MOCK_SINGLE_NUTRIENT: Nutrient = {
  name: 'chicken',
  serving_size_g: 907.184,
  fat_total_g: 117,
  fat_saturated_g: 33.2,
  sodium_mg: 655,
  potassium_mg: 1625,
  cholesterol_mg: 835,
  carbohydrates_total_g: 0.4,
  fiber_g: 0,
  sugar_g: 0,
  calories: 2019.8,
  protein_g: 215.3,
};

export const MOCK_APPLE: Nutrient = {
  name: 'apple',
  serving_size_g: 100,
  fat_total_g: 0.2,
  fat_saturated_g: 0.03,
  sodium_mg: 1,
  potassium_mg: 107,
  cholesterol_mg: 0,
  carbohydrates_total_g: 25.12,
  fiber_g: 2.4,
  sugar_g: 19.35,
  calories: 95,
  protein_g: 0.5,
};

/**
 * Servicio Mock para desarrollo local
 * Descomentar para usar en lugar del servicio real
 */
export const MockNutritionService = {
  async searchNutrition(query: string): Promise<Nutrient[]> {
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (query.toLowerCase().includes('apple')) {
      return [MOCK_APPLE];
    }

    if (query.toLowerCase().includes('brisket')) {
      return MOCK_NUTRIENTS;
    }

    // Por defecto retornar array vacío
    return [];
  },

  async getNutritionItem(query: string, quantity: string = '100g'): Promise<Nutrient> {
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 600));

    if (query.toLowerCase() === 'chicken') {
      return { ...MOCK_SINGLE_NUTRIENT, name: `${quantity} ${MOCK_SINGLE_NUTRIENT.name}` };
    }

    if (query.toLowerCase() === 'apple') {
      return MOCK_APPLE;
    }

    throw new Error('Alimento no encontrado en datos mock');
  },

  async checkApiHealth(): Promise<boolean> {
    return true;
  },
};
