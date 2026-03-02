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
import { units, ranks, bloodGroups } from '@/mocks/cadets';

export default function AddCadetScreen() {
  const router = useRouter();
  const { addCadet, cadets } = useApp();

  const [name, setName] = useState('');
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [unit, setUnit] = useState(units[0]);
  const [rank, setRank] = useState(ranks[0]);
  const [bloodGroup, setBloodGroup] = useState(bloodGroups[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [medicalStatus, setMedicalStatus] = useState('Fit');

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter cadet name');
      return;
    }
    if (!enrollmentNo.trim()) {
      Alert.alert('Error', 'Please enter enrollment number');
      return;
    }

    const newId = (cadets.length + 1).toString();
    addCadet({
      id: newId,
      cadetId: `NCC-2026-${String(cadets.length + 1).padStart(3, '0')}`,
      name: name.trim(),
      enrollmentNo: enrollmentNo.trim(),
      unit,
      rank,
      bloodGroup,
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      joiningDate: new Date().toISOString().split('T')[0],
      medicalStatus,
      status: 'active',
    });

    Alert.alert('Success', 'Cadet added successfully', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.formCard}>
        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter full name"
          placeholderTextColor={Colors.textLight}
          value={name}
          onChangeText={setName}
          testID="cadet-name-input"
        />

        <Text style={styles.label}>Enrollment No. *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. EN-10242"
          placeholderTextColor={Colors.textLight}
          value={enrollmentNo}
          onChangeText={setEnrollmentNo}
        />

        <Text style={styles.label}>Unit</Text>
        <View style={styles.chipRow}>
          {units.map(u => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={u}
              style={[styles.chip, unit === u && styles.chipActive]}
              onPress={() => setUnit(u)}
            >
              <Text style={[styles.chipText, unit === u && styles.chipTextActive]}>
                {u.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Rank</Text>
        <View style={styles.chipRow}>
          {ranks.map(r => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={r}
              style={[styles.chip, rank === r && styles.chipActive]}
              onPress={() => setRank(r)}
            >
              <Text style={[styles.chipText, rank === r && styles.chipTextActive]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Blood Group</Text>
        <View style={styles.chipRow}>
          {bloodGroups.map(bg => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={bg}
              style={[styles.chip, bloodGroup === bg && styles.chipActive]}
              onPress={() => setBloodGroup(bg)}
            >
              <Text style={[styles.chipText, bloodGroup === bg && styles.chipTextActive]}>{bg}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          placeholder="Phone number"
          placeholderTextColor={Colors.textLight}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Email address"
          placeholderTextColor={Colors.textLight}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Full address"
          placeholderTextColor={Colors.textLight}
          multiline
          numberOfLines={3}
          value={address}
          onChangeText={setAddress}
        />

        <Text style={styles.label}>Medical Status</Text>
        <View style={styles.chipRow}>
          {['Fit', 'Under Review', 'Unfit'].map(ms => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={ms}
              style={[styles.chip, medicalStatus === ms && styles.chipActive]}
              onPress={() => setMedicalStatus(ms)}
            >
              <Text style={[styles.chipText, medicalStatus === ms && styles.chipTextActive]}>
                {ms}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.saveBtn} onPress={handleSave} testID="save-cadet-btn">
        <Text style={styles.saveBtnText}>Save Cadet</Text>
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
    minHeight: 72,
    textAlignVertical: 'top',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 14,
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
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.textSecondary,
  },
  chipTextActive: {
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
