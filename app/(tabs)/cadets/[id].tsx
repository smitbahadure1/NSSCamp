import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, User, MapPin, Calendar, Award, Hash, Edit3, Trash2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

export default function CadetDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { cadets, role } = useApp();

    const cadet = cadets.find(c => c.id === id);

    if (!cadet) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>Cadet not found</Text>
                <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} style={styles.backBtn} onPress={() => router.back()}>
                    <ArrowLeft size={20} color={Colors.primary} />
                    <Text style={styles.backBtnText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleDelete = () => {
        Alert.alert('Delete Cadet', 'Are you sure you want to remove this cadet from the system?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    // Mock delete completion
                    router.back();
                }
            }
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} onPress={() => router.back()} style={styles.backIcon}>
                    <ArrowLeft size={24} color={Colors.white} />
                </TouchableOpacity>
                <View style={styles.avatarWrap}>
                    <Text style={styles.avatarInitials}>
                        {cadet.name.split(' ').map(n => n[0]).join('')}
                    </Text>
                </View>
                <Text style={styles.name}>{cadet.name}</Text>
                <View style={styles.badgeRow}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{cadet.rank}</Text>
                    </View>
                    <View style={[styles.badge, styles.badgeActive]}>
                        <Text style={[styles.badgeText, styles.badgeTextActive]}>{cadet.status}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Profile Details</Text>

                    <View style={styles.detailRow}>
                        <View style={styles.iconBox}>
                            <Hash size={18} color={Colors.primary} />
                        </View>
                        <View style={styles.detailTextWrap}>
                            <Text style={styles.detailLabel}>Cadet ID Number</Text>
                            <Text style={styles.detailValue}>{cadet.cadetId}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.detailRow}>
                        <View style={styles.iconBox}>
                            <MapPin size={18} color={Colors.primary} />
                        </View>
                        <View style={styles.detailTextWrap}>
                            <Text style={styles.detailLabel}>Assigned Unit</Text>
                            <Text style={styles.detailValue}>{cadet.unit}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.detailRow}>
                        <View style={styles.iconBox}>
                            <Calendar size={18} color={Colors.primary} />
                        </View>
                        <View style={styles.detailTextWrap}>
                            <Text style={styles.detailLabel}>Joining Date</Text>
                            <Text style={styles.detailValue}>
                                {new Date(cadet.joiningDate).toLocaleDateString('en-IN', {
                                    year: 'numeric', month: 'short', day: 'numeric'
                                })}
                            </Text>
                        </View>
                    </View>
                </View>

                {role !== 'cadet' && (
                    <View style={styles.actionsBox}>
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} style={[styles.actionBtn, styles.editBtn]}>
                            <Edit3 size={18} color={Colors.primary} />
                            <Text style={styles.editBtnText}>Edit Profile</Text>
                        </TouchableOpacity>

                        {role === 'admin' && (
                            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} style={[styles.actionBtn, styles.deleteBtn]} onPress={handleDelete}>
                                <Trash2 size={18} color={Colors.danger} />
                                <Text style={styles.deleteBtnText}>Delete Cadet</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    centered: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background },
    errorText: { fontSize: 16, color: Colors.textSecondary, marginBottom: 16 },
    backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, padding: 12 },
    backBtnText: { color: Colors.primary, fontWeight: '600' },

    container: { flex: 1, backgroundColor: Colors.background },
    header: {
        backgroundColor: Colors.primary,
        paddingTop: 60,
        paddingBottom: 30,
        alignItems: 'center',
        position: 'relative',
    },
    backIcon: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 8 },
    avatarWrap: {
        width: 80, height: 80, borderRadius: 40,
        backgroundColor: Colors.white,
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 12,
    },
    avatarInitials: { fontSize: 32, fontWeight: '700', color: Colors.primary },
    name: { fontSize: 24, fontWeight: '700', color: Colors.white, marginBottom: 8 },
    badgeRow: { flexDirection: 'row', gap: 8 },
    badge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6,
    },
    badgeText: { color: Colors.white, fontSize: 12, fontWeight: '600', textTransform: 'uppercase' },
    badgeActive: { backgroundColor: Colors.accent },
    badgeTextActive: { color: Colors.white },

    content: { padding: 16, marginTop: -15 },
    section: {
        backgroundColor: Colors.card,
        borderRadius: 14, padding: 16,
        borderWidth: 1, borderColor: Colors.border,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2,
    },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.text, marginBottom: 16 },
    detailRow: { flexDirection: 'row', alignItems: 'center' },
    iconBox: {
        width: 38, height: 38, borderRadius: 10,
        backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center',
    },
    detailTextWrap: { flex: 1, marginLeft: 12 },
    detailLabel: { fontSize: 12, color: Colors.textSecondary, marginBottom: 2 },
    detailValue: { fontSize: 15, fontWeight: '600', color: Colors.text },
    divider: { height: 1, backgroundColor: Colors.border, marginVertical: 14, marginLeft: 50 },

    actionsBox: { flexDirection: 'row', gap: 10, marginTop: 20 },
    actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 12, borderWidth: 1 },
    editBtn: { backgroundColor: Colors.card, borderColor: Colors.primary },
    editBtnText: { color: Colors.primary, fontWeight: '600', fontSize: 15 },
    deleteBtn: { backgroundColor: '#FFEBEE', borderColor: '#FFCDD2' },
    deleteBtnText: { color: Colors.danger, fontWeight: '600', fontSize: 15 },
});
