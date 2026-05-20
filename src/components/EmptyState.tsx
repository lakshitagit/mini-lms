import { BookOpen } from "lucide-react-native";
import { Text, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";

type Props = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: Props) {
  const { colors, isDarkMode } = useTheme();

  return (
    <View className="mt-24 items-center px-8">
      <View
        className={
          isDarkMode
            ? "mb-5 h-20 w-20 items-center justify-center rounded-full bg-zinc-900"
            : "mb-5 h-20 w-20 items-center justify-center rounded-full bg-blue-50"
        }
      >
        <BookOpen color={isDarkMode ? "#ffffff" : "#2563eb"} size={36} />
      </View>

      <Text className={`text-xl font-bold ${colors.text}`}>{title}</Text>

      <Text className={`mt-2 text-center text-base ${colors.subText}`}>
        {message}
      </Text>
    </View>
  );
}