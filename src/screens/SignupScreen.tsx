import React, { useState } from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, Button, TextInput, Divider, Snackbar } from 'react-native-paper';
import { useAuth } from '../hooks/useAuth';

interface Props {
  onGoToLogin: () => void;
}

export default function SignupScreen({ onGoToLogin }: Props) {
  const { signUpWithEmail, signInWithGoogle, signInAnonymously } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingGuest, setLoadingGuest] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password || !confirm) {
      setError('Please fill in all fields'); return;
    }
    if (password !== confirm) {
      setError('Passwords do not match'); return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters'); return;
    }
    try {
      setLoadingEmail(true);
      await signUpWithEmail(name.trim(), email.trim(), password);
    } catch (e: any) {
      setError(e.message ?? 'Sign up failed');
    } finally {
      setLoadingEmail(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setLoadingGoogle(true);
      await signInWithGoogle();
    } catch (e: any) {
      setError(e.message ?? 'Google sign-in failed');
    } finally {
      setLoadingGoogle(false);
    }
  };

  const handleGuest = async () => {
    try {
      setLoadingGuest(true);
      await signInAnonymously();
    } catch (e: any) {
      setError(e.message ?? 'Guest sign-in failed');
    } finally {
      setLoadingGuest(false);
    }
  };

  const busy = loadingEmail || loadingGoogle || loadingGuest;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-indigo-50"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View className="flex-1 items-center justify-center px-8 py-12">

          {/* Logo */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-indigo-500 rounded-3xl items-center justify-center mb-4">
              <Text variant="displaySmall" style={{ color: '#fff' }}>✓</Text>
            </View>
            <Text variant="headlineMedium" style={{ color: '#1f2937', fontWeight: '700' }}>
              Create Account
            </Text>
            <Text variant="bodyMedium" className="text-center mt-2" style={{ color: '#6b7280' }}>
              Start organising your life today
            </Text>
          </View>

          {/* Fields */}
          <View className="w-full gap-y-3">
            <TextInput
              label="Full Name"
              value={name}
              onChangeText={setName}
              mode="outlined"
              autoCapitalize="words"
              autoCorrect={false}
              left={<TextInput.Icon icon="account-outline" />}
              outlineStyle={{ borderRadius: 14 }}
            />
            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              left={<TextInput.Icon icon="email-outline" />}
              outlineStyle={{ borderRadius: 14 }}
            />
            <TextInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={!showPassword}
              left={<TextInput.Icon icon="lock-outline" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  onPress={() => setShowPassword(v => !v)}
                />
              }
              outlineStyle={{ borderRadius: 14 }}
            />
            <TextInput
              label="Confirm Password"
              value={confirm}
              onChangeText={setConfirm}
              mode="outlined"
              secureTextEntry={!showConfirm}
              left={<TextInput.Icon icon="lock-check-outline" />}
              right={
                <TextInput.Icon
                  icon={showConfirm ? 'eye-off-outline' : 'eye-outline'}
                  onPress={() => setShowConfirm(v => !v)}
                />
              }
              outlineStyle={{ borderRadius: 14 }}
            />

            <Button
              mode="contained"
              onPress={handleSignup}
              loading={loadingEmail}
              disabled={busy}
              contentStyle={{ height: 52 }}
              style={{ borderRadius: 14, marginTop: 4 }}
              labelStyle={{ fontSize: 15 }}
            >
              Create Account
            </Button>

            <View className="flex-row items-center my-1">
              <Divider style={{ flex: 1 }} />
              <Text variant="bodySmall" style={{ color: '#9ca3af', marginHorizontal: 12 }}>or</Text>
              <Divider style={{ flex: 1 }} />
            </View>

            <Button
              mode="outlined"
              icon="google"
              onPress={handleGoogle}
              loading={loadingGoogle}
              disabled={busy}
              contentStyle={{ height: 52, flexDirection: 'row-reverse' }}
              style={{ borderRadius: 14, borderColor: '#e5e7eb' }}
              labelStyle={{ fontSize: 15, color: '#374151' }}
            >
              Continue with Google
            </Button>

            <Button
              mode="outlined"
              icon="account-outline"
              onPress={handleGuest}
              loading={loadingGuest}
              disabled={busy}
              contentStyle={{ height: 52, flexDirection: 'row-reverse' }}
              style={{ borderRadius: 14, borderColor: '#e5e7eb' }}
              labelStyle={{ fontSize: 15, color: '#6b7280' }}
            >
              Continue as Guest
            </Button>
          </View>

          {/* Login link */}
          <View className="flex-row mt-8">
            <Text variant="bodyMedium" style={{ color: '#6b7280' }}>Already have an account? </Text>
            <Text
              variant="bodyMedium"
              style={{ color: '#6366f1', fontWeight: '600' }}
              onPress={onGoToLogin}
            >
              Sign In
            </Text>
          </View>

          <Text variant="bodySmall" className="mt-6 text-center" style={{ color: '#9ca3af' }}>
            By continuing you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </ScrollView>

      <Snackbar visible={!!error} onDismiss={() => setError('')} duration={3000}
        action={{ label: 'OK', onPress: () => setError('') }}>
        {error}
      </Snackbar>
    </KeyboardAvoidingView>
  );
}
