import "../global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import { OfflineBanner } from "@/components/OfflineBanner";
import { useTheme } from "@/hooks/useTheme";
import {
  requestNotificationPermission,
  scheduleInactiveReminder,
  setupNotificationChannel,
} from "@/services/notificationService";
import { useAuthStore } from "@/store/auth.store";
import { usePreferencesStore } from "@/store/preferences.store";

const queryClient = new QueryClient();

export default function RootLayout() {
  const hydrateAuth = useAuthStore(state => state.hydrateAuth);

  const hydratePreferences = usePreferencesStore(
    state => state.hydratePreferences
  );

  const { isDarkMode, colors } = useTheme();

  useEffect(() => {
    hydrateAuth();
    hydratePreferences();

    requestNotificationPermission();
    scheduleInactiveReminder();
    setupNotificationChannel();
  }, []);
const hasHydrated = usePreferencesStore(state => state.hasHydrated);

if (!hasHydrated) return null;
  return (
    <QueryClientProvider client={queryClient}>
      <View className={`flex-1 ${colors.background}`}>
        <StatusBar style={isDarkMode ? "light" : "dark"} />

        <OfflineBanner />

        <Stack screenOptions={{ headerShown: false }} />
      </View>

      <Toast />
    </QueryClientProvider>
  );
}