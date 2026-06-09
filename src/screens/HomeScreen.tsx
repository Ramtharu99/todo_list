import React, { useState, useMemo, useCallback } from 'react';
import {
    View, FlatList, KeyboardAvoidingView, Platform,
    TouchableOpacity, StyleSheet, ScrollView, TextInput,
} from 'react-native';
import {
    Text, FAB, ActivityIndicator, Appbar,
    Chip, Button, Divider, IconButton,
} from 'react-native-paper';
import { useAuth } from '../hooks/useAuth';
import { useTodos, Priority } from '../hooks/useTodos';
import BannerAdComponent from '../components/BannerAd';
import TodoItem from '../components/TodoItems';
import BottomSheet from '../components/BottomSheet';

type Filter = 'all' | 'active' | 'completed';

const PRIORITIES: { key: Priority; label: string; color: string }[] = [
    { key: 'low',    label: 'Low',    color: '#22c55e' },
    { key: 'medium', label: 'Medium', color: '#f97316' },
    { key: 'high',   label: 'High',   color: '#ef4444' },
];

export default function HomeScreen() {
    const { user } = useAuth();
    const { todos, loading, refreshing, refresh, addTodo, updateTodo, toggleTodo, deleteTodo } =
        useTodos(user?.uid ?? null);

    const [filter, setFilter] = useState<Filter>('all');
    const [sheetOpen, setSheetOpen] = useState(false);
    const [newText, setNewText] = useState('');
    const [newPriority, setNewPriority] = useState<Priority>('medium');
    const [adding, setAdding] = useState(false);

    const closeSheet = useCallback(() => setSheetOpen(false), []);

    const filtered = useMemo(() => {
        if (filter === 'active') return todos.filter((t) => !t.completed);
        if (filter === 'completed') return todos.filter((t) => t.completed);
        return todos;
    }, [todos, filter]);

    const completed = todos.filter((t) => t.completed).length;
    const progress = todos.length > 0 ? completed / todos.length : 0;

    const handleAdd = async () => {
        if (!newText.trim()) return;
        setAdding(true);
        await addTodo(newText.trim(), newPriority);
        setNewText('');
        setNewPriority('medium');
        setAdding(false);
        setSheetOpen(false);
    };

    return (
        <KeyboardAvoidingView
            style={styles.root}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {/* Header */}
            <Appbar.Header style={styles.appbar}>
                <Appbar.Content
                    title={
                        <View>
                            <Text style={styles.appbarTitle}>My Todos</Text>
                            <Text style={styles.appbarSubtitle}>
                                {`${completed} of ${todos.length} completed`}
                            </Text>
                        </View>
                    }
                />
            </Appbar.Header>

            {/* Progress bar */}
            <View style={styles.progressOuter}>
                <View style={[styles.progressInner, { width: `${progress * 100}%` }]} />
            </View>

            {/* Filter chips */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterScroll}
                contentContainerStyle={styles.filterContent}
            >
                {(['all', 'active', 'completed'] as Filter[]).map((f) => (
                    <Chip
                        key={f}
                        selected={filter === f}
                        onPress={() => setFilter(f)}
                        style={[styles.filterChip, filter === f && styles.filterChipActive]}
                        textStyle={[styles.filterText, filter === f && styles.filterTextActive]}
                        compact
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                        {f === 'all' ? ` (${todos.length})` :
                         f === 'active' ? ` (${todos.length - completed})` :
                         ` (${completed})`}
                    </Chip>
                ))}
            </ScrollView>

            {loading ? (
                <View style={styles.loader}>
                    <ActivityIndicator size="large" color="#6366f1" />
                </View>
            ) : (
                <FlatList
                    data={filtered}
                    keyExtractor={(item) => item.id}
                    refreshing={refreshing}
                    onRefresh={refresh}
                    contentContainerStyle={styles.list}
                    renderItem={({ item }) => (
                        <TodoItem
                            todo={item}
                            onToggle={toggleTodo}
                            onDelete={deleteTodo}
                            onUpdate={updateTodo}
                        />
                    )}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Text variant="displaySmall">
                                {filter === 'completed' ? '🎉' : '📋'}
                            </Text>
                            <Text variant="bodyLarge" style={styles.emptyText}>
                                {filter === 'completed'
                                    ? 'Nothing completed yet'
                                    : filter === 'active'
                                    ? 'No active tasks!'
                                    : 'No tasks yet — add one!'}
                            </Text>
                        </View>
                    }
                />
            )}

            <BannerAdComponent />

            <FAB
                icon="plus"
                style={styles.fab}
                color="#fff"
                onPress={() => setSheetOpen(true)}
            />

            {/* Pure-JS bottom sheet — add new task */}
            <BottomSheet visible={sheetOpen} onClose={closeSheet} snapHeight="58%">
                <View style={styles.sheet}>
                    <View style={styles.sheetHeader}>
                        <Text variant="titleLarge" style={styles.sheetTitle}>New Task</Text>
                        <IconButton icon="close" size={20} onPress={closeSheet} />
                    </View>

                    <TextInput
                        placeholder="What needs to be done?"
                        placeholderTextColor="#9ca3af"
                        value={newText}
                        onChangeText={setNewText}
                        style={styles.taskInput}
                        multiline
                        numberOfLines={2}
                        autoFocus={false}
                        returnKeyType="done"
                    />

                    <Text style={styles.sectionLabel}>Priority</Text>
                    <View style={styles.priorityRow}>
                        {PRIORITIES.map((p) => (
                            <TouchableOpacity
                                key={p.key}
                                style={[
                                    styles.priorityBtn,
                                    { borderColor: p.color },
                                    newPriority === p.key && { backgroundColor: p.color },
                                ]}
                                onPress={() => setNewPriority(p.key)}
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={[
                                        styles.priorityBtnText,
                                        { color: newPriority === p.key ? '#fff' : p.color },
                                    ]}
                                >
                                    {p.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Divider style={styles.divider} />

                    <Button
                        mode="contained"
                        onPress={handleAdd}
                        loading={adding}
                        disabled={adding || !newText.trim()}
                        style={styles.addBtn}
                        contentStyle={styles.addBtnContent}
                        labelStyle={styles.addBtnLabel}
                    >
                        Add Task
                    </Button>
                </View>
            </BottomSheet>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#f8f9ff' },
    appbar: { backgroundColor: '#6366f1' },
    appbarTitle: { color: '#fff', fontWeight: '700', fontSize: 22 },
    appbarSubtitle: { color: '#c7d2fe', fontSize: 12 },
    progressOuter: { height: 4, backgroundColor: '#e0e7ff' },
    progressInner: { height: 4, backgroundColor: '#6366f1', borderRadius: 2 },
    filterScroll: { flexGrow: 0, marginTop: 12 },
    filterContent: { paddingHorizontal: 16, gap: 8 },
    filterChip: { backgroundColor: '#f1f5f9', borderRadius: 20 },
    filterChipActive: { backgroundColor: '#eef2ff' },
    filterText: { color: '#6b7280', fontSize: 13 },
    filterTextActive: { color: '#6366f1', fontWeight: '700' },
    loader: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    list: { padding: 16, paddingBottom: 100 },
    empty: { alignItems: 'center', marginTop: 80 },
    emptyText: { marginTop: 12, color: '#9ca3af' },
    fab: { position: 'absolute', bottom: 96, right: 20, backgroundColor: '#6366f1' },

    // Sheet content
    sheet: { flex: 1, paddingHorizontal: 20, paddingBottom: 16 },
    sheetHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    sheetTitle: { fontWeight: '700', color: '#1f2937' },
    taskInput: {
        borderWidth: 1.5,
        borderColor: '#e5e7eb',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1f2937',
        backgroundColor: '#fafafa',
        minHeight: 52,
        marginBottom: 20,
        textAlignVertical: 'top',
    },
    sectionLabel: {
        color: '#6b7280',
        fontSize: 11,
        fontWeight: '700',
        marginBottom: 10,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    priorityRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
    priorityBtn: {
        flex: 1, paddingVertical: 10, borderRadius: 12,
        borderWidth: 2, alignItems: 'center',
    },
    priorityBtnText: { fontWeight: '700', fontSize: 13 },
    divider: { marginBottom: 16 },
    addBtn: { borderRadius: 14 },
    addBtnContent: { height: 52 },
    addBtnLabel: { fontSize: 15 },
});
