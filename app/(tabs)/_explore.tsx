import {
    EmptyState,
    NutrientCard,
    NutritionSearch,
    SearchStateComponent,
} from '@/components/nutrition';
import { useNutritionStore } from '@/src/store/nutritionStore';
import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

/**
 * Pantalla de Búsqueda de Nutrientes
 * Screaming Architecture: El nombre claramente indica que es la pantalla de nutrición
 */
export default function NutritionScreen() {
  const {
    nutrients,
    loading,
    error,
    lastQuery,
    searchNutrition,
    getNutritionItem,
    clearResults,
    clearError,
  } = useNutritionStore();

  useEffect(() => {
    // Limpiar resultados al entrar a la pantalla
    return () => {
      clearResults();
    };
  }, [clearResults]);

  const hasResults = nutrients.length > 0;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🥗 Nutrición</Text>
          <Text style={styles.headerSubtitle}>Busca información nutricional de tus alimentos</Text>
        </View>

        <NutritionSearch
          onSearchNutrition={searchNutrition}
          onSearchItem={getNutritionItem}
          loading={loading === 'loading'}
        />

        <SearchStateComponent state={loading} error={error} onRetry={clearError} />

        {hasResults && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Resultados para: {lastQuery}</Text>
            {nutrients.map((nutrient, index) => (
              <NutrientCard
                key={`${nutrient.name}-${index}`}
                nutrient={nutrient}
                isPremiumAvailable={false}
              />
            ))}
          </View>
        )}

        {!hasResults && loading !== 'loading' && <EmptyState hasSearched={lastQuery !== ''} isLoading={false} />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fbff',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 18,
    paddingVertical: 20,
    backgroundColor: '#eaf6ff',
    borderBottomWidth: 0,
    borderBottomColor: 'transparent',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#106bb3',
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#4b5563',
  },
  resultsContainer: {
    marginTop: 18,
    paddingHorizontal: 8,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    marginHorizontal: 12,
    marginBottom: 10,
  },
});
