/**
 * Componente para mostrar información de un nutriente
 */

import type { Nutrient } from '@/src/models/nutrition';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface NutrientCardProps {
  nutrient: Nutrient;
  isPremiumAvailable: boolean;
}

export const NutrientCard: React.FC<NutrientCardProps> = ({
  nutrient,
  isPremiumAvailable,
}) => {
  const formatNumber = (value: number | undefined | null): string => {
    if (value === null || value === undefined || isNaN(value)) {
      return 'N/A';
    }
    return value.toFixed(1);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.foodName}>{nutrient.name.toUpperCase()}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Calorías & Proteína</Text>
        {nutrient.calories !== undefined ? (
          <Text style={styles.stat}>
            Calorías: {formatNumber(nutrient.calories)} kcal
          </Text>
        ) : (
          <Text style={styles.premiumText}>Calorías: 🔒 Premium</Text>
        )}
        {nutrient.protein_g !== undefined ? (
          <Text style={styles.stat}>Proteína: {formatNumber(nutrient.protein_g)}g</Text>
        ) : (
          <Text style={styles.premiumText}>Proteína: 🔒 Premium</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Grasas</Text>
        {nutrient.fat_total_g !== undefined ? (
          <Text style={styles.stat}>Grasa Total: {formatNumber(nutrient.fat_total_g)}g</Text>
        ) : (
          <Text style={styles.stat}>Grasa Total: N/A</Text>
        )}
        {nutrient.fat_saturated_g !== undefined ? (
          <Text style={styles.stat}>
            Grasa Saturada: {formatNumber(nutrient.fat_saturated_g)}g
          </Text>
        ) : (
          <Text style={styles.stat}>Grasa Saturada: N/A</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Carbohidratos</Text>
        {nutrient.carbohydrates_total_g !== undefined ? (
          <Text style={styles.stat}>
            Total: {formatNumber(nutrient.carbohydrates_total_g)}g
          </Text>
        ) : (
          <Text style={styles.stat}>Total: N/A</Text>
        )}
        {nutrient.fiber_g !== undefined ? (
          <Text style={styles.stat}>Fibra: {formatNumber(nutrient.fiber_g)}g</Text>
        ) : (
          <Text style={styles.stat}>Fibra: N/A</Text>
        )}
        {nutrient.sugar_g !== undefined ? (
          <Text style={styles.stat}>Azúcar: {formatNumber(nutrient.sugar_g)}g</Text>
        ) : (
          <Text style={styles.stat}>Azúcar: N/A</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Minerales</Text>
        {nutrient.sodium_mg !== undefined ? (
          <Text style={styles.stat}>Sodio: {formatNumber(nutrient.sodium_mg)}mg</Text>
        ) : (
          <Text style={styles.stat}>Sodio: N/A</Text>
        )}
        {nutrient.potassium_mg !== undefined ? (
          <Text style={styles.stat}>Potasio: {formatNumber(nutrient.potassium_mg)}mg</Text>
        ) : (
          <Text style={styles.stat}>Potasio: N/A</Text>
        )}
        {nutrient.cholesterol_mg !== undefined ? (
          <Text style={styles.stat}>Colesterol: {formatNumber(nutrient.cholesterol_mg)}mg</Text>
        ) : (
          <Text style={styles.stat}>Colesterol: N/A</Text>
        )}
      </View>

      <Text style={styles.servingSize}>
        Tamaño de porción: {nutrient.serving_size_g !== undefined ? formatNumber(nutrient.serving_size_g) : 'N/A'}g
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  foodName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a73e8',
    marginBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#1a73e8',
    paddingBottom: 8,
  },
  section: {
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  stat: {
    fontSize: 13,
    color: '#333',
    marginVertical: 3,
  },
  premiumText: {
    fontSize: 13,
    color: '#ff9800',
    marginVertical: 3,
    fontWeight: '500',
  },
  servingSize: {
    fontSize: 12,
    color: '#999',
    marginTop: 12,
    fontStyle: 'italic',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
});
