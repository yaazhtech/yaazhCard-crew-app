import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AuthHeader from '../../components/AuthHeader';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import GoogleSignInButton from '../../components/GoogleSignInButton';
import { useAuth } from '../../context/AuthContext';
import { googleLogin, signupUser } from '../../services/auth';

export default function SignupScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const authenticate = async (request: () => ReturnType<typeof signupUser>) => {
    if (loading) return;
    try {
      setLoading(true);
      setError('');
      await signIn(await request());
      if (router.canDismiss()) router.dismissAll();
      router.replace('/home');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!fullName.trim()) return setError('Enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 8) return setError('Password must be at least 8 characters.');
    if (password !== confirmPassword) return setError('Passwords do not match.');
    authenticate(() => signupUser({ fullName: fullName.trim(), email: email.trim(), password }));
  };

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
              <View className="flex-row bg-game-background rounded-xl p-1 mb-6">
                <Pressable onPress={() => router.replace('/login')} className="flex-1 py-3 rounded-lg items-center">
                  <Text className="font-bold text-game-muted">Log in</Text>
                </Pressable>
                <Pressable className="flex-1 py-3 rounded-lg items-center bg-game-gold">
                  <Text className="font-bold text-game-background">Sign up</Text>
                </Pressable>
              </View>

              <CustomInput icon="person-outline" placeholder="Full name" value={fullName}
                onChangeText={setFullName} autoCapitalize="words" />
              <CustomInput icon="mail-outline" placeholder="Email" value={email}
                onChangeText={setEmail} keyboardType="email-address" autoComplete="email" />
              <CustomInput icon="lock-closed-outline" placeholder="Password" value={password}
                onChangeText={setPassword} password />
              <CustomInput icon="lock-closed-outline" placeholder="Confirm password" value={confirmPassword}
                onChangeText={setConfirmPassword} password />

              {error ? <Text className="text-red-400 mb-4">{error}</Text> : null}

              <CustomButton title="Create account" loading={loading} onPress={handleSubmit} />

              <View className="flex-row items-center my-5">
                <View className="flex-1 h-px bg-game-muted/30" />
                <Text className="text-game-muted px-3">or</Text>
                <View className="flex-1 h-px bg-game-muted/30" />
              </View>

              <View className="items-center">
                <GoogleSignInButton onSuccess={(idToken: string) => authenticate(() => googleLogin({ idToken }))} />
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
