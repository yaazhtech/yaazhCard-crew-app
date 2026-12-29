import { Text, View } from 'react-native';

type Props = { name: string; cardCount: number; active: boolean };

export default function PlayerSeat({ name, cardCount, active }: Props) {
  return (
    <View
      className={`px-4 py-2 rounded-xl border items-center bg-game-surface ${
        active ? 'border-game-gold' : 'border-transparent'
      }`}
    >
      <Text className={`font-bold ${active ? 'text-game-gold' : 'text-white'}`}>{name}</Text>
      <Text className="text-game-muted text-xs">
        {cardCount} {cardCount === 1 ? 'card' : 'cards'}
      </Text>
    </View>
  );
}
