import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

import { Colors } from '../constants/colors';
import { useAuth } from '../context/AuthContext';

export default function SplashScreen() {
  const router = useRouter();

  const { user, isLoading, sessionExpired } = useAuth();
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Leave once the splash has shown and the saved session has been checked
  useEffect(() => {
    if (!minTimePassed || isLoading) return;
    router.replace(user ? '/home' : sessionExpired ? '/login' : '/welcome');
  }, [minTimePassed, isLoading, user, sessionExpired, router]);

  return (
    <View className="flex-1 bg-game-background items-center justify-center px-6">
      <StatusBar style="light" />

      {/* Playing Cards */}
      <View className="flex-row items-center justify-center mb-10">
        {/* Ace */}
        <View className="w-20 h-28 bg-game-card rounded-xl border-2 border-game-gold items-center justify-center rotate-[-15deg]">
          <Text className="text-game-red text-4xl font-bold">A</Text>
          <Text className="text-game-red text-2xl">♥</Text>
        </View>

        {/* King */}
        <View className="w-20 h-28 bg-game-card rounded-xl border-2 border-game-gold items-center justify-center -mx-5 z-10">
          <Text className="text-black text-4xl font-bold">K</Text>
          <Text className="text-black text-2xl">♠</Text>
        </View>

        {/* Queen */}
        <View className="w-20 h-28 bg-game-card rounded-xl border-2 border-game-gold items-center justify-center rotate-[15deg]">
          <Text className="text-game-red text-4xl font-bold">Q</Text>
          <Text className="text-game-red text-2xl">♦</Text>
        </View>
      </View>

      {/* Branding */}
      <Text className="text-game-gold text-4xl font-extrabold tracking-widest uppercase text-center">
        Yaazh Card Crew
      </Text>

      <Text className="text-game-muted text-sm mt-3 tracking-[4px]">
        PLAY • COMPETE • WIN
      </Text>

      {/* Loading Indicator */}
      <View className="absolute bottom-16 items-center">
        <ActivityIndicator size="small" color={Colors.gold} />

        <Text className="text-game-muted text-xs mt-3 tracking-widest">
          PREPARING YOUR GAME...
        </Text>
      </View>
    </View>
  );
}
