import React, { useState } from 'react';
import {
    View, ScrollView, StyleSheet, TouchableOpacity, Alert,
} from 'react-native';
import {
    Text, Avatar, Button, TextInput, Divider,
    Snackbar, ActivityIndicator,
} from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuth } from '../hooks/useAuth';
import { useTodos } from '../hooks/useTodos';

export default function ProfileScreen() {
    const { user, signOut, updateDisplayName } = useAuth();
    const { todos } = useTodos(user?.uid ?? null);

    const [editingName, setEditingName] = useState(false);
    const [nameInput, setNameInput] = useState(user?.displayName ?? '');
    const [savingName, setSavingName] = useState(false);
    const [snack, setSnack] = useState('');

    const completed = todos.filter((t) => t.completed).length;
    const pending = todos.filter((t) => !t.completed).length;
    const highPriority = todos.filter((t) => t.priority === 'high' && !t.completed).length;
    const progress = todos.length > 0 ? completed / todos.length : 0;

    const initials = user?.displayName
        ?.split(' ').map((n) => n[0]).join('').toUpperCase() ?? '?';

    const isAnonymous = user?.isAnonymous;

    const handleSaveName = async () => {
        const trimmed = nameInput.trim();
        if (!trimmed) return;
        setSavingName(true);
        try {
            await updateDisplayName(trimmed);
            setSnack('Name updated!');
            setEditingName(false);
        } catch {
            setSnack('Failed to update name');
        } finally {
            setSavingName(false);
        }
    };

    const handleSignOut = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Out', style: 'destructive', onPress: signOut },
        ]);
    };

    return (
        <View style={styles.root}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* Hero header */}
                <View style={styles.hero}>
                    <View style={styles.heroBg} />
                    <View style={styles.heroContent}>
                        {user?.photoURL ? (
                            <Avatar.Image size={88} source={{ uri: user.photoURL }} style={styles.avatar} />
                        ) : (
                            <Avatar.Text
                                size={88}
                                label={initials}
                                style={styles.avatarText}
                                labelStyle={styles.avatarLabel}
                            />
                        )}

                        {editingName ? (
                            <View style={styles.nameEditRow}>
                                <TextInput
                                    value={nameInput}
                                    onChangeText={setNameInput}
                                    mode="flat"
                                    dense
                                    autoFocus
                                    style={styles.nameInput}
                                    underlineColor="#6366f1"
                                    activeUnderlineColor="#6366f1"
                                    textColor="#1f2937"
                                    placeholderTextColor="#9ca3af"
                                    placeholder="Your name"
                                />
                                {savingName ? (
                                    <ActivityIndicator color="#6366f1" size={20} style={{ marginLeft: 8 }} />
                                ) : (
                                    <>
                                        <TouchableOpacity onPress={handleSaveName} style={styles.nameAction}>
                                            <MaterialCommunityIcons name="check" size={22} color="#22c55e" />
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            onPress={() => { setEditingName(false); setNameInput(user?.displayName ?? ''); }}
                                            style={styles.nameAction}
                                        >
                                            <MaterialCommunityIcons name="close" size={22} color="#9ca3af" />
                                        </TouchableOpacity>
                                    </>
                                )}
                            </View>
                        ) : (
                            <TouchableOpacity
                                style={styles.nameRow}
                                onPress={() => !isAnonymous && setEditingName(true)}
                                activeOpacity={isAnonymous ? 1 : 0.7}
                            >
                                <Text style={styles.heroName}>
                                    {isAnonymous ? 'Guest User' : (user?.displayName ?? 'User')}
                                </Text>
                                {!isAnonymous && (
                                    <MaterialCommunityIcons name="pencil" size={16} color="#c7d2fe" style={{ marginLeft: 6 }} />
                                )}
                            </TouchableOpacity>
                        )}

                        <Text style={styles.heroEmail}>
                            {isAnonymous ? 'Anonymous account' : (user?.email ?? '')}
                        </Text>

                        {isAnonymous && (
                            <View style={styles.guestBadge}>
                                <Text style={styles.guestBadgeText}>Guest Mode</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Progress card */}
                <View style={styles.section}>
                    <View style={styles.progressCard}>
                        <View style={styles.progressHeader}>
                            <Text style={styles.progressLabel}>Overall Progress</Text>
                            <Text style={styles.progressPct}>{Math.round(progress * 100)}%</Text>
                        </View>
                        <View style={styles.progressBarOuter}>
                            <View style={[styles.progressBarInner, { width: `${progress * 100}%` }]} />
                        </View>
                        <Text style={styles.progressSub}>
                            {completed} of {todos.length} tasks completed
                        </Text>
                    </View>
                </View>

                {/* Stats */}
                <View style={styles.statsRow}>
                    {[
                        { label: 'Total',    value: todos.length, icon: 'format-list-checks', color: '#6366f1', bg: '#eef2ff' },
                        { label: 'Done',     value: completed,    icon: 'check-circle',        color: '#22c55e', bg: '#f0fdf4' },
                        { label: 'Pending',  value: pending,      icon: 'clock-outline',       color: '#f97316', bg: '#fff7ed' },
                        { label: '🔴 High',  value: highPriority, icon: 'alert-circle',        color: '#ef4444', bg: '#fef2f2' },
                    ].map((s) => (
                        <View key={s.label} style={[styles.statCard, { backgroundColor: s.bg }]}>
                            <MaterialCommunityIcons name={s.icon} size={22} color={s.color} />
                            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
                            <Text style={styles.statLabel}>{s.label}</Text>
                        </View>
                    ))}
                </View>

                {/* Settings section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account</Text>
                    <View style={styles.menuCard}>
                        <SettingsRow
                            icon="account-outline"
                            label="Display Name"
                            value={isAnonymous ? 'Guest' : (user?.displayName ?? '—')}
                            onPress={() => !isAnonymous && setEditingName(true)}
                            disabled={!!isAnonymous}
                        />
                        <Divider />
                        <SettingsRow
                            icon="email-outline"
                            label="Email"
                            value={isAnonymous ? 'Not set' : (user?.email ?? '—')}
                            disabled
                        />
                        <Divider />
                        <SettingsRow
                            icon="shield-check-outline"
                            label="Account Type"
                            value={isAnonymous ? 'Guest' : 'Registered'}
                            disabled
                        />
                    </View>
                </View>

                {/* App info */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>App</Text>
                    <View style={styles.menuCard}>
                        <SettingsRow icon="information-outline" label="Version" value="1.0.0" disabled />
                        <Divider />
                        <SettingsRow icon="star-outline" label="Rate the App" chevron />
                        <Divider />
                        <SettingsRow icon="help-circle-outline" label="Help & Support" chevron />
                    </View>
                </View>

                {/* Sign out */}
                <View style={[styles.section, { paddingBottom: 40 }]}>
                    <Button
                        mode="outlined"
                        icon="logout"
                        onPress={handleSignOut}
                        style={styles.signOutBtn}
                        labelStyle={styles.signOutLabel}
                        contentStyle={styles.signOutContent}
                    >
                        Sign Out
                    </Button>
                </View>
            </ScrollView>

            <Snackbar
                visible={!!snack}
                onDismiss={() => setSnack('')}
                duration={2500}
                action={{ label: 'OK', onPress: () => setSnack('') }}
            >
                {snack}
            </Snackbar>
        </View>
    );
}

