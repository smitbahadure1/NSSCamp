import * as Haptics from 'expo-haptics';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
    Package,
    SendHorizontal,
    Award,
    TrendingUp,
    FileText,
    CalendarOff,
    ClipboardList,
    UserCircle,
} from 'lucide-react-native';
import Colors from '@/constants/colors';

const menuItems = [
    {
        label: 'Inventory',
        subtitle: 'Manage uniform & equipment stock',
        icon: Package,
        route: '/inventory',
        color: '#2E7D32',
        bg: '#E8F5E9',
    },
    {
        label: 'Issue Item',
        subtitle: 'Issue items to cadets',
        icon: SendHorizontal,
        route: '/issue-item',
        color: '#1565C0',
        bg: '#E3F2FD',
    },
    {
        label: 'Certificates',
        subtitle: 'Generate certificate previews',
        icon: Award,
        route: '/more/certificates',
        color: '#C9A84C',
        bg: '#FFF8E1',
    },
    {
        label: 'Performance',
        subtitle: 'Track cadet performance scores',
        icon: TrendingUp,
        route: '/performance',
        color: '#E65100',
        bg: '#FFF3E0',
    },
    {
        label: 'Reports',
        subtitle: 'View detailed reports',
        icon: FileText,
        route: '/reports',
        color: '#6A1B9A',
        bg: '#F3E5F5',
    },
    {
        label: 'Leave Request',
        subtitle: 'Submit a new leave request',
        icon: CalendarOff,
        route: '/leave-request',
        color: '#C62828',
        bg: '#FFEBEE',
    },
    {
        label: 'Leave Management',
        subtitle: 'View & manage leave requests',
        icon: ClipboardList,
        route: '/leave-list',
        color: '#00695C',
        bg: '#E0F2F1',
    },
    {
        label: 'Profile',
        subtitle: 'Your profile & app settings',
        icon: UserCircle,
        route: '/profile',
        color: '#37474F',
        bg: '#ECEFF1',
    },
];

export default function MoreScreen() {
    const router = useRouter();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.grid}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} 
                            key={item.label}
                            style={styles.menuCard}
                            onPress={() => router.push(item.route as never)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.iconWrap, { backgroundColor: item.bg }]}>
                                <Icon size={24} color={item.color} />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Text style={styles.menuSubtitle} numberOfLines={2}>{item.subtitle}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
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
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    menuCard: {
        width: '47%' as unknown as number,
        backgroundColor: Colors.card,
        borderRadius: 14,
        padding: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    iconWrap: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    menuLabel: {
        fontSize: 14,
        fontWeight: '700' as const,
        color: Colors.text,
        marginBottom: 2,
    },
    menuSubtitle: {
        fontSize: 11,
        color: Colors.textSecondary,
        lineHeight: 15,
    },
});
