/**
 * Componente para mostrar estado de la búsqueda
 */

import type { ApiError, SearchState } from '@/src/models/nutrition';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SearchStateComponentProps {
  state: SearchState;
  error: ApiError | null;
  onRetry?: () => void;
}

export const SearchStateComponent: React.FC<SearchStateComponentProps> = ({
  state,
  error,
  onRetry,
}) => {
  if (state === 'idle') return null;

  if (state === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>⏳ Buscando información nutricional...</Text>
      </View>
    );
  }

  if (state === 'error' && error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>❌</Text>
        <Text style={styles.errorTitle}>Error en la búsqueda</Text>
        <Text style={styles.errorMessage}>{error.message}</Text>
        {error.code === 'SEARCH_ERROR' && (
          <Text style={styles.errorHint}>Verifica tu conexión a internet e intenta de nuevo</Text>
        )}
        {onRetry && (
          <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
            <Text style={styles.retryButtonText}>Reintentar</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#1a73e8',
    fontWeight: '500',
  },
  errorContainer: {
    marginHorizontal: 16,
    marginVertical: 16,
    padding: 16,
    backgroundColor: '#ffebee',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#c62828',
  },
  errorIcon: {
    fontSize: 32,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#c62828',
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: '#b71c1c',
    marginBottom: 12,
    lineHeight: 20,
  },
  errorHint: {
    fontSize: 12,
    color: '#d32f2f',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#c62828',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'center',
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
