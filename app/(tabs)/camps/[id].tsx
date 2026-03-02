import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MapPin, Calendar, User, Users } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

const statusColors: Record<string, { bg: string; text: string }> = {
    upcoming: { bg: '#E3F2FD', text: '#1565C0' },
    ongoing: { bg: '#E8F5E9', text: '#2E7D32' },
    completed: { bg: '#ECEFF1', text: '#546E7A' },
};

export default function CampDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { camps, cadets } = useApp();

    const camp = camps.find(c => c.id === id);
    if (!camp) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Camp not found</Text>
            </View>
        );
    }

    const colors = statusColors[camp.status] || statusColors.upcoming;
    const assignedCadetsList = cadets.filter(c => camp.assignedCadets.includes(c.id));

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.headerCard}>
                <View style={styles.headerTop}>
                    <View style={styles.typeTag}>
                        <Text style={styles.typeText}>{camp.type}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                        <Text style={[styles.statusText, { color: colors.text }]}>{camp.status}</Text>
                    </View>
                </View>
                <Text style={styles.campName}>{camp.name}</Text>

                <View style={styles.infoRow}>
                    <MapPin size={16} color={Colors.textSecondary} />
                    <Text style={styles.infoText}>{camp.location}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Calendar size={16} color={Colors.textSecondary} />
                    <Text style={styles.infoText}>
                        {new Date(camp.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        {' — '}
                        {new Date(camp.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </Text>
                </View>
                <View style={styles.infoRow}>
                    <User size={16} color={Colors.textSecondary} />
                    <Text style={styles.infoText}>Incharge: {camp.incharge}</Text>
                </View>
            </View>

            <View style={styles.sectionHeader}>
                <Users size={18} color={Colors.text} />
                <Text style={styles.sectionTitle}>
                    Assigned Cadets ({assignedCadetsList.length})
                </Text>
            </View>

            {assignedCadetsList.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No cadets assigned to this camp</Text>
                </View>
            ) : (
                assignedCadetsList.map(cadet => (
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        key={cadet.id}
                        style={styles.cadetRow}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push({ pathname: '/cadets/[id]', params: { id: cadet.id } } as any);
                        }}
                        activeOpacity={0.7}
                    >
                        <View style={styles.cadetAvatar}>
                            <Text style={styles.avatarText}>
                                {cadet.name.split(' ').map((n: string) => n[0]).join('')}
                            </Text>
                        </View>
                        <View style={styles.cadetInfo}>
                            <Text style={styles.cadetName}>{cadet.name}</Text>
                            <Text style={styles.cadetMeta}>{cadet.rank} • {cadet.unit}</Text>
                        </View>
                        <View style={[styles.participationBadge, { backgroundColor: '#E8F5E9' }]}>
                            <Text style={[styles.participationText, { color: '#2E7D32' }]}>Assigned</Text>
                        </View>
                    </TouchableOpacity>
                ))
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
    headerCard: {
        backgroundColor: Colors.card,
        borderRadius: 16,
        padding: 18,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    typeTag: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 6,
    },
    typeText: {
        color: Colors.white,
        fontSize: 12,
        fontWeight: '700' as const,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600' as const,
        textTransform: 'capitalize' as const,
    },
    campName: {
        fontSize: 20,
        fontWeight: '700' as const,
        color: Colors.text,
        marginBottom: 14,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 8,
    },
    infoText: {
        fontSize: 14,
        color: Colors.textSecondary,
        flex: 1,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700' as const,
        color: Colors.text,
    },
    cadetRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cadetAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: Colors.white,
        fontSize: 14,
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
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 1,
    },
    participationBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    participationText: {
        fontSize: 11,
        fontWeight: '600' as const,
    },
    emptyState: {
        alignItems: 'center',
        paddingTop: 40,
    },
    emptyText: {
        fontSize: 14,
        color: Colors.textLight,
    },
    errorText: {
        fontSize: 16,
        color: Colors.danger,
        textAlign: 'center',
        marginTop: 40,
    },
});
