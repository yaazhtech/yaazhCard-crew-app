import { Text, View } from 'react-native';

type Props = {
  subtitle?: string;
};

export default function AuthHeader({ subtitle }: Props) {
  return (
    <View className="items-center mb-6">
      <Text className="text-game-gold text-3xl">♠ ♥ ♣ ♦</Text>
      <Text className="text-white text-center text-2xl font-extrabold tracking-widest uppercase mt-2">
        Yaazh Card Crew
      </Text>
      {subtitle ? <Text className="text-game-muted text-center text-sm mt-2">{subtitle}</Text> : null}
    </View>
  );
}
