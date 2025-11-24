import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  // Match post details and explore screens (bg-gray-50) to prevent white flash during stack transitions
  // Home screen gradient ends at this color, so transition will be smooth
  const backgroundColor = colorScheme === 'dark' ? '#111827' : '#f9fafb';

  // Customize themes to match app background
  const CustomLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: backgroundColor,
      card: backgroundColor,
    },
  };

  const CustomDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: backgroundColor,
      card: backgroundColor,
    },
  };

  return (
    <ThemeProvider value={colorScheme === 'dark' ? CustomDarkTheme : CustomLightTheme}>
      <View style={{ flex: 1, backgroundColor }}>
        <Stack
          screenOptions={{
            contentStyle: { backgroundColor },
            cardStyle: { backgroundColor },
            animation: 'default',
            gestureEnabled: true,
          }}
        >
        <Stack.Screen 
          name="(tabs)" 
          options={{ 
            headerShown: false,
            contentStyle: { backgroundColor },
            cardStyle: { backgroundColor },
          }} 
        />
        <Stack.Screen 
          name="post" 
          options={{ 
            headerShown: false,
            contentStyle: { backgroundColor },
            cardStyle: { backgroundColor },
          }} 
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
      </View>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
