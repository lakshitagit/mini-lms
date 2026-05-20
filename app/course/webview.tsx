import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { WebView } from "react-native-webview";
import { useTheme } from "@/hooks/useTheme";
import { useCourseStore } from "@/store/course.store";
import { getCourseHtml } from "@/utils/htmlTemplate";

export default function CourseWebViewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [hasError, setHasError] = useState(false);
  const { colors, isDarkMode } = useTheme();

  const course = useCourseStore(state => {
    return (
      state.courses.find(item => item.id === id) ||
      state.bookmarkedCourses.find(item => item.id === id)
    );
  });

  const markCourseCompleted = useCourseStore(
    state => state.markCourseCompleted
  );

  if (!course) {
    return (
      <SafeAreaView
        className={`flex-1 items-center justify-center px-6 ${colors.background}`}
      >
        <Text className={`text-lg font-bold ${colors.text}`}>
          Course not found
        </Text>

        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-5 rounded-xl bg-blue-600 px-5 py-3"
        >
          <Text className="font-bold text-white">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (hasError) {
    return (
      <SafeAreaView
        className={`flex-1 items-center justify-center px-6 ${colors.background}`}
      >
        <Text className={`text-xl font-bold ${colors.text}`}>
          Content failed to load
        </Text>

        <Text className={`mt-2 text-center ${colors.subText}`}>
          Please check your connection and try again.
        </Text>

        <TouchableOpacity
          onPress={() => setHasError(false)}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3"
        >
          <Text className="font-bold text-white">Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={`flex-1 ${colors.background}`}>
      <View className="flex-row items-center px-4 py-3">
        <TouchableOpacity
          onPress={() => router.back()}
          className={
            isDarkMode
              ? "h-11 w-11 items-center justify-center rounded-full bg-zinc-900"
              : "h-11 w-11 items-center justify-center rounded-full bg-white"
          }
        >
          <Text className={`text-2xl ${colors.text}`}>‹</Text>
        </TouchableOpacity>

        <Text  numberOfLines={1} className={`ml-3 flex-1 text-lg font-bold ${colors.text}`}>
          Course Content
        </Text>
      </View>

      <WebView
        originWhitelist={["*"]}
        source={{
          html: getCourseHtml(course, isDarkMode),
          headers: {
            "x-course-id": course.id,
            "x-course-title": course.title,
          },
        }}
        style={{
          backgroundColor: isDarkMode ? "#000000" : "#f8fafc",
        }}
        containerStyle={{
          backgroundColor: isDarkMode ? "#000000" : "#f8fafc",
        }}
        startInLoadingState
        renderLoading={() => (
          <View
            className={`flex-1 items-center justify-center ${colors.background}`}
          >
            <ActivityIndicator size="large" />
            <Text className={`mt-3 ${colors.subText}`}>
              Loading course content...
            </Text>
          </View>
        )}
        injectedJavaScript={`
          window.nativeCourseId = "${course.id}";
          window.nativeCourseTitle = "${course.title}";
          true;
        `}
        onMessage={async event => {
          if (event.nativeEvent.data === "completed") {
            await markCourseCompleted(course.id);

            Toast.show({
              type: "success",
              text1: "Lesson completed",
              text2: "Status changed to completed.",
            });

            router.back();
          }
        }}
        onError={() => setHasError(true)}
        onHttpError={() => setHasError(true)}
      />
    </SafeAreaView>
  );
}