import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import SongRow from '../components/SongRow';
import { searchSongs } from '../api/itunes';
import type { RootStackParamList } from '../navigation/types';
import type { Song } from '../types/song';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function SearchScreen() {
  const navigation = useNavigation<Nav>();
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const onSearch = async () => {
    if (!term.trim()) return;
    setLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const songs = await searchSongs(term);
      setResults(songs);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Search failed');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Artist or track"
          placeholderTextColor="#888"
          value={term}
          onChangeText={setTerm}
          onSubmitEditing={onSearch}
          returnKeyType="search"
          autoCapitalize="none"
        />
        <Pressable onPress={onSearch} style={styles.button}>
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} color="#1DB954" />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(s) => String(s.trackId)}
          renderItem={({ item }) => (
            <SongRow
              song={item}
              onPress={() =>
                navigation.navigate('SongDetails', { song: item })
              }
            />
          )}
          ListEmptyComponent={
            hasSearched ? (
              <Text style={styles.message}>No results</Text>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  searchBar: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#1f1f1f',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#1DB954',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: { color: '#000', fontWeight: '700' },
  loader: { marginTop: 24 },
  message: { color: '#888', textAlign: 'center', marginTop: 24 },
});
