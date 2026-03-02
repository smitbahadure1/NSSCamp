import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

export default function AttendanceSummaryScreen() {
  const { cadets, getCadetAttendanceSummary } = useApp();
  const activeCadets = cadets.filter(c => c.status === 'active');

  return (
    <View style={styles.container}>
      <FlatList
        data={activeCadets}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No attendance data recorded yet</Text>
            <Text style={styles.emptySubtext}>Mark attendance first to see summaries</Text>
          </View>
        }
        renderItem={({ item }) => {
          const summary = getCadetAttendanceSummary(item.id);
          const barWidth = summary.percentage > 0 ? `${summary.percentage}%` : '0%';
          const barColor =
            summary.percentage >= 75
              ? Colors.success
              : summary.percentage >= 50
              ? Colors.warning
              : Colors.danger;

          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cadetAvatar}>
                  <Text style={styles.avatarText}>
                    {item.name.split(' ').map(n => n[0]).join('')}
                  </Text>
                </View>
                <View style={styles.cadetInfo}>
                  <Text style={styles.cadetName}>{item.name}</Text>
                  <Text style={styles.cadetMeta}>{item.cadetId}</Text>
                </View>
                <View style={[styles.percentBadge, { backgroundColor: barColor + '20' }]}>
                  <Text style={[styles.percentText, { color: barColor }]}>
                    {summary.percentage}%
                  </Text>
                </View>
              </View>
              <View style={styles.barContainer}>
                <View style={[styles.bar, { width: barWidth as unknown as number, backgroundColor: barColor }]} />
              </View>
              <View style={styles.statsRow}>
                <Text style={styles.statText}>
                  <Text style={{ color: Colors.success }}>Present: {summary.present}</Text>
                  {'  •  '}
                  <Text style={{ color: Colors.danger }}>Absent: {summary.absent}</Text>
                  {'  •  '}
                  <Text style={{ color: Colors.textSecondary }}>Total: {summary.total}</Text>
                </Text>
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
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  cadetMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  percentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  percentText: {
    fontSize: 14,
    fontWeight: '700' as const,
  },
  barContainer: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    marginBottom: 8,
  },
  bar: {
    height: 8,
    borderRadius: 4,
  },
  statsRow: {
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    fontWeight: '500' as const,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
  emptySubtext: {
    fontSize: 13,
    color: Colors.textLight,
    marginTop: 4,
  },
});
