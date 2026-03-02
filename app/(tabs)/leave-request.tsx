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

export default function LeaveRequestScreen() {
  const router = useRouter();
  const { cadets, addLeaveRequest, leaves } = useApp();
  const activeCadets = cadets.filter(c => c.status === 'active');

  const [selectedCadet, setSelectedCadet] = useState<string | null>(null);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = () => {
    if (!selectedCadet || !fromDate.trim() || !toDate.trim() || !reason.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    const cadet = cadets.find(c => c.id === selectedCadet);
    if (!cadet) return;

    addLeaveRequest({
      id: Date.now().toString(),
      cadetId: selectedCadet,
      cadetName: cadet.name,
      fromDate: fromDate.trim(),
      toDate: toDate.trim(),
      reason: reason.trim(),
      status: 'pending',
    });

    Alert.alert('Success', 'Leave request submitted', [
      { text: 'OK', onPress: () => router.back() },
    ]);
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

        <Text style={styles.label}>From Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          placeholder="2026-03-10"
          placeholderTextColor={Colors.textLight}
          value={fromDate}
          onChangeText={setFromDate}
        />

        <Text style={styles.label}>To Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          placeholder="2026-03-12"
          placeholderTextColor={Colors.textLight}
          value={toDate}
          onChangeText={setToDate}
        />

        <Text style={styles.label}>Reason</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter reason for leave"
          placeholderTextColor={Colors.textLight}
          multiline
          numberOfLines={4}
          value={reason}
          onChangeText={setReason}
        />
      </View>

      <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.submitBtn} onPress={handleSubmit} testID="submit-leave-btn">
        <Text style={styles.submitBtnText}>Submit Leave Request</Text>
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
  textArea: {
    minHeight: 88,
    textAlignVertical: 'top',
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
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  submitBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700' as const,
  },
});
