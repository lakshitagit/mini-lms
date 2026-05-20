import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/useTheme";
import { useCourseStore } from "@/store/course.store";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isDarkMode } = useTheme();
const { contentWidth, isLandscape } = useResponsiveLayout();
  const course = useCourseStore(state => {
    return (
      state.courses.find(item => item.id === id) ||
      state.bookmarkedCourses.find(item => item.id === id)
    );
  });

  const enrollCourse = useCourseStore(state => state.enrollCourse);
  const toggleBookmark = useCourseStore(state => state.toggleBookmark);

  if (!course) {
    return (
      <SafeAreaView className={`flex-1 items-center justify-center ${colors.background}`}>
        <View className={contentWidth}>
        <Text className={`text-lg font-bold ${colors.text}`}>
          Course not found
        </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className={`flex-1 px-5 ${colors.background}`}
      edges={["top", "left", "right"]}
    >
      <TouchableOpacity
        onPress={() => router.back()}
        className={
          isDarkMode
            ? "mb-5 h-11 w-11 items-center justify-center rounded-full bg-zinc-900"
            : "mb-5 h-11 w-11 items-center justify-center rounded-full bg-white"
        }
      >
        <Text className={`text-2xl ${colors.text}`}>‹</Text>
      </TouchableOpacity>

      <Image
        source={{ uri: course.thumbnail }}
        className="h-64 w-full rounded-3xl bg-gray-200"
        contentFit="cover"
      />

      <View className="mt-6">
        <Text className={`text-4xl font-extrabold ${colors.text}`}>
          {course.title}
        </Text>

        <Text className={`mt-3 text-base leading-6 ${colors.subText}`}>
          {course.description}
        </Text>

        <Text className={`mt-4 text-base font-semibold ${colors.subText}`}>
          Instructor: {course.instructorName}
        </Text>

        <TouchableOpacity
          onPress={() => enrollCourse(course.id)}
          className="mt-8 rounded-2xl bg-blue-600 py-4"
        >
          <Text className="text-center text-base font-bold text-white">
            {course.isEnrolled ? "Enrolled" : "Enroll"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => toggleBookmark(course.id)}
          className={
            isDarkMode
              ? "mt-4 rounded-2xl border border-zinc-700 py-4"
              : "mt-4 rounded-2xl border border-black py-4"
          }
        >
          <Text className={`text-center text-base font-bold ${colors.text}`}>
            {course.isBookmarked ? "Remove Bookmark" : "Bookmark"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/course/webview",
              params: { id: course.id },
            })
          }
          className={
            isDarkMode
              ? "mt-4 rounded-2xl bg-zinc-900 py-4"
              : "mt-4 rounded-2xl bg-zinc-900 py-4"
          }
        >
          <Text className="text-center text-base font-bold text-white">
            Open WebView Content
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}