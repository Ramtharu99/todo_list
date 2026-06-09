import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import { Icon } from 'react-native-paper';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const ICON_MAP: Record<string, [string, string]> = {
    Home:    ['home', 'home-outline'],
    Profile: ['account-circle', 'account-circle-outline'],
};

export default function AppNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#6366f1',
                tabBarInactiveTintColor: '#9ca3af',
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabLabel,
                tabBarItemStyle: styles.tabItem,
                tabBarIcon: ({ color, focused }) => {
                    const [active, inactive] = ICON_MAP[route.name] ?? ['circle', 'circle-outline'];
                    return (
                        <View style={[styles.iconPill, focused && styles.iconPillActive]}>
                            <Icon
                                source={focused ? active : inactive}
                                size={24}
                                color={color}
                            />
                        </View>
                    );
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        height: 72,
        paddingBottom: 10,
        paddingTop: 6,
        backgroundColor: '#ffffff',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#e5e7eb',
        elevation: 20,
        shadowColor: '#6366f1',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: -4 },
        shadowRadius: 16,
    },
    tabItem: { paddingTop: 4 },
    tabLabel: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 0.2,
        marginTop: 2,
    },
    iconPill: {
        width: 52,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
    },
    iconPillActive: {
        backgroundColor: '#eef2ff',
    },
});
