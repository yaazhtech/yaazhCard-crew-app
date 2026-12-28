import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../../components/CustomButton';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-game-background items-center">
      <StatusBar style="light" />

      {/* Branding Section */}
      <View className="flex-1 w-full max-w-md self-center items-center justify-center px-6">
        <Text className="text-game-gold text-sm font-bold tracking-[5px] mb-8">
          WELCOME TO
        </Text>

        {/* Playing Cards */}
        <View className="flex-row items-center justify-center mb-12">
          <View className="w-20 h-28 bg-game-card rounded-xl border-2 border-game-gold items-center justify-center rotate-[-15deg]">
            <Text className="text-game-red text-4xl font-bold">A</Text>
            <Text className="text-game-red text-2xl">♥</Text>
          </View>

          <View className="w-20 h-28 bg-game-card rounded-xl border-2 border-game-gold items-center justify-center -mx-5 z-10">
            <Text className="text-black text-4xl font-bold">K</Text>
            <Text className="text-black text-2xl">♠</Text>
          </View>

          <View className="w-20 h-28 bg-game-card rounded-xl border-2 border-game-gold items-center justify-center rotate-[15deg]">
            <Text className="text-game-red text-4xl font-bold">Q</Text>
            <Text className="text-game-red text-2xl">♦</Text>
          </View>
        </View>

        {/* App Name */}
        <Text className="text-game-gold text-4xl font-extrabold tracking-widest uppercase text-center">
          Yaazh Card Crew
        </Text>

        {/* Description */}
        <Text className="text-game-muted text-center text-base leading-7 mt-6 px-4">
          Your cards. Your strategy. Your victory.
          {'\n'}
          Join the crew and experience the thrill of card gaming.
        </Text>
      </View>

      {/* Action Buttons Section */}
      <View className="w-full max-w-md self-center px-6 pb-10">
        <CustomButton title="Create account" onPress={() => router.push('/signup')} />
        <View className="h-4" />
        <CustomButton title="Log in" variant="outline" onPress={() => router.push('/login')} />

        {/* Footer */}
        <Text className="text-game-muted text-xs text-center mt-6 leading-5">
          By continuing, you agree to our{' '}
          <Text className="text-game-gold font-semibold">Terms of Service</Text>
          {' '}and{' '}
          <Text className="text-game-gold font-semibold">Privacy Policy</Text>.
        </Text>
      </View>
    </SafeAreaView>
  );
}
