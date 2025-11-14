/**
 * Hook personalizado para acceder al store de nutrición
 * Facilita el acceso selectivo a propiedades del store
 */

import { useNutritionStore } from '../src/store/nutritionStore';

/**
 * Hook para obtener selectivamente propiedades del store
 * Evita re-renders innecesarios
 */
export const useNutrition = () => {
  return useNutritionStore((state: any) => ({
    nutrients: state.nutrients,
    loading: state.loading,
    error: state.error,
    lastQuery: state.lastQuery,
    apiHealthy: state.apiHealthy,
    searchNutrition: state.searchNutrition,
    getNutritionItem: state.getNutritionItem,
    clearResults: state.clearResults,
    clearError: state.clearError,
    checkApiHealth: state.checkApiHealth,
  }));
};

export default useNutrition;
