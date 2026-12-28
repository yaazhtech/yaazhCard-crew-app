import { Redirect, Stack } from 'expo-router';

import { Colors } from '../../constants/colors';
import { useAuth } from '../../context/AuthContext';

// Keeps Home underneath, so Back works when a screen is opened by its URL
export const unstable_settings = { initialRouteName: 'home' };

// Everything in (main) requires a signed-in user
export default function MainLayout() {
  const { user, isLoading, sessionExpired } = useAuth();

  if (isLoading) return null;
  if (!user) return <Redirect href={sessionExpired ? '/login' : '/welcome'} />;

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.background,
        },
        headerTintColor: Colors.gold,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >
      <Stack.Screen name="home" options={{ headerShown: false, title: 'Home' }} />
      <Stack.Screen name="profile" options={{ title: 'Profile' }} />
      <Stack.Screen name="rules" options={{ title: 'Rules' }} />
    </Stack>
  );
}
