import './global.css';
import React, { useState } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { PortalHost } from '@rn-primitives/portal';
import { paperTheme } from './src/theme/paperTheme';
import { useAuth } from './src/hooks/useAuth';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import SplashScreen from './src/screens/SplashScreen';
import AppNavigator from './src/navigation/AppNavigation';

function AuthNavigator() {
  const [screen, setScreen] = useState<'login' | 'signup'>('login');
  if (screen === 'signup') {
    return <SignupScreen onGoToLogin={() => setScreen('login')} />;
  }
  return <LoginScreen onGoToSignup={() => setScreen('signup')} />;
}

function RootNavigation() {
  const { user, loading } = useAuth();
  if (loading) return <SplashScreen />;
  return (
    <NavigationContainer>
      {user ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <PaperProvider theme={paperTheme}>
        <RootNavigation />
      </PaperProvider>
      <PortalHost />
    </View>
  );
}
