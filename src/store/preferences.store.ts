import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

const PREFERENCES_KEY = "user_preferences";

type ThemeMode = "light" | "dark";

type PreferencesState = {
  theme: ThemeMode;
  notificationsEnabled: boolean;
  hasHydrated: boolean;

  hydratePreferences: () => Promise<void>;
  toggleTheme: () => Promise<void>;
  toggleNotifications: () => Promise<void>;
};

export const usePreferencesStore = create<PreferencesState>((set, get) => ({
  theme: "light",
  notificationsEnabled: true,
  hasHydrated: false,

  hydratePreferences: async () => {
    const raw = await AsyncStorage.getItem(PREFERENCES_KEY);

    if (raw) {
      const parsed = JSON.parse(raw);

      set({
        theme: parsed.theme ?? "light",
        notificationsEnabled: parsed.notificationsEnabled ?? true,
        hasHydrated: true,
      });

      return;
    }

    set({ hasHydrated: true });
  },

  toggleTheme: async () => {
    const nextTheme = get().theme === "light" ? "dark" : "light";

    const updated = {
      theme: nextTheme,
      notificationsEnabled: get().notificationsEnabled,
    };

    await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(updated));

    set({
      theme: nextTheme,
      notificationsEnabled: updated.notificationsEnabled,
    });
  },

  toggleNotifications: async () => {
    const updated = {
      theme: get().theme,
      notificationsEnabled: !get().notificationsEnabled,
    };

    await AsyncStorage.setItem(PREFERENCES_KEY, JSON.stringify(updated));

    set({
      theme: updated.theme,
      notificationsEnabled: updated.notificationsEnabled,
    });
  },
}));