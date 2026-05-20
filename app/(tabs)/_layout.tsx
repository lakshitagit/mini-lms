import { Tabs } from "expo-router";
import {
  BookOpen,
  Bookmark,
  User,
} from "lucide-react-native";
import { useTheme } from "@/hooks/useTheme";

export default function TabsLayout() {
  const { isDarkMode } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: isDarkMode ? "#000000" : "#ffffff",
          borderTopColor: isDarkMode ? "#18181b" : "#e5e7eb",
          height: 88,
          paddingTop: 10,
        },

        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#a1a1aa",

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginBottom: 8,
        },
      }}
    >
      <Tabs.Screen
        name="courses"
        options={{
          title: "Courses",
          tabBarIcon: ({ color, size }) => (
            <BookOpen color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="bookmarks"
        options={{
          title: "Bookmarks",
          tabBarIcon: ({ color, size }) => (
            <Bookmark color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <User color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}