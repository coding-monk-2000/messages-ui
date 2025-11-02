import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated'; // Important: react-native-reanimated must be imported at the top-level of the app file
// to initialize native side-effects before any animated components are used.

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  // Anchor must match an existing route name. Use the file-based route path for `login`.
  anchor: 'login/index',
};

export default function RootLayout() {
  // default explicitly to 'light' for clarity (web hook returns 'light' until hydrated)
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Use file-based route names that exist in nested children */}
        <Stack.Screen name="login/index" options={{ headerShown: false }} />
        <Stack.Screen name="register/index" options={{ presentation: 'modal', title: 'Register' }} />
      </Stack>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
