import { Text, View } from 'react-native';

type Props = {
  onSuccess: (idToken: string) => void;
};

export default function GoogleSignInButton({ onSuccess }: Props) {
  return (
    <View className="items-center">
      <Text className="text-game-muted text-sm">
        Google Sign-In is currently available on Web only.
      </Text>
    </View>
  );
}