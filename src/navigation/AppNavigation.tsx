import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const ICON_MAP: Record<string, [string, string]> = {
    Home: ['home', 'home-outline'],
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
                            <MaterialCommunityIcons
                                name={focused ? active : inactive}
                                size={22}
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
        height: 74,
        paddingBottom: 12,
        paddingTop: 8,
        backgroundColor: '#ffffff',
        borderTopWidth: 0,
        elevation: 20,
        shadowColor: '#6366f1',
        shadowOpacity: 0.12,
        shadowOffset: { width: 0, height: -4 },
        shadowRadius: 16,
    },
    tabItem: {
        paddingTop: 4,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 0.2,
        marginTop: 2,
    },
    iconPill: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingVertical: 5,
        borderRadius: 18,
    },
    iconPillActive: {
        backgroundColor: '#eef2ff',
    },
});
