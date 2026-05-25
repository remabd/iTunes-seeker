import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import SongRow from '../components/SongRow';
import StarRating from '../components/StarRating';
import { useAppSelector } from '../store/hooks';
import type { FavoriteSong } from '../store/slices/favoritesSlice';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

type SortKey = 'addedAt' | 'name' | 'rating';

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'addedAt', label: 'Added' },
  { key: 'name', label: 'Name' },
  { key: 'rating', label: 'Rating' },
];

function sortFavorites(items: FavoriteSong[], key: SortKey): FavoriteSong[] {
  const copy = [...items];
  switch (key) {
    case 'name':
      return copy.sort((a, b) => a.trackName.localeCompare(b.trackName));
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.addedAt - a.addedAt);
    case 'addedAt':
    default:
      return copy.sort((a, b) => b.addedAt - a.addedAt);
  }
}

export default function FavoritesScreen() {
  const navigation = useNavigation<Nav>();
  const items = useAppSelector((s) => s.favorites.items);
  const [sortKey, setSortKey] = useState<SortKey>('addedAt');

  const sorted = useMemo(
    () => sortFavorites(Object.values(items), sortKey),
    [items, sortKey],
  );

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorites</Text>
      </View>

      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sort by</Text>
        {SORTS.map((s) => {
          const active = s.key === sortKey;
          return (
            <Pressable
              key={s.key}
              onPress={() => setSortKey(s.key)}
              style={[styles.sortChip, active && styles.sortChipActive]}
            >
              <Text
                style={[
                  styles.sortChipText,
                  active && styles.sortChipTextActive,
                ]}
              >
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(s) => String(s.trackId)}
        renderItem={({ item }) => (
          <SongRow
            song={item}
            onPress={() =>
              navigation.navigate('SongDetails', { song: item })
            }
            trailing={<StarRating value={item.rating} size={14} />}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No favorites yet.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 },
  title: { color: '#fff', fontSize: 24, fontWeight: '700' },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  sortLabel: { color: '#888', fontSize: 13, marginRight: 4 },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  sortChipActive: { backgroundColor: '#1DB954', borderColor: '#1DB954' },
  sortChipText: { color: '#bbb', fontSize: 13 },
  sortChipTextActive: { color: '#000', fontWeight: '700' },
  empty: { color: '#888', textAlign: 'center', marginTop: 24 },
});
