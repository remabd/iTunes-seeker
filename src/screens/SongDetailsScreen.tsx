import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  addFavorite,
  removeFavorite,
  setRating,
} from '../store/slices/favoritesSlice';
import StarRating from '../components/StarRating';

type Props = NativeStackScreenProps<RootStackParamList, 'SongDetails'>;

function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString();
}

export default function SongDetailsScreen({ route }: Props) {
  const { song } = route.params;
  const dispatch = useAppDispatch();
  const favorite = useAppSelector((s) => s.favorites.items[song.trackId]);
  const isFavorite = Boolean(favorite);

  const artwork = song.artworkUrl100.replace('100x100', '300x300');

  const toggleFavorite = () => {
    if (isFavorite) dispatch(removeFavorite(song.trackId));
    else dispatch(addFavorite(song));
  };

  const onRate = (rating: number) => {
    dispatch(setRating({ trackId: song.trackId, rating }));
  };

  return (
    <View style={styles.container}>
      {artwork ? (
        <Image source={{ uri: artwork }} style={styles.artwork} />
      ) : (
        <View style={[styles.artwork, styles.artworkFallback]} />
      )}
      <Text style={styles.title}>{song.trackName}</Text>
      <Text style={styles.artist}>{song.artistName}</Text>
      <Text style={styles.meta}>{song.collectionName}</Text>
      <Text style={styles.meta}>{formatDate(song.releaseDate)}</Text>

      <Pressable onPress={toggleFavorite} style={styles.likeButton}>
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={32}
          color={isFavorite ? '#1DB954' : '#fff'}
        />
        <Text style={styles.likeLabel}>
          {isFavorite ? 'In favorites' : 'Add to favorites'}
        </Text>
      </Pressable>

      {isFavorite ? (
        <View style={styles.ratingBlock}>
          <Text style={styles.ratingLabel}>Your rating</Text>
          <StarRating value={favorite?.rating ?? 0} onChange={onRate} />
        </View>
      ) : (
        <Text style={styles.hint}>Add to favorites to rate this song.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    padding: 24,
  },
  artwork: { width: 220, height: 220, borderRadius: 8, marginBottom: 24 },
  artworkFallback: { backgroundColor: '#333' },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  artist: { color: '#1DB954', fontSize: 16, marginTop: 4 },
  meta: { color: '#bbb', fontSize: 14, marginTop: 2 },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 24,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#333',
  },
  likeLabel: { color: '#fff', fontSize: 14, fontWeight: '600' },
  ratingBlock: { marginTop: 24, alignItems: 'center', gap: 8 },
  ratingLabel: { color: '#bbb', fontSize: 13 },
  hint: { color: '#666', fontSize: 13, marginTop: 24, fontStyle: 'italic' },
});
