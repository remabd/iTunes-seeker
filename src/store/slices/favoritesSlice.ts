import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Song } from '../../types/song';

export type FavoriteSong = Song & {
  addedAt: number;
  rating: number;
};

type FavoritesState = {
  items: Record<number, FavoriteSong>;
};

const initialState: FavoritesState = {
  items: {},
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<Song>) {
      const song = action.payload;
      if (state.items[song.trackId]) return;
      state.items[song.trackId] = {
        ...song,
        addedAt: Date.now(),
        rating: 0,
      };
    },
    removeFavorite(state, action: PayloadAction<number>) {
      delete state.items[action.payload];
    },
    setRating(
      state,
      action: PayloadAction<{ trackId: number; rating: number }>,
    ) {
      const fav = state.items[action.payload.trackId];
      if (fav) fav.rating = action.payload.rating;
    },
  },
});

export const { addFavorite, removeFavorite, setRating } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
