import React from 'react';
import { View } from 'react-native';
import { Card, Checkbox, Text, IconButton } from 'react-native-paper';
import { Todo } from '../hooks/useTodos';

interface Props {
    todo: Todo;
    onToggle: (id: string, completed: boolean) => void;
    onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
    return (
        <Card
            mode="outlined"
            className="mb-3"
            style={{ borderColor: '#f3f4f6', backgroundColor: '#fff' }}
        >
            <Card.Content className="flex-row items-center py-1 px-0">
                <Checkbox.Android
                    status={todo.completed ? 'checked' : 'unchecked'}
                    onPress={() => onToggle(todo.id, todo.completed)}
                    color="#6366f1"
                />
                <Text
                    variant="bodyLarge"
                    className="flex-1 mx-2"
                    style={{
                        textDecorationLine: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? '#9ca3af' : '#1f2937',
                    }}
                >
                    {todo.text}
                </Text>
                <IconButton
                    icon="delete-outline"
                    size={20}
                    iconColor="#ef4444"
                    onPress={() => onDelete(todo.id)}
                />
            </Card.Content>
        </Card>
    );
}