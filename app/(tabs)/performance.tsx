import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';

function getGrade(avg: number): { grade: string; color: string; bg: string } {
    if (avg >= 85) return { grade: 'A', color: '#2E7D32', bg: '#E8F5E9' };
    if (avg >= 70) return { grade: 'B', color: '#1565C0', bg: '#E3F2FD' };
    return { grade: 'C', color: '#E65100', bg: '#FFF3E0' };
}

export default function PerformanceScreen() {
    const router = useRouter();
    const { performance } = useApp();

    return (
        <View style={styles.container}>
            <FlatList
                data={performance}
                keyExtractor={item => item.cadetId}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => {
                    const avg = Math.round(
                        (item.drillMarks + item.firingScore + item.physicalTest + item.examScore) / 4
                    );
                    const gradeInfo = getGrade(avg);

                    return (
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                            key={item.cadetId}
                            style={styles.card}
                            onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                                router.push({ pathname: '/cadets/[id]', params: { id: item.cadetId } } as any);
                            }}
                            activeOpacity={0.7}
                        >
                            <View style={styles.cardHeader}>
                                <View style={styles.cadetAvatar}>
                                    <Text style={styles.avatarText}>
                                        {item.cadetName.split(' ').map((n: string) => n[0]).join('')}
                                    </Text>
                                </View>
                                <View style={styles.cadetInfo}>
                                    <Text style={styles.cadetName}>{item.cadetName}</Text>
                                    <Text style={styles.avgText}>Average: {avg}%</Text>
                                </View>
                                <View style={[styles.gradeBadge, { backgroundColor: gradeInfo.bg }]}>
                                    <Text style={[styles.gradeText, { color: gradeInfo.color }]}>
                                        {gradeInfo.grade}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.scoresGrid}>
                                <ScoreBar label="Drill" score={item.drillMarks} />
                                <ScoreBar label="Firing" score={item.firingScore} />
                                <ScoreBar label="Physical" score={item.physicalTest} />
                                <ScoreBar label="Exam" score={item.examScore} />
                            </View>
                        </TouchableOpacity>
                    );
                }}
            />
        </View>
    );
}

function ScoreBar({ label, score }: { label: string; score: number }) {
    const barColor =
        score >= 85 ? Colors.success : score >= 70 ? '#1565C0' : Colors.warning;
    return (
        <View style={styles.scoreRow}>
            <Text style={styles.scoreLabel}>{label}</Text>
            <View style={styles.scoreBarContainer}>
                <View
                    style={[
                        styles.scoreBar,
                        { width: `${score}%` as unknown as number, backgroundColor: barColor },
                    ]}
                />
            </View>
            <Text style={styles.scoreValue}>{score}</Text>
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
        marginBottom: 14,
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
        fontSize: 15,
        fontWeight: '600' as const,
        color: Colors.text,
    },
    avgText: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 1,
    },
    gradeBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    gradeText: {
        fontSize: 20,
        fontWeight: '800' as const,
    },
    scoresGrid: {
        gap: 8,
    },
    scoreRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    scoreLabel: {
        width: 60,
        fontSize: 12,
        fontWeight: '500' as const,
        color: Colors.textSecondary,
    },
    scoreBarContainer: {
        flex: 1,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.surface,
        overflow: 'hidden',
    },
    scoreBar: {
        height: 8,
        borderRadius: 4,
    },
    scoreValue: {
        width: 30,
        fontSize: 12,
        fontWeight: '600' as const,
        color: Colors.text,
        textAlign: 'right',
    },
});
