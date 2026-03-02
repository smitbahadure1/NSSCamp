import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from 'expo-router';
import '@/config/firebaseConfig'; // Initialize Firebase early
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppProvider } from '@/context/AppContext';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
    initialRouteName: 'index',
};

const queryClient = new QueryClient();

export default function RootLayout() {
    useEffect(() => {
        SplashScreen.hideAsync();
    }, []);

    return (
        <QueryClientProvider client={queryClient}>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <AppProvider>
                    <Stack screenOptions={{ headerShown: false }} initialRouteName="index">
                        <Stack.Screen name="index" options={{ headerShown: false }} />
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        <Stack.Screen name="+not-found" options={{ presentation: 'modal' }} />
                    </Stack>
                    <StatusBar style="light" />
                </AppProvider>
            </GestureHandlerRootView>
        </QueryClientProvider>
    );
}
