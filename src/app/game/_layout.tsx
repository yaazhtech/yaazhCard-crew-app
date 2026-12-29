import { Stack } from 'expo-router';

import { Colors } from '../../constants/colors';
import { OfflineGameProvider } from '../../features/game/offline/OfflineGameContext';

export const unstable_settings = { initialRouteName: 'offline-setup' };

// The provider lives here so setup and the table share one game
export default function GameLayout() {
  return (
    <OfflineGameProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.gold,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="offline-setup" options={{ title: 'Play offline' }} />
        <Stack.Screen name="offline" options={{ title: 'Game table' }} />
      </Stack>
    </OfflineGameProvider>
  );
}
