import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import { useOfflineGame } from '../../features/game/offline/OfflineGameContext';

const PLAYER_COUNTS = [2, 3, 4, 5];

function Choice({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={`min-w-14 px-4 py-3 rounded-xl border items-center ${
        selected ? 'bg-game-gold border-game-gold' : 'border-game-muted/30'
      }`}
    >
      <Text className={`font-bold ${selected ? 'text-game-background' : 'text-white'}`}>{label}</Text>
    </Pressable>
  );
}

export default function OfflineSetupScreen() {
  const router = useRouter();
  const { startGame } = useOfflineGame();
  const [count, setCount] = useState(2);
  const [inputs, setInputs] = useState(['', '', '', '', '']);
  const [starter, setStarter] = useState<number | null>(null); // null = random
  const [error, setError] = useState('');

  // Blank names become "Player 1", "Player 2"...
  const names = inputs.slice(0, count).map((name, i) => name.trim() || `Player ${i + 1}`);

  const changeCount = (next: number) => {
    setCount(next);
    if (starter !== null && starter >= next) setStarter(null);
  };

  const handleStart = () => {
    if (new Set(names.map((n) => n.toLowerCase())).size !== names.length) {
      return setError('Each player needs a different name.');
    }
    setError('');
    startGame(names, starter);
    router.push('/game/offline');
  };

  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-game-background">
      <KeyboardAvoidingView className="flex-1" behavior="padding">
        <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
          <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center' }}>
            <Text className="text-game-gold text-lg font-bold mb-3">Players</Text>
            <View className="flex-row mb-6" style={{ gap: 8 }}>
              {PLAYER_COUNTS.map((n) => (
                <Choice key={n} label={String(n)} selected={n === count} onPress={() => changeCount(n)} />
              ))}
            </View>

            <Text className="text-game-gold text-lg font-bold mb-3">Names</Text>
            {inputs.slice(0, count).map((value, i) => (
              <CustomInput
                key={i}
                icon="person-outline"
                placeholder={`Player ${i + 1}`}
                value={value}
                maxLength={20}
                autoCapitalize="words"
                onChangeText={(text) => setInputs(inputs.map((old, j) => (j === i ? text : old)))}
              />
            ))}

            <Text className="text-game-gold text-lg font-bold mb-3 mt-2">Who starts?</Text>
            <View className="flex-row flex-wrap mb-6" style={{ gap: 8 }}>
              <Choice label="Random" selected={starter === null} onPress={() => setStarter(null)} />
              {names.map((name, i) => (
                <Choice key={i} label={name} selected={starter === i} onPress={() => setStarter(i)} />
              ))}
            </View>

            {error ? <Text className="text-red-400 mb-4">{error}</Text> : null}

            <CustomButton title="Start game" onPress={handleStart} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
