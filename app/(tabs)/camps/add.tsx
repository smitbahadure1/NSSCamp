import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';
import { campTypes } from '@/mocks/camps';

export default function AddCampScreen() {
  const router = useRouter();
  const { addCamp, camps, cadets } = useApp();

  const [name, setName] = useState('');
  const [type, setType] = useState<'ATC' | 'RDC' | 'TSC'>('ATC');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [incharge, setIncharge] = useState('');
  const [selectedCadets, setSelectedCadets] = useState<string[]>([]);

  const activeCadets = cadets.filter(c => c.status === 'active');

  const toggleCadet = (id: string) => {
    setSelectedCadets(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    if (!name.trim() || !location.trim() || !startDate.trim() || !endDate.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    addCamp({
      id: (camps.length + 1).toString(),
      name: name.trim(),
      type,
      location: location.trim(),
      startDate,
      endDate,
      incharge: incharge.trim(),
      status: 'upcoming',
      assignedCadets: selectedCadets,
    });

    Alert.alert('Success', 'Camp created successfully', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.formCard}>
        <Text style={styles.label}>Camp Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Annual Training Camp 2026"
          placeholderTextColor={Colors.textLight}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Type</Text>
        <View style={styles.chipRow}>
          {campTypes.map(t => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={t}
              style={[styles.chip, type === t && styles.chipActive]}
              onPress={() => setType(t)}
            >
              <Text style={[styles.chipText, type === t && styles.chipTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Location *</Text>
        <TextInput
          style={styles.input}
          placeholder="Camp location"
          placeholderTextColor={Colors.textLight}
          value={location}
          onChangeText={setLocation}
        />

        <Text style={styles.label}>Start Date * (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          placeholder="2026-04-01"
          placeholderTextColor={Colors.textLight}
          value={startDate}
          onChangeText={setStartDate}
        />

        <Text style={styles.label}>End Date * (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          placeholder="2026-04-15"
          placeholderTextColor={Colors.textLight}
          value={endDate}
          onChangeText={setEndDate}
        />

        <Text style={styles.label}>Incharge</Text>
        <TextInput
          style={styles.input}
          placeholder="Officer in charge"
          placeholderTextColor={Colors.textLight}
          value={incharge}
          onChangeText={setIncharge}
        />

        <Text style={styles.label}>Assign Cadets</Text>
        <View style={styles.cadetSelector}>
          {activeCadets.map(c => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={c.id}
              style={[styles.cadetChip, selectedCadets.includes(c.id) && styles.cadetChipActive]}
              onPress={() => toggleCadet(c.id)}
            >
              <Text
                style={[
                  styles.cadetChipText,
                  selectedCadets.includes(c.id) && styles.cadetChipTextActive,
                ]}
              >
                {c.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.saveBtn} onPress={handleSave} testID="save-camp-btn">
        <Text style={styles.saveBtnText}>Create Camp</Text>
      </TouchableOpacity>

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
  input: {
    backgroundColor: Colors.background,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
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
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.white,
  },
  cadetSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  cadetChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cadetChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  cadetChipText: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: Colors.textSecondary,
  },
  cadetChipTextActive: {
    color: Colors.white,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  saveBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700' as const,
  },
});
