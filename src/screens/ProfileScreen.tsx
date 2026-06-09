import React from 'react';
import { View } from 'react-native';
import { Text, Avatar, Button, Card, Divider } from 'react-native-paper';
import { useAuth } from '../hooks/useAuth';
import { useTodos } from '../hooks/useTodos';

export default function ProfileScreen() {
    const { user, signOut } = useAuth();
    const { todos } = useTodos(user?.uid ?? null);

    const completed = todos.filter((t) => t.completed).length;
    const pending = todos.filter((t) => !t.completed).length;
    const initials = user?.displayName
        ?.split(' ').map((n) => n[0]).join('').toUpperCase() ?? '?';

    return (
        <View className="flex-1 bg-gray-50 pt-14 px-5">
            <Text variant="headlineMedium" style={{ color: '#1f2937', fontWeight: '700', marginBottom: 20 }}>
                Profile
            </Text>

            <Card mode="outlined" className="mb-4" style={{ borderColor: '#f3f4f6' }}>
                <Card.Content className="items-center py-5">
                    {user?.photoURL ? (
                        <Avatar.Image size={72} source={{ uri: user.photoURL }} />
                    ) : (
                        <Avatar.Text size={72} label={initials} style={{ backgroundColor: '#e0e7ff' }}
                            labelStyle={{ color: '#6366f1', fontWeight: '700' }} />
                    )}
                    <Text variant="titleLarge" className="mt-3" style={{ color: '#1f2937', fontWeight: '700' }}>
                        {user?.displayName ?? 'User'}
                    </Text>
                    <Text variant="bodyMedium" style={{ color: '#6b7280' }}>
                        {user?.email}
                    </Text>
                </Card.Content>
            </Card>

            <View className="flex-row gap-x-3 mb-6">
                {[
                    { label: 'Total', value: todos.length, color: '#6366f1' },
                    { label: 'Done', value: completed, color: '#22c55e' },
                    { label: 'Pending', value: pending, color: '#f97316' },
                ].map((stat) => (
                    <Card key={stat.label} mode="outlined" className="flex-1"
                        style={{ borderColor: '#f3f4f6' }}>
                        <Card.Content className="items-center py-4">
                            <Text variant="headlineMedium" style={{ color: stat.color, fontWeight: '700' }}>
                                {stat.value}
                            </Text>
                            <Text variant="bodySmall" style={{ color: '#9ca3af' }}>{stat.label}</Text>
                        </Card.Content>
                    </Card>
                ))}
            </View>

            <Divider className="mb-6" />

            <Button
                mode="outlined"
                icon="logout"
                onPress={signOut}
                style={{ borderRadius: 16, borderColor: '#fca5a5' }}
                labelStyle={{ color: '#ef4444', fontSize: 15 }}
                contentStyle={{ height: 52 }}
            >
                Sign Out
            </Button>
        </View>
    );
}