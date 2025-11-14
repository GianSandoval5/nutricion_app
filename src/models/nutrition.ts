/**
 * Modelos de datos para Nutrition API
 * Screaming Architecture: El nombre de la carpeta describe el dominio
 */

/**
 * Nutrient - Información nutricional de un alimento
 * Solo incluye campos no-premium de la API
 */
export interface Nutrient {
  name: string;
  serving_size_g: number;
  fat_total_g: number;
  fat_saturated_g: number;
  sodium_mg: number;
  potassium_mg: number;
  cholesterol_mg: number;
  carbohydrates_total_g: number;
  fiber_g: number;
  sugar_g: number;
  // Estos campos están disponibles pero necesitan API premium
  calories?: number;
  protein_g?: number;
}

/**
 * NutritionQuery - Parámetros para buscar nutrición
 */
export interface NutritionQuery {
  query: string;
  quantity?: string; // Para nutritionitem endpoint
}

/**
 * SearchRequest - Solicitud de búsqueda que realiza el usuario
 */
export interface SearchRequest {
  type: 'nutrition' | 'nutritionitem';
  query: string;
  quantity?: string;
}

/**
 * NutritionResponse - Respuesta de la API (puede ser array o single item)
 */
export type NutritionResponse = Nutrient | Nutrient[];

/**
 * ApiError - Error de la API
 */
export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

/**
 * SearchState - Estado de una búsqueda
 */
export type SearchState = 'idle' | 'loading' | 'success' | 'error';
