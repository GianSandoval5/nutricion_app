/**
 * Store de estado global para Nutrition
 * Gestiona: búsquedas, resultados, errores, loading state
 * Usa Zustand - librería ligera de estado global
 */

import { create } from 'zustand';
import type { ApiError, Nutrient, SearchState } from '../models/nutrition';
import NutritionService from '../services/nutritionService';

/**
 * NutritionStore - Estado y acciones de la app de nutrición
 */
interface NutritionStoreState {
  // Estado
  nutrients: Nutrient[];
  loading: SearchState;
  error: ApiError | null;
  lastQuery: string;
  apiHealthy: boolean;

  // Acciones
  searchNutrition: (query: string) => Promise<void>;
  getNutritionItem: (query: string, quantity?: string) => Promise<void>;
  clearResults: () => void;
  clearError: () => void;
  checkApiHealth: () => Promise<void>;
}

export const useNutritionStore = create<NutritionStoreState>((set) => ({
  // Estado inicial
  nutrients: [],
  loading: 'idle',
  error: null,
  lastQuery: '',
  apiHealthy: false,

  // Acciones
  /**
   * Busca nutrición desde texto libre
   */
  searchNutrition: async (query: string) => {
    if (!query.trim()) {
      set({
        error: { message: 'Por favor ingresa una búsqueda' },
      });
      return;
    }

    set({ loading: 'loading', error: null });

    try {
      const result = await NutritionService.searchNutrition(query);
      set({
        nutrients: Array.isArray(result) ? result : [result],
        loading: 'success',
        lastQuery: query,
      });
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error('Error desconocido');
      set({
        loading: 'error',
        error: {
          message: error.message,
          code: 'SEARCH_ERROR',
        },
        nutrients: [],
      });
    }
  },

  /**
   * Obtiene nutrición de un alimento específico
   */
  getNutritionItem: async (query: string, quantity: string = '100g') => {
    if (!query.trim()) {
      set({
        error: { message: 'Por favor ingresa un alimento' },
      });
      return;
    }

    set({ loading: 'loading', error: null });

    try {
      const result = await NutritionService.getNutritionItem(query, quantity);
      set({
        nutrients: [result],
        loading: 'success',
        lastQuery: `${query} - ${quantity}`,
      });
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error('Error desconocido');
      set({
        loading: 'error',
        error: {
          message: error.message,
          code: 'ITEM_ERROR',
        },
        nutrients: [],
      });
    }
  },

  /**
   * Limpia los resultados
   */
  clearResults: () => {
    set({
      nutrients: [],
      lastQuery: '',
      loading: 'idle',
    });
  },

  /**
   * Limpia los errores
   */
  clearError: () => {
    set({ error: null });
  },

  /**
   * Verifica la salud de la API
   */
  checkApiHealth: async () => {
    try {
      const healthy = await NutritionService.checkApiHealth();
      set({ apiHealthy: healthy });
    } catch (error) {
      set({ apiHealthy: false });
    }
  },
}));

export default useNutritionStore;
