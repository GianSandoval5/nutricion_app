/**
 * Componente para mostrar cuando no hay resultados
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
  hasSearched: boolean;
  isLoading: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ hasSearched, isLoading }) => {
  if (isLoading) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🍽️</Text>
      <Text style={styles.title}>
        {hasSearched ? 'Sin resultados' : 'Bienvenido a Nutrición App'}
      </Text>
      <Text style={styles.description}>
        {hasSearched
          ? 'No encontramos información para esa búsqueda. Intenta con otro término.'
          : 'Busca información nutricional de tus alimentos favoritos'}
      </Text>
      <View style={styles.features}>
        <Text style={styles.feature}>✅ Búsqueda libre de texto</Text>
        <Text style={styles.feature}>✅ Consultas con cantidad específica</Text>
        <Text style={styles.feature}>✅ Información detallada de nutrientes</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  features: {
    alignSelf: 'stretch',
  },
  feature: {
    fontSize: 13,
    color: '#1a73e8',
    marginVertical: 6,
  },
});
