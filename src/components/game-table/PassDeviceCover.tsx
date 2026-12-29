import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../CustomButton';

type Props = { name: string; lastMove: string; onReveal: () => void };

// Shown between turns so the next player's hand isn't seen by others
export default function PassDeviceCover({ name, lastMove, onReveal }: Props) {
  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-game-background justify-center px-6">
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center' }}>
        {lastMove ? <Text className="text-game-muted text-center mb-6">{lastMove}</Text> : null}
        <Text className="text-white text-center text-lg">Pass the device to</Text>
        <Text className="text-game-gold text-center text-3xl font-extrabold mt-2 mb-8">{name}</Text>
        <CustomButton title="Show my cards" onPress={onReveal} />
      </View>
    </SafeAreaView>
  );
}
