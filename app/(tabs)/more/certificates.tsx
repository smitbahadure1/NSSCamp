import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Award } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

const events = [
  'Annual Training Camp',
  'Republic Day Parade',
  'Thal Sainik Camp',
  'Best Cadet Award',
  'Firing Competition',
  'Drill Championship',
];

export default function CertificatesScreen() {
  const { cadets } = useApp();
  const activeCadets = cadets.filter(c => c.status === 'active');

  const [selectedCadet, setSelectedCadet] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const cadet = cadets.find(c => c.id === selectedCadet);
  const today = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleGenerate = () => {
    if (selectedCadet && selectedEvent) {
      setShowPreview(true);
    }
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
              onPress={() => {
                setSelectedCadet(c.id);
                setShowPreview(false);
              }}
            >
              <Text style={[styles.chipText, selectedCadet === c.id && styles.chipTextActive]}>
                {c.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Select Event</Text>
        <View style={styles.chipRow}>
          {events.map(e => (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={e}
              style={[styles.chip, selectedEvent === e && styles.chipActive]}
              onPress={() => {
                setSelectedEvent(e);
                setShowPreview(false);
              }}
            >
              <Text style={[styles.chipText, selectedEvent === e && styles.chipTextActive]}>
                {e}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Issue Date</Text>
        <View style={styles.dateBox}>
          <Text style={styles.dateText}>{today}</Text>
        </View>
      </View>

      <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
        style={[styles.generateBtn, (!selectedCadet || !selectedEvent) && styles.generateBtnDisabled]}
        onPress={handleGenerate}
        disabled={!selectedCadet || !selectedEvent}
        testID="generate-cert-btn"
      >
        <Text style={styles.generateBtnText}>Generate Certificate Preview</Text>
      </TouchableOpacity>

      {showPreview && cadet && selectedEvent && (
        <View style={styles.certificate}>
          <View style={styles.certBorder}>
            <View style={styles.certHeader}>
              <Award size={36} color={Colors.accent} />
              <Text style={styles.certTitle}>CERTIFICATE</Text>
              <Text style={styles.certSubtitle}>National Cadet Corps</Text>
            </View>

            <View style={styles.certDivider} />

            <Text style={styles.certBody}>This is to certify that</Text>
            <Text style={styles.certName}>{cadet.name}</Text>
            <Text style={styles.certBody}>
              Cadet ID: {cadet.cadetId}
            </Text>
            <Text style={styles.certBody}>
              has successfully participated in
            </Text>
            <Text style={styles.certEvent}>{selectedEvent}</Text>
            <Text style={styles.certBody}>
              on {today}
            </Text>

            <View style={styles.certDivider} />

            <View style={styles.certFooter}>
              <View style={styles.signatureBlock}>
                <View style={styles.signatureLine} />
                <Text style={styles.signatureLabel}>Commanding Officer</Text>
              </View>
              <View style={styles.signatureBlock}>
                <View style={styles.signatureLine} />
                <Text style={styles.signatureLabel}>Unit Incharge</Text>
              </View>
            </View>
          </View>
        </View>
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
  dateBox: {
    backgroundColor: Colors.background,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dateText: {
    fontSize: 15,
    color: Colors.text,
  },
  generateBtn: {
    backgroundColor: Colors.accent,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  generateBtnDisabled: {
    opacity: 0.5,
  },
  generateBtnText: {
    color: Colors.primaryDark,
    fontSize: 16,
    fontWeight: '700' as const,
  },
  certificate: {
    marginTop: 24,
    backgroundColor: '#FFFFF5',
    borderRadius: 8,
    padding: 4,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  certBorder: {
    borderWidth: 1,
    borderColor: Colors.accentLight,
    borderRadius: 6,
    padding: 24,
    alignItems: 'center',
  },
  certHeader: {
    alignItems: 'center',
    marginBottom: 4,
  },
  certTitle: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: Colors.primaryDark,
    letterSpacing: 4,
    marginTop: 8,
  },
  certSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    letterSpacing: 1,
    marginTop: 2,
  },
  certDivider: {
    width: '80%',
    height: 1,
    backgroundColor: Colors.accentLight,
    marginVertical: 16,
  },
  certBody: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginVertical: 2,
  },
  certName: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.primary,
    marginVertical: 8,
    textAlign: 'center',
  },
  certEvent: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.accent,
    marginVertical: 6,
    textAlign: 'center',
  },
  certFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 8,
  },
  signatureBlock: {
    alignItems: 'center',
  },
  signatureLine: {
    width: 100,
    height: 1,
    backgroundColor: Colors.textLight,
    marginBottom: 6,
  },
  signatureLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    fontWeight: '500' as const,
  },
});
