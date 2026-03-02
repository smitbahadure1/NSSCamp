import * as Haptics from 'expo-haptics';
import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
    StatusBar,
    SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Command, Briefcase, UserCircle2, ArrowRight } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';

import Colors from '@/constants/colors';

const roles: { key: UserRole; label: string; description: string; Icon: React.ElementType }[] = [
    {
        key: 'admin',
        label: 'Administrator',
        description: 'System configuration & full oversight',
        Icon: Command,
    },
    {
        key: 'trainer',
        label: 'Commanding Officer',
        description: 'Manage squads & mark attendances',
        Icon: Briefcase,
    },
    {
        key: 'cadet',
        label: 'Cadet Profile',
        description: 'View personal records & submit requests',
        Icon: UserCircle2,
    },
];

export default function RoleSelectionScreen() {
    const router = useRouter();
    const { setRole } = useApp();

    // Clean, modern animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnims = useRef(roles.map(() => new Animated.Value(20))).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();

        const staggerAnimations = roles.map((_, i) =>
            Animated.timing(slideAnims[i], {
                toValue: 0,
                duration: 500,
                delay: 300 + (i * 100),
                useNativeDriver: true,
            })
        );

        Animated.stagger(100, staggerAnimations).start();
    }, [fadeAnim, slideAnims]);

    const handleRoleSelect = (role: UserRole) => {
        router.push({ pathname: '/login', params: { role } });

    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

            <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
                <View style={styles.header}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>SMART NCC V1.0</Text>
                    </View>
                    <Text style={styles.title}>Select your portal</Text>
                    <Text style={styles.subtitle}>
                        Choose how you want to interact with the management system today.
                    </Text>
                </View>

                <View style={styles.cardsContainer}>
                    {roles.map((role, index) => {
                        const Icon = role.Icon;
                        return (
                            <Animated.View
                                key={role.key}
                                style={{
                                    transform: [{ translateY: slideAnims[index] }],
                                }}
                            >
                                <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                                    style={styles.card}
                                    onPress={() => handleRoleSelect(role.key)}
                                    activeOpacity={0.7}
                                    testID={`role-${role.key}`}
                                >
                                    <View style={styles.iconContainer}>
                                        <Icon size={24} color={Colors.primary} strokeWidth={2.5} />
                                    </View>

                                    <View style={styles.cardContent}>
                                        <Text style={styles.cardTitle}>{role.label}</Text>
                                        <Text style={styles.cardDescription}>{role.description}</Text>
                                    </View>

                                    <View style={styles.arrowContainer}>
                                        <ArrowRight size={20} color={Colors.textLight} />
                                    </View>
                                </TouchableOpacity>
                            </Animated.View>
                        );
                    })}
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Secured by Rork Enterprise</Text>
                </View>
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    container: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    header: {
        marginBottom: 48,
        marginTop: 20,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: Colors.surface,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 24,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: Colors.textSecondary,
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        color: Colors.text,
        letterSpacing: -1,
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        lineHeight: 24,
        paddingRight: 20,
    },
    cardsContainer: {
        gap: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
        elevation: 2,
    },
    iconContainer: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardContent: {
        flex: 1,
        marginLeft: 16,
        marginRight: 12,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 4,
    },
    cardDescription: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
    },
    arrowContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: Colors.textLight,
        fontWeight: '500',
    },
});