interface RowProps {
    icon: string;
    label: string;
    value?: string;
    chevron?: boolean;
    disabled?: boolean;
    onPress?: () => void;
}

function SettingsRow({ icon, label, value, chevron, disabled, onPress }: RowProps) {
    return (
        <TouchableOpacity
            style={styles.settingsRow}
            onPress={onPress}
            activeOpacity={disabled || !onPress ? 1 : 0.6}
            disabled={disabled || !onPress}
        >
            <View style={styles.settingsIconWrap}>
                <MaterialCommunityIcons name={icon} size={20} color="#6366f1" />
            </View>
            <Text style={styles.settingsLabel}>{label}</Text>
            <View style={styles.settingsRight}>
                {value ? <Text style={styles.settingsValue}>{value}</Text> : null}
                {chevron ? <MaterialCommunityIcons name="chevron-right" size={20} color="#d1d5db" /> : null}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1, backgroundColor: '#f8f9ff' },

    // Hero
    hero: { marginBottom: 0 },
    heroBg: { height: 160, backgroundColor: '#6366f1' },
    heroContent: {
        alignItems: 'center',
        marginTop: -44,
        paddingBottom: 24,
        paddingHorizontal: 20,
    },
    avatar: { borderWidth: 4, borderColor: '#fff' },
    avatarText: { backgroundColor: '#818cf8', borderWidth: 4, borderColor: '#fff' },
    avatarLabel: { color: '#fff', fontWeight: '800', fontSize: 28 },
    nameRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
    heroName: { fontSize: 22, fontWeight: '800', color: '#1f2937' },
    heroEmail: { fontSize: 13, color: '#6b7280', marginTop: 2 },
    nameEditRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, width: '80%' },
    nameInput: { flex: 1, backgroundColor: 'transparent', fontSize: 20, fontWeight: '700' },
    nameAction: { marginLeft: 8 },
    guestBadge: {
        marginTop: 8, paddingHorizontal: 14, paddingVertical: 4,
        backgroundColor: '#fef3c7', borderRadius: 20,
    },
    guestBadgeText: { color: '#d97706', fontWeight: '700', fontSize: 12 },

    // Progress
    section: { paddingHorizontal: 16, marginTop: 16 },
    progressCard: {
        backgroundColor: '#fff', borderRadius: 18, padding: 18,
        shadowColor: '#6366f1', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 4 }, shadowRadius: 12,
        elevation: 2,
    },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    progressLabel: { fontWeight: '700', color: '#1f2937', fontSize: 15 },
    progressPct: { fontWeight: '800', color: '#6366f1', fontSize: 16 },
    progressBarOuter: { height: 8, backgroundColor: '#e0e7ff', borderRadius: 4 },
    progressBarInner: { height: 8, backgroundColor: '#6366f1', borderRadius: 4 },
    progressSub: { color: '#9ca3af', fontSize: 12, marginTop: 8 },

    // Stats
    statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 16, gap: 10 },
    statCard: {
        flex: 1, borderRadius: 16, paddingVertical: 14, alignItems: 'center', gap: 4,
    },
    statValue: { fontSize: 20, fontWeight: '800' },
    statLabel: { fontSize: 10, color: '#6b7280', fontWeight: '600', textAlign: 'center' },

    // Settings
    sectionTitle: { fontSize: 13, fontWeight: '700', color: '#9ca3af', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.8 },
    menuCard: {
        backgroundColor: '#fff', borderRadius: 18,
        shadowColor: '#000', shadowOpacity: 0.04, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8,
        elevation: 1, overflow: 'hidden',
    },
    settingsRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16 },
    settingsIconWrap: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: '#eef2ff', alignItems: 'center', justifyContent: 'center', marginRight: 14,
    },
    settingsLabel: { flex: 1, fontSize: 15, color: '#1f2937', fontWeight: '500' },
    settingsRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    settingsValue: { fontSize: 13, color: '#9ca3af' },

    // Sign out
    signOutBtn: { borderRadius: 16, borderColor: '#fca5a5' },
    signOutLabel: { color: '#ef4444', fontSize: 15, fontWeight: '700' },
    signOutContent: { height: 52 },
});
