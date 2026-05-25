import type { NavigatorScreenParams } from '@react-navigation/native';
import type { Song } from '../types/song';

export type TabsParamList = {
  Search: undefined;
  Favorites: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabsParamList>;
  SongDetails: { song: Song };
};
