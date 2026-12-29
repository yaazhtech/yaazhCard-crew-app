import { Text, View } from 'react-native';

import type { Card } from '../../types/game';
import PlayingCard from '../cards/PlayingCard';

export default function TableCenter({ top, drawCount }: { top: Card; drawCount: number }) {
  return (
    <View className="flex-row justify-center items-center bg-game-table rounded-3xl p-6 mb-4" style={{ gap: 32 }}>
      <View className="items-center">
        <View className="w-16 h-24 rounded-xl border-2 border-game-gold bg-game-surface items-center justify-center">
          <Text className="text-game-gold text-xl font-bold">{drawCount}</Text>
        </View>
        <Text className="text-game-muted text-xs mt-2">Draw pile</Text>
      </View>

      <View className="items-center">
        <PlayingCard card={top} />
        <Text className="text-game-muted text-xs mt-2">Top card</Text>
      </View>
    </View>
  );
}
