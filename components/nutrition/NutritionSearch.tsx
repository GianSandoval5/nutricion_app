/**
 * Componente de búsqueda de nutrientes
 */

import React, { useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface NutritionSearchProps {
  onSearchNutrition: (query: string) => void;
  onSearchItem: (query: string, quantity: string) => void;
  loading: boolean;
}

export const NutritionSearch: React.FC<NutritionSearchProps> = ({
  onSearchNutrition,
  onSearchItem,
  loading,
}) => {
  const [query, setQuery] = useState('');
  const [quantity, setQuantity] = useState('100g');
  const [searchMode, setSearchMode] = useState<'text' | 'item'>('text');

  const handleSearchNutrition = () => {
    if (query.trim()) {
      onSearchNutrition(query);
    }
  };

  const handleSearchItem = () => {
    if (query.trim()) {
      onSearchItem(query, quantity);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.modeToggle}>
        <TouchableOpacity
          style={[styles.modeButton, searchMode === 'text' && styles.modeButtonActive]}
          onPress={() => setSearchMode('text')}
        >
          <Text
            style={[
              styles.modeButtonText,
              searchMode === 'text' && styles.modeButtonTextActive,
            ]}
          >
            Texto Libre
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, searchMode === 'item' && styles.modeButtonActive]}
          onPress={() => setSearchMode('item')}
        >
          <Text
            style={[
              styles.modeButtonText,
              searchMode === 'item' && styles.modeButtonTextActive,
            ]}
          >
            Alimento Específico
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={
            searchMode === 'text'
              ? 'Ej: 1lb brisket and fries'
              : 'Ej: chicken, apple, salmon'
          }
          placeholderTextColor="#999"
          value={query}
          onChangeText={setQuery}
          editable={!loading}
        />
      </View>

      {searchMode === 'item' && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Cantidad (Ej: 2 lbs, 100g, 1 cup)"
            placeholderTextColor="#999"
            value={quantity}
            onChangeText={setQuantity}
            editable={!loading}
          />
        </View>
      )}

      <TouchableOpacity
        style={[styles.searchButton, loading && styles.searchButtonDisabled]}
        onPress={searchMode === 'text' ? handleSearchNutrition : handleSearchItem}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={styles.searchButtonText}>Buscar</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.hint}>
        {searchMode === 'text'
          ? '💡 Ingresa múltiples alimentos separados por "and"'
          : '💡 Ingresa un alimento específico con su cantidad'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
  },
  modeToggle: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  modeButtonActive: {
    backgroundColor: '#1a73e8',
    borderColor: '#1a73e8',
  },
  modeButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
  },
  modeButtonTextActive: {
    color: '#fff',
  },
  inputContainer: {
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchButton: {
    backgroundColor: '#1a73e8',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  searchButtonDisabled: {
    opacity: 0.6,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  hint: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
