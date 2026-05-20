import { usePreferencesStore } from "@/store/preferences.store";
import { darkTheme, lightTheme } from "@/theme/colors";

export function useTheme() {
  const theme = usePreferencesStore(state => state.theme);

  const isDarkMode = theme === "dark";

  return {
    isDarkMode,
    colors: isDarkMode ? darkTheme : lightTheme,
  };
}