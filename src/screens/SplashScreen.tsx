import React from 'react';
import { View } from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';

export default function SplashScreen() {
    return (
        <View className="flex-1 bg-indigo-500 items-center justify-center">
            <Text variant="displayLarge" style={{ color: '#fff', marginBottom: 8 }}>✓</Text>
            <Text variant="headlineMedium" style={{ color: '#fff', fontWeight: '700' }}>
                TodoFlow
            </Text>
            <ActivityIndicator color="white" size="large" style={{ marginTop: 24 }} />
        </View>
    );
}