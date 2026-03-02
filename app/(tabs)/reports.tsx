import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { FileText, Users, CalendarCheck, Tent, Package } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

type ReportType = 'cadets' | 'attendance' | 'camps' | 'inventory';

const reportOptions: { key: ReportType; label: string; icon: typeof FileText; color: string; bg: string }[] = [
  { key: 'cadets', label: 'Cadet Report', icon: Users, color: '#2E7D32', bg: '#E8F5E9' },
  { key: 'attendance', label: 'Attendance Report', icon: CalendarCheck, color: '#1565C0', bg: '#E3F2FD' },
  { key: 'camps', label: 'Camp Report', icon: Tent, color: '#E65100', bg: '#FFF3E0' },
  { key: 'inventory', label: 'Inventory Report', icon: Package, color: '#C62828', bg: '#FFEBEE' },
];

export default function ReportsScreen() {
  const { cadets, attendance, camps, inventory } = useApp();
  const [selected, setSelected] = useState<ReportType | null>(null);

  const renderReport = () => {
    if (!selected) return null;

    if (selected === 'cadets') {
      return (
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Name</Text>
            <Text style={[styles.th, { flex: 1 }]}>Rank</Text>
            <Text style={[styles.th, { flex: 1 }]}>Status</Text>
          </View>
          {cadets.map(c => (
            <View key={c.id} style={styles.tableRow}>
              <Text style={[styles.td, { flex: 2 }]}>{c.name}</Text>
              <Text style={[styles.td, { flex: 1 }]}>{c.rank}</Text>
              <Text style={[styles.td, { flex: 1, color: c.status === 'active' ? Colors.success : Colors.danger }]}>
                {c.status}
              </Text>
            </View>
          ))}
        </View>
      );
    }

    if (selected === 'attendance') {
      if (attendance.length === 0) {
        return <Text style={styles.noData}>No attendance data recorded</Text>;
      }
      return (
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 1 }]}>Date</Text>
            <Text style={[styles.th, { flex: 1 }]}>Present</Text>
            <Text style={[styles.th, { flex: 1 }]}>Absent</Text>
          </View>
          {attendance.map(r => {
            const present = r.entries.filter(e => e.present).length;
            const absent = r.entries.length - present;
            return (
              <View key={r.date} style={styles.tableRow}>
                <Text style={[styles.td, { flex: 1 }]}>{r.date}</Text>
                <Text style={[styles.td, { flex: 1, color: Colors.success }]}>{present}</Text>
                <Text style={[styles.td, { flex: 1, color: Colors.danger }]}>{absent}</Text>
              </View>
            );
          })}
        </View>
      );
    }

    if (selected === 'camps') {
      return (
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Name</Text>
            <Text style={[styles.th, { flex: 1 }]}>Type</Text>
            <Text style={[styles.th, { flex: 1 }]}>Status</Text>
          </View>
          {camps.map(c => (
            <View key={c.id} style={styles.tableRow}>
              <Text style={[styles.td, { flex: 2 }]} numberOfLines={1}>{c.name}</Text>
              <Text style={[styles.td, { flex: 1 }]}>{c.type}</Text>
              <Text style={[styles.td, { flex: 1 }]}>{c.status}</Text>
            </View>
          ))}
        </View>
      );
    }

    if (selected === 'inventory') {
      return (
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Item</Text>
            <Text style={[styles.th, { flex: 1 }]}>Stock</Text>
            <Text style={[styles.th, { flex: 1 }]}>Status</Text>
          </View>
          {inventory.map(i => {
            const isLow = i.stockAvailable <= i.lowStockThreshold;
            return (
              <View key={i.id} style={styles.tableRow}>
                <Text style={[styles.td, { flex: 2 }]}>{i.name}</Text>
                <Text style={[styles.td, { flex: 1 }]}>{i.stockAvailable}/{i.totalStock}</Text>
                <Text style={[styles.td, { flex: 1, color: isLow ? Colors.danger : Colors.success }]}>
                  {isLow ? 'Low' : 'OK'}
                </Text>
              </View>
            );
          })}
        </View>
      );
    }

    return null;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.optionsGrid}>
        {reportOptions.map(opt => {
          const Icon = opt.icon;
          return (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              key={opt.key}
              style={[styles.optionCard, selected === opt.key && styles.optionCardActive]}
              onPress={() => setSelected(opt.key)}
            >
              <View style={[styles.optionIcon, { backgroundColor: opt.bg }]}>
                <Icon size={20} color={opt.color} />
              </View>
              <Text style={styles.optionLabel}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {selected && (
        <View style={styles.reportSection}>
          <Text style={styles.reportTitle}>
            {reportOptions.find(r => r.key === selected)?.label}
          </Text>
          {renderReport()}
        </View>
      )}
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
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  optionCard: {
    width: '47%' as unknown as number,
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  optionCardActive: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  reportSection: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 12,
  },
  table: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  th: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  td: {
    fontSize: 12,
    color: Colors.text,
  },
  noData: {
    fontSize: 13,
    color: Colors.textLight,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
