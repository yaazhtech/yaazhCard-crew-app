import { Stack } from 'expo-router';
import '../../global.css';
import { AuthProvider } from '../context/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0B2E1F' }
        }}
      >
        <Stack.Screen name="splash" />
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
        <Stack.Screen name="game" />
      </Stack>
    </AuthProvider>
  );
}