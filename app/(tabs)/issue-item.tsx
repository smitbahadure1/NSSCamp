import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';
import { uniformSizes, shoeSizes } from '@/mocks/inventory';

export default function IssueItemScreen() {
  const { cadets, inventory, issueItem, issueRecords } = useApp();
  const activeCadets = cadets.filter(c => c.status === 'active');

  const [selectedCadet, setSelectedCadet] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const selectedItemData = inventory.find(i => i.id === selectedItem);
  const sizes = selectedItemData?.name === 'Shoes' ? shoeSizes : uniformSizes;

  const handleIssue = () => {
    if (!selectedCadet || !selectedItem || !selectedSize) {
      Alert.alert('Error', 'Please select cadet, item, and size');
      return;
    }
    const cadet = cadets.find(c => c.id === selectedCadet);
    const item = inventory.find(i => i.id === selectedItem);
    if (!cadet || !item) return;

    issueItem({
      id: Date.now().toString(),
      cadetId: selectedCadet,
      cadetName: cadet.name,
      itemId: selectedItem,
      itemName: item.name,
      size: selectedSize,
      issueDate: new Date().toISOString().split('T')[0],
      returnDate: '',
    });

    Alert.alert('Success', `${item.name} issued to ${cadet.name}`);
    setSelectedCadet(null);
    setSelectedItem(null);
    setSelectedSize(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.formCard}>
        <Text style={styles.label}>Select Cadet</Text>
        <View style={styles.chipRow}>
          {activeCadets.map(c => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={c.id}
              style={[styles.chip, selectedCadet === c.id && styles.chipActive]}
              onPress={() => setSelectedCadet(c.id)}
            >
              <Text style={[styles.chipText, selectedCadet === c.id && styles.chipTextActive]}>
                {c.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Select Item</Text>
        <View style={styles.chipRow}>
          {inventory.map(item => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={item.id}
              style={[styles.chip, selectedItem === item.id && styles.chipActive]}
              onPress={() => {
                setSelectedItem(item.id);
                setSelectedSize(null);
              }}
            >
              <Text style={[styles.chipText, selectedItem === item.id && styles.chipTextActive]}>
                {item.name} ({item.stockAvailable})
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedItem && (
          <>
            <Text style={styles.label}>Select Size</Text>
            <View style={styles.chipRow}>
              {sizes.map(s => (
                <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
                  key={s}
                  style={[styles.chip, selectedSize === s && styles.chipActive]}
                  onPress={() => setSelectedSize(s)}
                >
                  <Text style={[styles.chipText, selectedSize === s && styles.chipTextActive]}>
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </View>

      <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.issueBtn} onPress={handleIssue} testID="issue-btn">
        <Text style={styles.issueBtnText}>Issue Item</Text>
      </TouchableOpacity>

      <Text style={styles.historyTitle}>Issue History</Text>
      {issueRecords.length === 0 ? (
        <Text style={styles.emptyText}>No items issued yet</Text>
      ) : (
        issueRecords.map(record => (
          <View key={record.id} style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyItem}>{record.itemName}</Text>
              <Text style={styles.historySize}>Size: {record.size}</Text>
            </View>
            <Text style={styles.historyCadet}>{record.cadetName}</Text>
            <Text style={styles.historyDate}>Issued: {record.issueDate}</Text>
          </View>
        ))
      )}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 16,
  },
  formCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    marginBottom: 6,
    marginTop: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.white,
  },
  issueBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  issueBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700' as const,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    marginTop: 24,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: 'center',
  },
  historyCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyItem: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  historySize: {
    fontSize: 12,
    color: Colors.textSecondary,
    backgroundColor: Colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  historyCadet: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  historyDate: {
    fontSize: 11,
    color: Colors.textLight,
    marginTop: 2,
  },
});
