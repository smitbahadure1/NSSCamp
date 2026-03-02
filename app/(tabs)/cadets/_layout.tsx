import { Stack } from 'expo-router';
import React from 'react';
import Colors from '@/constants/colors';

export default function CadetsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary },
        headerTintColor: Colors.white,
        headerTitleStyle: { fontWeight: '700' as const },
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Cadets' }} />
      <Stack.Screen name="add" options={{ title: 'Add Cadet' }} />
    </Stack>
  );
}
