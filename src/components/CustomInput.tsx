import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, TextInput, TextInputProps, View } from 'react-native';

import { Colors } from '../constants/colors';

type Props = TextInputProps & {
  icon: keyof typeof Ionicons.glyphMap;
  password?: boolean;
};

// One text box: icon on the left, eye button on the right for passwords
export default function CustomInput({ icon, password, ...props }: Props) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`flex-row items-center h-14 mb-4 px-4 rounded-xl border bg-game-background ${
        focused ? 'border-game-gold' : 'border-game-muted/30'
      }`}
    >
      <Ionicons name={icon} size={20} color={focused ? Colors.gold : Colors.muted} />
      <TextInput
        className="flex-1 min-w-0 h-full px-3 text-base text-white outline-none"
        placeholderTextColor={Colors.muted}
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry={password && !show}
        accessibilityLabel={props.placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {password && (
        <Pressable
          onPress={() => setShow(!show)}
          hitSlop={12}
          accessibilityLabel={show ? 'Hide password' : 'Show password'}
        >
          <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={22} color={Colors.muted} />
        </Pressable>
      )}
    </View>
  );
}
