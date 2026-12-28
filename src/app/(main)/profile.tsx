
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../../components/CustomButton';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';
import { getMyProfile } from '../../services/user';
import type { UserProfile } from '../../types/auth';

function getInitials(name?: string) {
  if (!name) return 'P';

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

function formatDate(value: string): string {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);

  if (!year || !month || !day) return '';

  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function ProfileDetail({
  label,
  value,
  symbol,
}: {
  label: string;
  value: string;
  symbol: string;
}) {
  return (
    <View className="flex-row items-center py-4 border-b border-white/10">
      <View className="w-11 h-11 rounded-2xl bg-white/5 items-center justify-center mr-4">
        <Text className="text-game-gold text-xl">{symbol}</Text>
      </View>

      <View className="flex-1">
        <Text className="text-game-muted text-xs tracking-widest uppercase mb-1">
          {label}
        </Text>
        <Text className="text-white text-base font-semibold">
          {value || 'Not available'}
        </Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getMyProfile();
      setProfile(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't load your profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const details = profile ?? user;
  const fullName = details?.fullName ?? 'Player';
  const email = details?.email ?? '';
  const initials = getInitials(fullName);

  return (
    <SafeAreaView
      edges={['bottom']}
      className="flex-1 bg-game-background"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 40,
        }}
      >
        <View className="w-full max-w-md self-center">

          {/* Player Identity Card */}
          <View className="bg-game-surface rounded-[28px] p-6 border border-game-gold/40 mb-7 overflow-hidden">

            <View className="flex-row justify-between items-start">
              <Text className="text-game-gold text-xs tracking-[3px] font-bold">
                PLAYER IDENTITY
              </Text>

              <Text className="text-game-gold text-3xl">♣</Text>
            </View>

            <View className="items-center mt-5 mb-5">
              <View className="w-28 h-28 rounded-full border-2 border-game-gold items-center justify-center bg-game-background">
                <View className="w-24 h-24 rounded-full bg-game-gold/15 items-center justify-center">
                  <Text className="text-game-gold text-4xl font-bold">
                    {initials}
                  </Text>
                </View>
              </View>

              <Text className="text-white text-2xl font-bold mt-4 text-center">
                {fullName}
              </Text>

              <Text className="text-game-muted text-sm mt-2">
                {email}
              </Text>
            </View>

            <View className="border-t border-game-gold/20 pt-4 flex-row justify-between items-center">
              <View>
                <Text className="text-game-muted text-xs tracking-widest">
                  MEMBER STATUS
                </Text>
                <Text className="text-game-gold font-bold mt-1">
                  CARD CREW MEMBER
                </Text>
              </View>

              <View className="w-11 h-11 rounded-xl bg-game-gold/10 items-center justify-center">
                <Text className="text-game-gold text-2xl">♦</Text>
              </View>
            </View>
          </View>

          {/* Profile Information */}
          <View className="mb-7">
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-white text-lg font-bold">
                Personal Information
              </Text>

              <Text className="text-game-gold text-xs tracking-widest">
                ACCOUNT
              </Text>
            </View>

            <View className="bg-game-surface rounded-3xl px-5 border border-white/10">
              <ProfileDetail
                label="Full Name"
                value={fullName}
                symbol="♙"
              />

              <ProfileDetail
                label="Email Address"
                value={email}
                symbol="✉"
              />

              {profile?.createdAt ? (
                <View className="border-b-0">
                  <ProfileDetail
                    label="Member Since"
                    value={formatDate(profile.createdAt)}
                    symbol="▦"
                  />
                </View>
              ) : null}
            </View>
          </View>

          {/* Account Information */}
          <View className="bg-game-surface rounded-3xl p-5 border border-white/10 mb-7">
            <Text className="text-white text-lg font-bold mb-2">
              Your Account
            </Text>

            <Text className="text-game-muted text-sm leading-6">
              Your account information is securely connected to your Yaazh
              Card Crew profile. Keep your account details safe and enjoy
              playing with your crew.
            </Text>
          </View>

          {/* Loading State */}
          {loading ? (
            <View className="flex-row justify-center items-center mb-5">
              <ActivityIndicator color={Colors.gold} size="small" />
              <Text className="text-game-muted ml-3">
                Loading your profile...
              </Text>
            </View>
          ) : null}

          {/* Error State */}
          {error ? (
            <View className="bg-red-500/10 border border-red-400/30 rounded-2xl p-4 mb-6">
              <Text className="text-red-400 font-semibold mb-2">
                Unable to load profile
              </Text>

              <Text className="text-white/70 text-sm mb-4">
                {error}
              </Text>

              <CustomButton
                title="Try Again"
                onPress={loadProfile}
                variant="outline"
              />
            </View>
          ) : null}

          {/* Decorative Card Symbols */}
          <View className="flex-row justify-center items-center mb-7">
            <Text className="text-red-500 text-2xl mx-3">♥</Text>
            <Text className="text-game-muted text-2xl mx-3">♠</Text>
            <Text className="text-red-500 text-2xl mx-3">♦</Text>
            <Text className="text-game-muted text-2xl mx-3">♣</Text>
          </View>

          {/* Logout */}
          <View className="border-t border-white/10 pt-6">
            <CustomButton
              title="Log Out"
              variant="outline"
              onPress={signOut}
            />

            <Text className="text-game-muted text-xs text-center mt-5">
              YAAZH CARD CREW
            </Text>

            <Text className="text-game-muted/60 text-xs text-center mt-1">
              Your game. Your crew. Your cards.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
