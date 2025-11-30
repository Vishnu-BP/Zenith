/**
 * ZENITH - Root Layout
 * Personal Life OS - "Reach Your Peak"
 * Single-user app - no authentication required
 */

import { ThemeProvider } from '@/context/ThemeContext';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Main App (Tabs: Home, AI, Modules, Settings) */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Feature Modules */}
        <Stack.Screen
          name="(modules)"
          options={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        />

        {/* Crisis/SOS Screen */}
        <Stack.Screen
          name="crisis"
          options={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
          }}
        />

        {/* Generic Modal */}
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />

        {/* Auth screens hidden - single user app */}
        <Stack.Screen
          name="(auth)"
          options={{ headerShown: false }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}