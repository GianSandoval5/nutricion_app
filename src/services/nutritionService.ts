/**
 * Servicio de API para Nutrition API de Ninjas
 * Maneja todas las comunicaciones con la API
 */

import axios, { AxiosInstance } from 'axios';
import type { Nutrient } from '../models/nutrition';

const API_BASE_URL = 'https://api.api-ninjas.com/v1';
const API_KEY = 'ruSObpd3GJ+efbFIwF9ijg==yktzyEinXTn3Hp5i';

// Crear instancia de axios con configuración por defecto
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'X-Api-Key': API_KEY,
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * NutritionService - Gestiona todas las peticiones a la Nutrition API
 */

/**
 * Normaliza los datos de nutrición de la API
 * Asegura que todos los campos numéricos sean numbers, no strings
 */
const normalizeNutrient = (data: any): Nutrient => {
  const toNumber = (value: any): number => {
    if (value === null || value === undefined) return 0;
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  };

  return {
    name: String(data.name || 'Unknown'),
    serving_size_g: toNumber(data.serving_size_g),
    fat_total_g: toNumber(data.fat_total_g),
    fat_saturated_g: toNumber(data.fat_saturated_g),
    sodium_mg: toNumber(data.sodium_mg),
    potassium_mg: toNumber(data.potassium_mg),
    cholesterol_mg: toNumber(data.cholesterol_mg),
    carbohydrates_total_g: toNumber(data.carbohydrates_total_g),
    fiber_g: toNumber(data.fiber_g),
    sugar_g: toNumber(data.sugar_g),
    calories: data.calories !== undefined ? toNumber(data.calories) : undefined,
    protein_g: data.protein_g !== undefined ? toNumber(data.protein_g) : undefined,
  };
};

export const NutritionService = {
  /**
   * Busca información nutricional de alimentos en texto libre
   * @param query - Texto que contiene alimentos (ej: "1lb brisket and fries")
   * @returns Array de nutrientes encontrados
   */
  async searchNutrition(query: string): Promise<Nutrient[]> {
    try {
      const response = await apiClient.get<any[]>('/nutrition', {
        params: { query },
      });

      // Normalizar cada item de la respuesta
      return (response.data || []).map(normalizeNutrient);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Error en búsqueda de nutrición: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Busca información nutricional de un alimento específico con cantidad
   * @param query - Nombre del alimento (ej: "chicken")
   * @param quantity - Cantidad (ej: "2 lbs", "100g", "1 cup")
   * @returns Información nutricional del alimento
   */
  async getNutritionItem(query: string, quantity: string = '100g'): Promise<Nutrient> {
    try {
      const response = await apiClient.get<any>('/nutritionitem', {
        params: { query, quantity },
      });

      return normalizeNutrient(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Error al obtener item de nutrición: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Valida que la API esté disponible
   */
  async checkApiHealth(): Promise<boolean> {
    try {
      // Realizamos una petición simple para verificar conectividad
      await apiClient.get('/nutrition', {
        params: { query: 'apple' },
      });
      return true;
    } catch (error) {
      console.error('API Health Check failed:', error);
      return false;
    }
  },
};

export default NutritionService;
