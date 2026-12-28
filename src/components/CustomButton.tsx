import { Pressable, PressableProps, Text } from 'react-native';

type Props = Omit<PressableProps, 'children'> & {
  title: string;
  variant?: 'primary' | 'outline';
  loading?: boolean;
};

export default function CustomButton({ title, variant = 'primary', loading, disabled, ...props }: Props) {
  const isDisabled = disabled || loading;
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={`h-14 rounded-xl items-center justify-center ${
        isPrimary ? 'bg-game-gold' : 'border-2 border-game-gold'
      } ${isDisabled ? 'opacity-50' : 'active:opacity-80'}`}
      {...props}
    >
      <Text className={`text-lg font-bold ${isPrimary ? 'text-game-background' : 'text-game-gold'}`}>
        {loading ? 'Please wait...' : title}
      </Text>
    </Pressable>
  );
}
