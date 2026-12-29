import { Text, View } from 'react-native';

import { isPlayable } from '../../features/game/engine/rules';
import type { Card } from '../../types/game';
import PlayingCard from '../cards/PlayingCard';

type Props = {
  hand: Card[];
  top: Card;
  selected: string[];
  onToggle: (cardId: string) => void;
};

// Only cards that match the top card can be tapped
export default function HandRow({ hand, top, selected, onToggle }: Props) {
  if (hand.length === 0) {
    return <Text className="text-game-muted text-center py-8">You have no cards left.</Text>;
  }

  return (
    <View className="flex-row flex-wrap justify-center py-4" style={{ gap: 8 }}>
      {hand.map((card) => {
        const playable = isPlayable(card, top);
        return (
          <PlayingCard
            key={card.id}
            card={card}
            selected={selected.includes(card.id)}
            dimmed={!playable}
            onPress={playable ? () => onToggle(card.id) : undefined}
          />
        );
      })}
    </View>
  );
}
