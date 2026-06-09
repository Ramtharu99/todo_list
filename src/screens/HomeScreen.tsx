import React, { useState } from 'react';
import { View, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import {
    Text, TextInput, FAB, ActivityIndicator, Appbar
} from 'react-native-paper';
import { useAuth } from '../hooks/useAuth';
import { useTodos } from '../hooks/useTodos';
import BannerAdComponent from '../components/BannerAd';
import TodoItem from '../components/TodoItems';

export default function HomeScreen() {
    const { user } = useAuth();
    const { todos, loading, refreshing, refresh, addTodo, toggleTodo, deleteTodo } = useTodos(user?.uid ?? null);
    const [inputText, setInputText] = useState('');
    const [adding, setAdding] = useState(false);

    const handleAdd = async () => {
        if (!inputText.trim()) return;
        setAdding(true);
        await addTodo(inputText);
        setInputText('');
        setAdding(false);
    };

    const completed = todos.filter((t) => t.completed).length;

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-gray-50"
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Appbar.Header style={{ backgroundColor: '#6366f1' }}>
                <Appbar.Content
                    title="My Todos"
                    titleStyle={{ color: '#fff', fontWeight: '700', fontSize: 22 }}
                    subtitle={`${completed} of ${todos.length} completed`}
                    subtitleStyle={{ color: '#c7d2fe' }}
                />
            </Appbar.Header>

            <View className="px-4 pt-4 pb-2">
                <TextInput
                    mode="outlined"
                    placeholder="Add a new task..."
                    value={inputText}
                    onChangeText={setInputText}
                    onSubmitEditing={handleAdd}
                    returnKeyType="done"
                    right={
                        <TextInput.Icon
                            icon="plus-circle"
                            color="#6366f1"
                            onPress={handleAdd}
                            disabled={adding}
                        />
                    }
                    outlineStyle={{ borderRadius: 16, borderColor: '#e5e7eb' }}
                    style={{ backgroundColor: '#fff' }}
                />
            </View>

            {loading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" color="#6366f1" />
                </View>
            ) : (
                <FlatList
                    data={todos}
                    keyExtractor={(item) => item.id}
                    refreshing={refreshing}
                    onRefresh={refresh}
                    contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
                    renderItem={({ item }) => (
                        <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} />
                    )}
                    ListEmptyComponent={
                        <View className="items-center mt-20">
                            <Text variant="displaySmall">📋</Text>
                            <Text variant="bodyLarge" className="mt-4" style={{ color: '#9ca3af' }}>
                                No tasks yet. Add one above!
                            </Text>
                        </View>
                    }
                />
            )}

            <BannerAdComponent />
        </KeyboardAvoidingView>
    );
}