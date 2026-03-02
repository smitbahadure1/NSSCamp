import { Tabs, Redirect } from 'expo-router';
import React from 'react';
import { LayoutDashboard, Users, CalendarCheck, Tent, Menu } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/context/AppContext';

export default function TabLayout() {
    const { role } = useApp();

    if (!role) {
        return <Redirect href="/" />;
    }

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.textLight,
                tabBarStyle: {
                    backgroundColor: Colors.white,
                    borderTopColor: Colors.border,
                    borderTopWidth: 1,
                    height: 64,
                    paddingBottom: 8,
                    paddingTop: 8,
                    elevation: 5,
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowOffset: { width: 0, height: -2 },
                    shadowRadius: 10,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                    marginTop: 4,
                },
            }}
        >
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: 'Dashboard',
                    tabBarIcon: ({ color, size }) => <LayoutDashboard size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="cadets"
                options={{
                    title: 'Cadets',
                    tabBarIcon: ({ color, size }) => <Users size={size} color={color} />,
                    href: role === 'cadet' ? null : '/cadets', // Hidden for Cadets
                }}
            />
            <Tabs.Screen
                name="attendance"
                options={{
                    title: 'Attendance',
                    tabBarIcon: ({ color, size }) => <CalendarCheck size={size} color={color} />,
                    href: role === 'cadet' ? null : '/attendance', // Hidden for Cadets
                }}
            />
            <Tabs.Screen
                name="camps"
                options={{
                    title: 'Camps',
                    tabBarIcon: ({ color, size }) => <Tent size={size} color={color} />,
                }}
            />
            <Tabs.Screen
                name="more"
                options={{
                    title: 'More',
                    tabBarIcon: ({ color, size }) => <Menu size={size} color={color} />,
                }}
            />

            {/* Hidden screens (accessible via navigation but not shown in tab bar) */}
            <Tabs.Screen name="inventory" options={{ href: null, headerShown: false }} />
            <Tabs.Screen name="issue-item" options={{ href: null, headerShown: false }} />
            <Tabs.Screen name="leave-list" options={{ href: null, headerShown: false }} />
            <Tabs.Screen name="leave-request" options={{ href: null, headerShown: false }} />
            <Tabs.Screen name="performance" options={{ href: null, headerShown: false }} />
            <Tabs.Screen name="profile" options={{ href: null, headerShown: false }} />
            <Tabs.Screen name="reports" options={{ href: null, headerShown: false }} />
        </Tabs>
    );
}
