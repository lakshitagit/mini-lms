import { View } from "react-native";
import { useTheme } from "@/hooks/useTheme";

export function CourseSkeleton() {
  const { isDarkMode } = useTheme();

  const block = isDarkMode ? "bg-zinc-800" : "bg-gray-200";
  const card = isDarkMode ? "bg-zinc-900" : "bg-white";

  return (
    <View className={`mb-5 rounded-3xl p-4 ${card}`}>
      <View className={`h-40 w-full rounded-2xl ${block}`} />

      <View className={`mt-4 h-6 w-3/4 rounded-full ${block}`} />
      <View className={`mt-3 h-4 w-full rounded-full ${block}`} />
      <View className={`mt-2 h-4 w-2/3 rounded-full ${block}`} />

      <View className="mt-5 flex-row items-center justify-between">
        <View className={`h-8 w-32 rounded-full ${block}`} />
        <View className={`h-8 w-20 rounded-full ${block}`} />
      </View>
    </View>
  );
}