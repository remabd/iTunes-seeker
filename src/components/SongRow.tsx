import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Song } from '../types/song';

type Props = {
  song: Song;
  onPress: () => void;
  trailing?: React.ReactNode;
};

export default function SongRow({ song, onPress, trailing }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      {song.artworkUrl100 ? (
        <Image source={{ uri: song.artworkUrl100 }} style={styles.artwork} />
      ) : (
        <View style={[styles.artwork, styles.artworkFallback]} />
      )}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {song.trackName}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {song.artistName}
        </Text>
      </View>
      {trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 12,
  },
  artwork: { width: 56, height: 56, borderRadius: 4 },
  artworkFallback: { backgroundColor: '#333' },
  info: { flex: 1 },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  subtitle: { color: '#bbb', fontSize: 13, marginTop: 2 },
});
