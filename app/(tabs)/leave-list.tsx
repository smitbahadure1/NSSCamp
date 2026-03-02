import * as Haptics from 'expo-haptics';
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

const statusConfig: Record<string, { bg: string; text: string }> = {
    pending: { bg: '#FFF3E0', text: '#E65100' },
    approved: { bg: '#E8F5E9', text: '#2E7D32' },
    rejected: { bg: '#FFEBEE', text: '#C62828' },
};

export default function LeaveListScreen() {
    const router = useRouter();
    const { leaves, updateLeaveStatus, role } = useApp();

    return (
        <View style={styles.container}>
            <FlatList
                data={leaves}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No leave requests</Text>
                    </View>
                }
                renderItem={({ item }) => {
                    const config = statusConfig[item.status] || statusConfig.pending;
                    return (
                        <View style={styles.card}>
                            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                                style={styles.cardHeader}
                                onPress={() => {
                                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                    router.push({ pathname: '/cadets/[id]', params: { id: item.cadetId } } as any);
                                }}
                                activeOpacity={0.6}
                            >
                                <Text style={styles.cadetName}>{item.cadetName}</Text>
                                <View style={[styles.statusBadge, { backgroundColor: config.bg }]}>
                                    <Text style={[styles.statusText, { color: config.text }]}>
                                        {item.status}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                            <Text style={styles.dates}>
                                {item.fromDate} → {item.toDate}
                            </Text>
                            <Text style={styles.reason}>{item.reason}</Text>

                            {item.status === 'pending' && role !== 'cadet' && (
                                <View style={styles.actionRow}>
                                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                                        style={[styles.actionBtn, styles.approveBtn]}
                                        onPress={() => updateLeaveStatus(item.id, 'approved')}
                                    >
                                        <Text style={styles.approveBtnText}>Approve</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                                        style={[styles.actionBtn, styles.rejectBtn]}
                                        onPress={() => updateLeaveStatus(item.id, 'rejected')}
                                    >
                                        <Text style={styles.rejectBtnText}>Reject</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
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
        marginBottom: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    cadetName: {
        fontSize: 15,
        fontWeight: '600' as const,
        color: Colors.text,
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
    dates: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    reason: {
        fontSize: 13,
        color: Colors.textSecondary,
        fontStyle: 'italic',
    },
    actionRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 12,
    },
    actionBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    approveBtn: {
        backgroundColor: '#E8F5E9',
    },
    rejectBtn: {
        backgroundColor: '#FFEBEE',
    },
    approveBtnText: {
        fontSize: 13,
        fontWeight: '600' as const,
        color: '#2E7D32',
    },
    rejectBtnText: {
        fontSize: 13,
        fontWeight: '600' as const,
        color: '#C62828',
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
