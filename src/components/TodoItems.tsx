import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Card, Checkbox, Text, IconButton, TextInput, Chip } from 'react-native-paper';
import { Todo, Priority } from '../hooks/useTodos';

interface Props {
    todo: Todo;
    onToggle: (id: string, completed: boolean) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, updates: Partial<Pick<Todo, 'text' | 'priority' | 'dueDate'>>) => void;
}

const PRIORITY_CONFIG: Record<Priority, { color: string; bg: string; label: string }> = {
    high: { color: '#ef4444', bg: '#fef2f2', label: 'High' },
    medium: { color: '#f97316', bg: '#fff7ed', label: 'Med' },
    low: { color: '#22c55e', bg: '#f0fdf4', label: 'Low' },
};

function formatDue(ts: number): string {
    const d = new Date(ts);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(d);
    due.setHours(0, 0, 0, 0);
    const diff = Math.round((due.getTime() - today.getTime()) / 86400000);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff === -1) return 'Yesterday';
    if (diff < 0) return `${Math.abs(diff)}d overdue`;
    return `${diff}d left`;
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }: Props) {
    const [editing, setEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const p = PRIORITY_CONFIG[todo.priority ?? 'medium'];
    const isOverdue = !!todo.dueDate && !todo.completed && todo.dueDate < Date.now();

    const commitEdit = () => {
        const trimmed = editText.trim();
        if (trimmed && trimmed !== todo.text) {
            onUpdate(todo.id, { text: trimmed });
        } else {
            setEditText(todo.text);
        }
        setEditing(false);
    };

    const cancelEdit = () => {
        setEditText(todo.text);
        setEditing(false);
    };

    const confirmDelete = () => {
        Alert.alert(
            'Delete Task?',
            `"${todo.text}" will be permanently removed. This cannot be undone.`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => onDelete(todo.id),
                },
            ]
        );
    };

    return (
        <Card
            mode="elevated"
            style={[styles.card, todo.completed && styles.cardDone]}
            elevation={1}
        >
            <View style={styles.row}>
                <Checkbox.Android
                    status={todo.completed ? 'checked' : 'unchecked'}
                    onPress={() => onToggle(todo.id, todo.completed)}
                    color="#6366f1"
                />

                <View style={styles.content}>
                    {editing ? (
                        <TextInput
                            value={editText}
                            onChangeText={setEditText}
                            mode="flat"
                            dense
                            autoFocus
                            onBlur={cancelEdit}
                            onSubmitEditing={commitEdit}
                            style={styles.editInput}
                            underlineColor="#6366f1"
                            activeUnderlineColor="#6366f1"
                        />
                    ) : (
                        <Text
                            variant="bodyLarge"
                            style={[styles.text, todo.completed && styles.textDone]}
                            numberOfLines={2}
                        >
                            {todo.text}
                        </Text>
                    )}

                    <View style={styles.badges}>
                        <Chip
                            compact
                            style={[styles.priorityChip, { backgroundColor: p.bg }]}
                            textStyle={[styles.priorityText, { color: p.color }]}
                        >
                            {p.label}
                        </Chip>
                        {todo.dueDate ? (
                            <Chip
                                compact
                                icon="calendar"
                                style={[styles.dateChip, isOverdue ? styles.overdueChip : null]}
                                textStyle={[styles.dateText, isOverdue ? styles.overdueText : null]}
                            >
                                {formatDue(todo.dueDate)}
                            </Chip>
                        ) : null}
                    </View>
                </View>

                <View style={styles.actions}>
                    {!todo.completed && (
                        editing ? (
                            <IconButton
                                icon="check-circle"
                                size={20}
                                iconColor="#22c55e"
                                onPress={commitEdit}
                                style={styles.actionBtn}
                            />
                        ) : (
                            <IconButton
                                icon="pencil-outline"
                                size={18}
                                iconColor="#6366f1"
                                onPress={() => { setEditText(todo.text); setEditing(true); }}
                                style={styles.actionBtn}
                            />
                        )
                    )}
                    <IconButton
                        icon="delete-outline"
                        size={18}
                        iconColor="#ef4444"
                        onPress={confirmDelete}
                        style={styles.actionBtn}
                    />
                </View>
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 10,
        borderRadius: 16,
        backgroundColor: '#ffffff',
    },
    cardDone: { opacity: 0.65 },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 4,
        paddingVertical: 4,
    },
    content: { flex: 1, paddingVertical: 8 },
    text: { color: '#1f2937', fontSize: 15 },
    textDone: { textDecorationLine: 'line-through', color: '#9ca3af' },
    editInput: {
        backgroundColor: 'transparent',
        fontSize: 15,
        paddingHorizontal: 0,
        marginHorizontal: -4,
    },
    badges: { flexDirection: 'row', gap: 6, marginTop: 6 },
    priorityChip: { height: 22, borderRadius: 6 },
    priorityText: { fontSize: 10, fontWeight: '700', marginVertical: 0 },
    dateChip: { height: 22, borderRadius: 6, backgroundColor: '#f3f4f6' },
    dateText: { fontSize: 10, color: '#6b7280', marginVertical: 0 },
    overdueChip: { backgroundColor: '#fef2f2' },
    overdueText: { color: '#ef4444' },
    actions: { flexDirection: 'row', alignItems: 'center' },
    actionBtn: { margin: 0 },
});