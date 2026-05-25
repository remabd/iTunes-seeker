import type { Song } from '../types/song';

type RawTrack = {
  wrapperType?: string;
  kind?: string;
  trackId?: number;
  trackName?: string;
  artistName?: string;
  collectionName?: string;
  artworkUrl100?: string;
  releaseDate?: string;
  previewUrl?: string;
};

type SearchResponse = {
  resultCount: number;
  results: RawTrack[];
};

export async function searchSongs(term: string): Promise<Song[]> {
  const trimmed = term.trim();
  if (!trimmed) return [];

  const url = `https://itunes.apple.com/search?media=music&entity=musicTrack&limit=50&term=${encodeURIComponent(trimmed)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`iTunes API error: ${res.status}`);

  const data: SearchResponse = await res.json();
  return data.results
    .filter(
      (r): r is RawTrack & { trackId: number; trackName: string } =>
        typeof r.trackId === 'number' && typeof r.trackName === 'string',
    )
    .map((r) => ({
      trackId: r.trackId,
      trackName: r.trackName,
      artistName: r.artistName ?? '',
      collectionName: r.collectionName ?? '',
      artworkUrl100: r.artworkUrl100 ?? '',
      releaseDate: r.releaseDate ?? '',
      previewUrl: r.previewUrl,
    }));
}
