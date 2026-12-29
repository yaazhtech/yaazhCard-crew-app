import { Pressable, Text } from 'react-native';

import type { Card } from '../../types/game';

const SYMBOLS = { H: '♥', D: '♦', C: '♣', S: '♠' };
const SUIT_NAMES = { H: 'hearts', D: 'diamonds', C: 'clubs', S: 'spades' };

export const cardLabel = (card: Card) => `${card.rank}${SYMBOLS[card.suit]}`;

type Props = {
  card: Card;
  selected?: boolean;
  dimmed?: boolean;
  onPress?: () => void;
};

export default function PlayingCard({ card, selected, dimmed, onPress }: Props) {
  const color = card.suit === 'H' || card.suit === 'D' ? 'text-game-red' : 'text-black';

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityLabel={`${card.rank} of ${SUIT_NAMES[card.suit]}`}
      accessibilityState={{ selected }}
      className={`w-16 h-24 rounded-xl bg-game-card items-center justify-center border-2 ${
        selected ? 'border-game-gold -translate-y-3' : 'border-transparent'
      } ${dimmed ? 'opacity-50' : ''}`}
    >
      <Text className={`text-2xl font-bold ${color}`}>{card.rank}</Text>
      <Text className={`text-2xl ${color}`}>{SYMBOLS[card.suit]}</Text>
    </Pressable>
  );
}
