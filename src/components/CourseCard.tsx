import { memo } from "react";
import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { Course } from "@/types/course.types";

type Props = {
  course: Course;
  onPress: () => void;
  onBookmark: () => void;
};

function CourseCardComponent({ course, onPress, onBookmark }: Props) {
  const { isDarkMode, colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      className={`mb-5 overflow-hidden rounded-3xl shadow ${colors.card}`}
    >
      <Image
        source={{ uri: course.thumbnail }}
        className="h-44 w-full bg-gray-200"
        contentFit="cover"
      />

      <View className="p-4">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <Text
              className={`text-xl font-extrabold ${colors.text}`}
              numberOfLines={2}
            >
              {course.title}
            </Text>

            <Text
              className={`mt-2 text-sm leading-5 ${colors.subText}`}
              numberOfLines={2}
            >
              {course.description}
            </Text>
          </View>

          <TouchableOpacity
            onPress={onBookmark}
            className={
              isDarkMode
                ? "h-11 w-11 items-center justify-center rounded-full bg-zinc-800"
                : "h-11 w-11 items-center justify-center rounded-full bg-gray-100"
            }
          >
         <Text className={isDarkMode ? "text-2xl text-white" : "text-2xl text-black"}>
  {course.isBookmarked ? "★" : "☆"}
</Text>
          </TouchableOpacity>
        </View>

        <View className="mt-4 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Image
              source={{ uri: course.instructorAvatar }}
              className="h-8 w-8 rounded-full bg-gray-300"
            />

            <Text className={`ml-2 text-sm font-semibold ${colors.text}`}>
              {course.instructorName}
            </Text>
          </View>

          <View
  className={
    course.isCompleted
      ? "rounded-full bg-green-600 px-3 py-1"
      : course.isEnrolled
        ? "rounded-full bg-blue-600 px-3 py-1"
        : "rounded-full bg-black px-3 py-1"
  }
>
           <Text className="text-xs font-bold text-white">
  {course.isCompleted
    ? "COMPLETED"
    : course.isEnrolled
      ? "ENROLLED"
      : "START"}
</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export const CourseCard = memo(CourseCardComponent);