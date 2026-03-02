import * as Haptics from 'expo-haptics';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, Calendar, Plus, Users } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

const statusColors: Record<string, { bg: string; text: string }> = {
  upcoming: { bg: '#E3F2FD', text: '#1565C0' },
  ongoing: { bg: '#E8F5E9', text: '#2E7D32' },
  completed: { bg: '#ECEFF1', text: '#546E7A' },
};

export default function CampListScreen() {
  const router = useRouter();
  const { camps } = useApp();

  return (
    <View style={styles.container}>
      <FlatList
        data={camps}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No camps created yet</Text>
          </View>
        }
        renderItem={({ item }) => {
          const colors = statusColors[item.status] || statusColors.upcoming;
          return (
            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
              style={styles.campCard}
              onPress={() => router.push(`/camps/${item.id}`)}
              activeOpacity={0.7}
            >
              <View style={styles.campHeader}>
                <View style={styles.typeTag}>
                  <Text style={styles.typeText}>{item.type}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                  <Text style={[styles.statusText, { color: colors.text }]}>
                    {item.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.campName}>{item.name}</Text>
              <View style={styles.detailRow}>
                <MapPin size={14} color={Colors.textSecondary} />
                <Text style={styles.detailText}>{item.location}</Text>
              </View>
              <View style={styles.detailRow}>
                <Calendar size={14} color={Colors.textSecondary} />
                <Text style={styles.detailText}>
                  {new Date(item.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  {' — '}
                  {new Date(item.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Users size={14} color={Colors.textSecondary} />
                <Text style={styles.detailText}>
                  {item.assignedCadets.length} cadet{item.assignedCadets.length !== 1 ? 's' : ''} assigned
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
        style={styles.fab}
        onPress={() => router.push('/camps/add')}
        testID="add-camp-btn"
      >
        <Plus size={24} color={Colors.white} />
      </TouchableOpacity>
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
    paddingBottom: 80,
  },
  campCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  campHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeTag: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700' as const,
    letterSpacing: 0.5,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600' as const,
    textTransform: 'capitalize' as const,
  },
  campName: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  detailText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textLight,
  },
});
