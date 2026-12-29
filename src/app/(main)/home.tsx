
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';

function GameOption({
  symbol,
  title,
  subtitle,
  disabled = false,
  onPress,
}: {
  symbol: string;
  title: string;
  subtitle: string;
  disabled?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`flex-row items-center bg-game-surface border border-game-gold/20 rounded-2xl p-4 mb-3 ${
        disabled ? 'opacity-60' : 'active:opacity-70'
      }`}
    >
      <View className="w-14 h-14 rounded-2xl bg-game-gold/10 items-center justify-center mr-4">
        <Text className="text-game-gold text-3xl">{symbol}</Text>
      </View>

      <View className="flex-1">
        <Text className="text-white text-base font-bold">
          {title}
        </Text>

        <Text className="text-game-muted text-xs mt-1">
          {subtitle}
        </Text>
      </View>

      {disabled ? (
        <View className="bg-white/10 rounded-full px-3 py-1">
          <Text className="text-game-muted text-[10px] font-bold">
            SOON
          </Text>
        </View>
      ) : (
        <Text className="text-game-gold text-xl">›</Text>
      )}
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const firstName = user?.fullName?.trim().split(/\s+/)[0] ?? 'Player';

  return (
    <SafeAreaView
      edges={['top','bottom']}
      className="flex-1 bg-game-background"
    >
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 35,
        }}
      >
        <View className="w-full max-w-md self-center">

          {/* Welcome Section */}
          <View className="flex-row justify-between items-center mb-7">
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold mt-2">
                Welcome back,
              </Text>

              <Text className="text-game-gold text-3xl font-bold mt-1">
                {firstName}!
              </Text>
            </View>

            <Pressable
              onPress={() => router.push('/profile')}
              className="w-14 h-14 rounded-2xl items-center justify-center"
            >
              <Ionicons
                name="person-outline"
                size={34}
                color={Colors.gold}
              />
            </Pressable>
          </View>

          {/* Hero Banner */}
          <View className="bg-game-surface rounded-[28px] p-6 border border-game-gold/40 mb-8 overflow-hidden">

            <View className="flex-row justify-between items-start">
              <View className="bg-game-gold/10 rounded-full px-3 py-2">
                <Text className="text-game-gold text-[10px] font-bold tracking-widest">
                  YOUR GAME LOBBY
                </Text>
              </View>

              <MaterialCommunityIcons
                name="gamepad-variant-outline"
                size={36}
                color={Colors.gold}
              />
            </View>

            <Text className="text-white text-3xl font-extrabold mt-6">
              Shuffle.
            </Text>

            <Text className="text-game-gold text-3xl font-extrabold">
              Play. Win.
            </Text>

            <Text className="text-game-muted text-sm leading-6 mt-3">
              Gather your friends, play your cards, and
              become the ultimate card champion.
            </Text>

            <View className="flex-row items-center justify-between mt-6 pt-4 border-t border-game-gold/20">
              <Text className="text-game-muted text-xs tracking-widest">
                THE NEXT MOVE IS YOURS
              </Text>

              <View className="flex-row">
                <Text className="text-red-500 text-xl">♥</Text>
                <Text className="text-white text-xl ml-2">♠</Text>
                <Text className="text-red-500 text-xl ml-2">♦</Text>
                <Text className="text-white text-xl ml-2">♣</Text>
              </View>
            </View>
          </View>

          {/* Game Modes */}
          <View className="mb-5">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-white text-xl font-bold">
                Choose Your Game
              </Text>

              <Text className="text-game-gold text-xs tracking-widest">
                GAME MODES
              </Text>
            </View>

            <GameOption
              symbol="♠"
              title="Play Offline"
              subtitle="Play with friends on the same device"
              onPress={() => router.push('/game/offline-setup')}
            />

            <GameOption
              symbol="♦"
              title="Create Online Room"
              subtitle="Create a private room and invite friends"
              disabled
            />

            <GameOption
              symbol="♣"
              title="Join a Room"
              subtitle="Enter a room code to join your friends"
              disabled
            />
          </View>

          {/* Quick Access */}
          <View className="mb-7">
            <Text className="text-white text-xl font-bold mb-4">
              Quick Access
            </Text>

            <View className="flex-row">
              <Pressable
                onPress={() => router.push('/rules')}
                className="flex-1 bg-game-surface border border-game-gold/20 rounded-2xl p-5 mr-2"
              >
                <Text className="text-game-gold text-3xl mb-3">
                  📖
                </Text>

                <Text className="text-white font-bold">
                  Game Rules
                </Text>

                <Text className="text-game-muted text-xs mt-1">
                  Learn how to play
                </Text>
              </Pressable>

              <Pressable
                onPress={() => router.push('/profile')}
                className="flex-1 bg-game-surface border border-game-gold/20 rounded-2xl p-5 ml-2"
              >
                <Text className="text-game-gold text-3xl mb-3">
                  ♙
                </Text>

                <Text className="text-white font-bold">
                  My Profile
                </Text>

                <Text className="text-game-muted text-xs mt-1">
                  View your account
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Footer */}
          <View className="border-t border-white/10 pt-5 items-center">
            <Text className="text-game-gold text-xs tracking-[4px] font-bold">
              YAAZH CARD CREW
            </Text>

            <Text className="text-game-muted text-xs mt-2">
              Your game. Your crew. Your cards.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
