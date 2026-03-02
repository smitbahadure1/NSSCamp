import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Package, AlertTriangle } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

export default function InventoryScreen() {
  const { inventory } = useApp();

  return (
    <View style={styles.container}>
      <FlatList
        data={inventory}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isLow = item.stockAvailable <= item.lowStockThreshold;
          const percentage = Math.round((item.stockAvailable / item.totalStock) * 100);
          return (
            <View style={[styles.card, isLow && styles.cardLow]}>
              <View style={styles.cardHeader}>
                <View style={[styles.iconWrap, isLow ? styles.iconLow : styles.iconNormal]}>
                  <Package size={20} color={isLow ? Colors.danger : Colors.primary} />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.stockText}>
                    {item.stockAvailable} / {item.totalStock} available
                  </Text>
                </View>
                {isLow && (
                  <View style={styles.lowBadge}>
                    <AlertTriangle size={12} color={Colors.danger} />
                    <Text style={styles.lowText}>Low</Text>
                  </View>
                )}
              </View>
              <View style={styles.barContainer}>
                <View
                  style={[
                    styles.bar,
                    {
                      width: `${percentage}%` as unknown as number,
                      backgroundColor: isLow ? Colors.danger : Colors.primary,
                    },
                  ]}
                />
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardLow: {
    borderColor: '#FFCDD2',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconNormal: {
    backgroundColor: '#E8F5E9',
  },
  iconLow: {
    backgroundColor: '#FFEBEE',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  stockText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  lowBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  lowText: {
    fontSize: 11,
    fontWeight: '600' as const,
    color: Colors.danger,
  },
  barContainer: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
  },
  bar: {
    height: 6,
    borderRadius: 3,
  },
});
