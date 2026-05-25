import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  value: number;
  onChange?: (rating: number) => void;
  size?: number;
};

const STARS = [1, 2, 3, 4, 5];

export default function StarRating({ value, onChange, size = 28 }: Props) {
  return (
    <View style={styles.row}>
      {STARS.map((n) => {
        const filled = n <= value;
        const star = (
          <Ionicons
            name={filled ? 'star' : 'star-outline'}
            size={size}
            color={filled ? '#FFC107' : '#777'}
          />
        );
        if (!onChange) return <View key={n}>{star}</View>;
        return (
          <Pressable
            key={n}
            onPress={() => onChange(value === n ? 0 : n)}
            hitSlop={6}
          >
            {star}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
});
