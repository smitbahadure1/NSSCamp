import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import {
    UsersRound,
    CalendarDays,
    Map,
    AlertTriangle,
    Box,
    UserPlus,
    ClipboardCheck,
    MapPinPlus,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

export default function DashboardScreen() {
    const router = useRouter();
    const { activeCadets, todayPresent, upcomingCamps, lowStockCount, cadets, role } = useApp();

    const summaryCards = [
        {
            label: 'Total Cadets',
            value: activeCadets.toString(),
            icon: <UsersRound size={22} color={Colors.primary} />,
            bg: '#E0F2F1', // Teal light
        },
        {
            label: 'Present Today',
            value: todayPresent.toString(),
            icon: <CalendarDays size={22} color={Colors.accent} />,
            bg: '#FBE9E7', // Coral light
        },
        {
            label: 'Upcoming Camps',
            value: upcomingCamps.toString(),
            icon: <Map size={22} color={Colors.textSecondary} />,
            bg: '#ECEFF1', // Blue-grey light
        },
        {
            label: 'Low Stock Items',
            value: lowStockCount.toString(),
            icon: <Box size={22} color={Colors.warning} />,
            bg: '#FFF8E1', // Warning light
        },
    ];

    const lowAttendanceCadets = cadets.filter(c => c.status === 'active').slice(0, 3);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.greeting}>
                <Text style={styles.greetingText}>Welcome, {role === 'admin' ? 'Admin' : role === 'trainer' ? 'Trainer' : 'Cadet'}!</Text>
                <Text style={styles.dateText}>
                    {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </Text>
            </View>

            {role !== 'cadet' && (
                <View style={styles.cardGrid}>
                    {summaryCards.map((card, index) => (
                        <View key={index} style={styles.summaryCard}>
                            <View style={[styles.cardIconWrap, { backgroundColor: card.bg }]}>
                                {card.icon}
                            </View>
                            <Text style={styles.cardValue}>{card.value}</Text>
                            <Text style={styles.cardLabel}>{card.label}</Text>
                        </View>
                    ))}
                </View>
            )}

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
            </View>

            {role !== 'cadet' ? (
                <View style={styles.quickActions}>
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        style={styles.actionBtn}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push('/cadets/add');
                        }}
                        testID="quick-add-cadet"
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#E0F2F1' }]}>
                            <UserPlus size={20} color={Colors.primary} />
                        </View>
                        <Text style={styles.actionLabel}>Add Cadet</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        style={styles.actionBtn}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push('/attendance');
                        }}
                        testID="quick-attendance"
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#FBE9E7' }]}>
                            <ClipboardCheck size={20} color={Colors.accent} />
                        </View>
                        <Text style={styles.actionLabel}>Mark Attendance</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        style={styles.actionBtn}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push('/camps/add');
                        }}
                        testID="quick-create-camp"
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#ECEFF1' }]}>
                            <MapPinPlus size={20} color={Colors.textSecondary} />
                        </View>
                        <Text style={styles.actionLabel}>Create Camp</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.quickActions}>
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        style={styles.actionBtn}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push('/camps');
                        }}
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#ECEFF1' }]}>
                            <Map size={20} color={Colors.primary} />
                        </View>
                        <Text style={styles.actionLabel}>Find Camps</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        style={styles.actionBtn}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push('/leave-request');
                        }}
                    >
                        <View style={[styles.actionIcon, { backgroundColor: '#FBE9E7' }]}>
                            <CalendarDays size={20} color={Colors.accent} />
                        </View>
                        <Text style={styles.actionLabel}>Request Leave</Text>
                    </TouchableOpacity>
                </View>
            )}

            {role !== 'cadet' && (
                <>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Alerts</Text>
                    </View>
                    {lowStockCount > 0 && (
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                            style={styles.alertCard}
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                                router.push('/inventory');
                            }}
                        >
                            <View style={styles.alertIconWrap}>
                                <AlertTriangle size={18} color={Colors.warning} />
                            </View>
                            <View style={styles.alertContent}>
                                <Text style={styles.alertTitle}>Low Inventory Stock</Text>
                                <Text style={styles.alertSubtitle}>
                                    {lowStockCount} {lowStockCount > 1 ? 'items' : 'item'} below threshold
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )}
                    {todayPresent === 0 && (
                        <View style={styles.alertCard}>
                            <View style={styles.alertIconWrap}>
                                <CalendarDays size={18} color={Colors.accent} />
                            </View>
                            <View style={styles.alertContent}>
                                <Text style={styles.alertTitle}>Attendance Not Marked</Text>
                                <Text style={styles.alertSubtitle}>Today&apos;s attendance is pending</Text>
                            </View>
                        </View>
                    )}
                </>
            )}

            {role !== 'cadet' && (
                <>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Cadets</Text>
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            router.push('/cadets');
                        }}>
                            <Text style={styles.seeAll}>View All</Text>
                        </TouchableOpacity>
                    </View>
                    {lowAttendanceCadets.map(cadet => (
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
                                    {cadet.name.split(' ').map(n => n[0]).join('')}
                                </Text>
                            </View>
                            <View style={styles.cadetInfo}>
                                <Text style={styles.cadetName}>{cadet.name}</Text>
                                <Text style={styles.cadetMeta}>{cadet.rank} • {cadet.unit}</Text>
                            </View>
                            <View style={[styles.statusBadge, cadet.status === 'active' ? styles.badgeActive : styles.badgeInactive]}>
                                <Text style={[styles.statusText, cadet.status === 'active' ? styles.statusActive : styles.statusInactive]}>
                                    {cadet.status}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </>
            )}

            <View style={{ height: 24 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    contentContainer: {
        padding: 16,
    },
    greeting: {
        marginBottom: 20,
    },
    greetingText: {
        fontSize: 22,
        fontWeight: '700' as const,
        color: Colors.text,
    },
    dateText: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    cardGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 24,
    },
    summaryCard: {
        width: '47%' as unknown as number,
        backgroundColor: Colors.card,
        borderRadius: 14,
        padding: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardIconWrap: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    cardValue: {
        fontSize: 26,
        fontWeight: '800' as const,
        color: Colors.text,
    },
    cardLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
        fontWeight: '500' as const,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700' as const,
        color: Colors.text,
    },
    seeAll: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '600' as const,
    },
    quickActions: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 24,
    },
    actionBtn: {
        flex: 1,
        backgroundColor: Colors.card,
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    actionIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    actionLabel: {
        fontSize: 11,
        fontWeight: '600' as const,
        color: Colors.text,
        textAlign: 'center',
    },
    alertCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    alertIconWrap: {
        width: 36,
        height: 36,
        borderRadius: 9,
        backgroundColor: '#FFF8E1',
        alignItems: 'center',
        justifyContent: 'center',
    },
    alertContent: {
        flex: 1,
        marginLeft: 12,
    },
    alertTitle: {
        fontSize: 14,
        fontWeight: '600' as const,
        color: Colors.text,
    },
    alertSubtitle: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 1,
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
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeActive: {
        backgroundColor: '#E8F5E9',
    },
    badgeInactive: {
        backgroundColor: '#FFEBEE',
    },
    statusText: {
        fontSize: 11,
        fontWeight: '600' as const,
        textTransform: 'capitalize' as const,
    },
    statusActive: {
        color: '#2E7D32',
    },
    statusInactive: {
        color: '#C62828',
    },
});
