import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AuthHeader from '../../components/AuthHeader';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // UI-ONLY PLACEHOLDER: the backend has no password-reset endpoint yet.
  // Nothing is sent anywhere. TODO: call the reset API here once it exists.
  const handleSubmit = () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    setError('');
    setSubmitted(true);
  };

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/login'));

  return (
    <SafeAreaView className="flex-1 bg-game-background">
      <StatusBar style="light" />
      <KeyboardAvoidingView className="flex-1" behavior="padding">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center' }}>
            <AuthHeader />

            <View className="bg-game-surface rounded-3xl p-6 border border-game-gold/30">
              <Text className="text-white text-xl font-bold mb-2">Forgot password?</Text>

              {submitted ? (
                <Text className="text-game-muted leading-6 mb-6">
                  Password reset isn't available yet, so no email was sent.
                </Text>
              ) : (
                <>
                  <Text className="text-game-muted leading-6 mb-6">
                    Enter the email address for your account.
                  </Text>
                  <CustomInput icon="mail-outline" placeholder="Email" value={email}
                    onChangeText={setEmail} keyboardType="email-address" autoComplete="email" />
                  {error ? <Text className="text-red-400 mb-4">{error}</Text> : null}
                  <CustomButton title="Send reset link" onPress={handleSubmit} />
                </>
              )}

              <Pressable onPress={goBack} className="items-center pt-4">
                <Text className="text-game-gold font-semibold">Back to log in</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
