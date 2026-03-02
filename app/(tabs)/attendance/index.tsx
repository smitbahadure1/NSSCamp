import * as Haptics from 'expo-haptics';
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Save, BarChart3 } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

export default function AttendanceScreen() {
  const router = useRouter();
  const { cadets, saveAttendance, getAttendanceForDate } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const dateStr = selectedDate.toISOString().split('T')[0];
  const existingRecord = getAttendanceForDate(dateStr);

  const activeCadets = useMemo(() => cadets.filter(c => c.status === 'active'), [cadets]);

  const [entries, setEntries] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    activeCadets.forEach(c => {
      const existing = existingRecord?.entries.find(e => e.cadetId === c.id);
      initial[c.id] = existing ? existing.present : false;
    });
    return initial;
  });

  const toggleAttendance = (cadetId: string) => {
    setEntries(prev => ({ ...prev, [cadetId]: !prev[cadetId] }));
  };

  const navigateDate = (offset: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + offset);
    setSelectedDate(newDate);
    const newDateStr = newDate.toISOString().split('T')[0];
    const record = getAttendanceForDate(newDateStr);
    const newEntries: Record<string, boolean> = {};
    activeCadets.forEach(c => {
      const existing = record?.entries.find(e => e.cadetId === c.id);
      newEntries[c.id] = existing ? existing.present : false;
    });
    setEntries(newEntries);
  };

  const handleSave = () => {
    saveAttendance({
      date: dateStr,
      entries: Object.entries(entries).map(([cadetId, present]) => ({
        cadetId,
        present,
      })),
    });
    Alert.alert('Saved', `Attendance saved for ${selectedDate.toLocaleDateString('en-IN')}`);
  };

  const presentCount = Object.values(entries).filter(Boolean).length;
  const absentCount = activeCadets.length - presentCount;

  return (
    <View style={styles.container}>
      <View style={styles.dateNav}>
        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.navBtn} onPress={() => navigateDate(-1)}>
          <ChevronLeft size={20} color={Colors.primary} />
        </TouchableOpacity>
        <View style={styles.dateDisplay}>
          <Text style={styles.dateText}>
            {selectedDate.toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
        </View>
        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.navBtn} onPress={() => navigateDate(1)}>
          <ChevronRight size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: '#E8F5E9' }]}>
          <Text style={[styles.statValue, { color: '#2E7D32' }]}>{presentCount}</Text>
          <Text style={[styles.statLabel, { color: '#2E7D32' }]}>Present</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#FFEBEE' }]}>
          <Text style={[styles.statValue, { color: '#C62828' }]}>{absentCount}</Text>
          <Text style={[styles.statLabel, { color: '#C62828' }]}>Absent</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}>
          <Text style={[styles.statValue, { color: '#1565C0' }]}>{activeCadets.length}</Text>
          <Text style={[styles.statLabel, { color: '#1565C0' }]}>Total</Text>
        </View>
      </View>

      <FlatList
        data={activeCadets}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isPresent = entries[item.id] ?? false;
          return (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              style={[styles.attendanceRow, isPresent && styles.attendanceRowPresent]}
              onPress={() => toggleAttendance(item.id)}
              activeOpacity={0.7}
              testID={`attendance-${item.id}`}
            >
              <View style={styles.cadetAvatar}>
                <Text style={styles.avatarText}>
                  {item.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </View>
              <View style={styles.cadetInfo}>
                <Text style={styles.cadetName}>{item.name}</Text>
                <Text style={styles.cadetMeta}>{item.cadetId} • {item.rank}</Text>
              </View>
              <View style={[styles.toggle, isPresent && styles.toggleActive]}>
                <Text style={[styles.toggleText, isPresent && styles.toggleTextActive]}>
                  {isPresent ? '✓ Present' : '✗ Absent'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <View style={styles.bottomBar}>
        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
          style={styles.summaryBtn}
          onPress={() => router.push('/attendance/summary')}
        >
          <BarChart3 size={18} color={Colors.primary} />
          <Text style={styles.summaryBtnText}>Summary</Text>
        </TouchableOpacity>
        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}  style={styles.saveBtn} onPress={handleSave} testID="save-attendance-btn">
          <Save size={18} color={Colors.white} />
          <Text style={styles.saveBtnText}>Save Attendance</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dateDisplay: {
    flex: 1,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800' as const,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500' as const,
    marginTop: 1,
  },
  list: {
    padding: 16,
    paddingBottom: 80,
  },
  attendanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  attendanceRowPresent: {
    borderColor: '#A5D6A7',
    backgroundColor: '#FAFFF9',
  },
  cadetAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700' as const,
  },
  cadetInfo: {
    flex: 1,
    marginLeft: 12,
  },
  cadetName: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  cadetMeta: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  toggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFEBEE',
  },
  toggleActive: {
    backgroundColor: '#E8F5E9',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: '#C62828',
  },
  toggleTextActive: {
    color: '#2E7D32',
  },
  bottomBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  summaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  summaryBtnText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600' as const,
  },
  saveBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  saveBtnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600' as const,
  },
});
