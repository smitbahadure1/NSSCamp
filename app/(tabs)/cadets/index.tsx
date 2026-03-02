import * as Haptics from 'expo-haptics';
import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search, Plus, Filter } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import Colors from '@/constants/colors';
import { units, ranks } from '@/mocks/cadets';

export default function CadetListScreen() {
    const router = useRouter();
    const { cadets } = useApp();
    const [search, setSearch] = useState('');
    const [filterUnit, setFilterUnit] = useState<string | null>(null);
    const [filterRank, setFilterRank] = useState<string | null>(null);
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        return cadets.filter(c => {
            const matchSearch =
                c.name.toLowerCase().includes(search.toLowerCase()) ||
                c.cadetId.toLowerCase().includes(search.toLowerCase());
            const matchUnit = !filterUnit || c.unit === filterUnit;
            const matchRank = !filterRank || c.rank === filterRank;
            return matchSearch && matchUnit && matchRank;
        });
    }, [cadets, search, filterUnit, filterRank]);

    return (
        <View style={styles.container}>
            <View style={styles.searchRow}>
                <View style={styles.searchBar}>
                    <Search size={18} color={Colors.textLight} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search cadets..."
                        placeholderTextColor={Colors.textLight}
                        value={search}
                        onChangeText={setSearch}
                        testID="cadet-search"
                    />
                </View>
                <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                    style={[styles.filterBtn, showFilters && styles.filterBtnActive]}
                    onPress={() => setShowFilters(!showFilters)}
                >
                    <Filter size={18} color={showFilters ? Colors.white : Colors.primary} />
                </TouchableOpacity>
            </View>

            {showFilters && (
                <View style={styles.filterSection}>
                    <Text style={styles.filterLabel}>Unit</Text>
                    <View style={styles.chipRow}>
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                            style={[styles.chip, !filterUnit && styles.chipActive]}
                            onPress={() => setFilterUnit(null)}
                        >
                            <Text style={[styles.chipText, !filterUnit && styles.chipTextActive]}>All</Text>
                        </TouchableOpacity>
                        {units.map(unit => (
                            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                                key={unit}
                                style={[styles.chip, filterUnit === unit && styles.chipActive]}
                                onPress={() => setFilterUnit(filterUnit === unit ? null : unit)}
                            >
                                <Text style={[styles.chipText, filterUnit === unit && styles.chipTextActive]}>
                                    {unit.split(' ')[0]}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <Text style={styles.filterLabel}>Rank</Text>
                    <View style={styles.chipRow}>
                        <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                            style={[styles.chip, !filterRank && styles.chipActive]}
                            onPress={() => setFilterRank(null)}
                        >
                            <Text style={[styles.chipText, !filterRank && styles.chipTextActive]}>All</Text>
                        </TouchableOpacity>
                        {ranks.map(rank => (
                            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                                key={rank}
                                style={[styles.chip, filterRank === rank && styles.chipActive]}
                                onPress={() => setFilterRank(filterRank === rank ? null : rank)}
                            >
                                <Text style={[styles.chipText, filterRank === rank && styles.chipTextActive]}>
                                    {rank}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            )}

            <FlatList
                data={filtered}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No cadets found</Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                        style={styles.cadetCard}
                        onPress={() => router.push({ pathname: '/cadets/[id]', params: { id: item.id } } as any)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.cadetAvatar}>
                            <Text style={styles.avatarText}>
                                {item.name.split(' ').map(n => n[0]).join('')}
                            </Text>
                        </View>
                        <View style={styles.cadetInfo}>
                            <Text style={styles.cadetName}>{item.name}</Text>
                            <Text style={styles.cadetMeta}>{item.cadetId}</Text>
                            <View style={styles.tagRow}>
                                <View style={styles.tag}>
                                    <Text style={styles.tagText}>{item.rank}</Text>
                                </View>
                                <View style={[styles.tag, styles.tagUnit]}>
                                    <Text style={[styles.tagText, styles.tagUnitText]}>
                                        {item.unit.split(' ')[0]}
                                    </Text>
                                </View>
                            </View>
                        </View>
                        <View
                            style={[
                                styles.statusDot,
                                { backgroundColor: item.status === 'active' ? Colors.success : Colors.danger },
                            ]}
                        />
                    </TouchableOpacity>
                )}
            />

            <TouchableOpacity onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                style={styles.fab}
                onPress={() => router.push('/cadets/add')}
                testID="add-cadet-btn"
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
    searchRow: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        gap: 10,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 44,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: Colors.text,
    },
    filterBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: Colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    filterBtnActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    filterSection: {
        paddingHorizontal: 16,
        paddingBottom: 8,
    },
    filterLabel: {
        fontSize: 12,
        fontWeight: '600' as const,
        color: Colors.textSecondary,
        marginBottom: 6,
        marginTop: 8,
    },
    chipRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: Colors.card,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    chipActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    chipText: {
        fontSize: 12,
        fontWeight: '500' as const,
        color: Colors.textSecondary,
    },
    chipTextActive: {
        color: Colors.white,
    },
    list: {
        padding: 16,
        paddingBottom: 80,
    },
    cadetCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cadetAvatar: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: Colors.white,
        fontSize: 15,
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
        marginTop: 1,
    },
    tagRow: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 6,
    },
    tag: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        backgroundColor: '#E8F5E9',
    },
    tagText: {
        fontSize: 10,
        fontWeight: '600' as const,
        color: Colors.primary,
    },
    tagUnit: {
        backgroundColor: '#FFF3E0',
    },
    tagUnitText: {
        color: '#E65100',
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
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
