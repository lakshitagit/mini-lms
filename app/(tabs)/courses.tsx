import { LegendList } from "@legendapp/list";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  Text,
  TextInput,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { getCourses } from "@/api/courses.api";
import { CourseCard } from "@/components/CourseCard";
import { useCourseStore } from "@/store/course.store";
import { usePreferencesStore } from "@/store/preferences.store";
import { showBookmarkMilestoneNotification } from "@/services/notificationService";
import { useTheme } from "@/hooks/useTheme";
import { EmptyState } from "@/components/EmptyState";
import { CourseSkeleton } from "@/components/CourseSkeleton";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CoursesScreen() {
  const [search, setSearch] = useState("");

  const courses = useCourseStore(state => state.courses);
  const setCourses = useCourseStore(state => state.setCourses);
  const toggleBookmark = useCourseStore(state => state.toggleBookmark);

  const theme = usePreferencesStore(state => state.theme);
 const { isDarkMode, colors } = useTheme();
 const { contentWidth, screenPadding, listColumns } = useResponsiveLayout();

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  useEffect(() => {
    if (data && data.length > 0) {
      setCourses(data);
    }
  }, [data, setCourses]);

  const filteredCourses = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return courses;

    return courses.filter(course => {
      const searchableText = [
        course.title,
        course.description,
        course.instructorName,
        String(course.price),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(keyword);
    });
  }, [courses, search]);

  async function handleBookmark(courseId: string) {
    const total = await toggleBookmark(courseId);

    Toast.show({
      type: "success",
      text1: "Bookmark updated",
      text2: total >= 1 ? "Course bookmark saved." : "Bookmark removed.",
    });

    if (total >= 5) {
      await showBookmarkMilestoneNotification();
    }
  }

  const screenBg = isDarkMode ? "bg-black" : "bg-[#F6F7FB]";
  const titleColor = isDarkMode ? "text-white" : "text-gray-900";
  const subTextColor = isDarkMode ? "text-zinc-400" : "text-gray-500";
  const inputBg = isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-gray-900";


if (isLoading) {
  return (
    
    <View className={`flex-1 px-4 pt-14 ${screenPadding} ${screenBg}`}>
      <View className={contentWidth}>
      <View className="mb-6">
        <View className={isDarkMode ? "h-10 w-48 rounded-full bg-zinc-800" : "h-10 w-48 rounded-full bg-gray-200"} />
        <View className={isDarkMode ? "mt-3 h-5 w-64 rounded-full bg-zinc-800" : "mt-3 h-5 w-64 rounded-full bg-gray-200"} />
        </View>
      </View>

      <CourseSkeleton />
      <CourseSkeleton />
      <CourseSkeleton />
    </View>
  );
}

  return (
    <SafeAreaView
  edges={["top"]}
  className={`flex-1 ${screenBg}`}
>


      <View className={`flex-1 px-4 pt-14 ${screenBg} ${colors.background}`}>
         <View className={contentWidth}>
      <Text className={`text-4xl font-extrabold ${titleColor}`}>
        Mini LMS
      </Text>

      <Text className={`mt-1 ${subTextColor}`}>
        Learn from curated mobile courses
      </Text>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search by course, instructor..."
        placeholderTextColor={isDarkMode ? "#888" : "#aaa"}
        className={`mb-3 mt-5 rounded-2xl px-4 py-4 shadow ${inputBg}`}
      />

      <Text className={`mb-3 text-sm ${subTextColor}`}>
        Showing {filteredCourses.length} of {courses.length} courses
      </Text>

      {error ? (
        <View className="mb-4 rounded-2xl bg-red-50 p-4">
          <Text className="font-semibold text-red-700">
            Could not load courses. Pull down to retry.
          </Text>
        </View>
      ) : null}

      <LegendList
        data={filteredCourses}
        keyExtractor={item => item.id}
        estimatedItemSize={300}
        showsVerticalScrollIndicator={false}
        extraData={filteredCourses}
        key={listColumns}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        contentContainerStyle={{
    paddingBottom: 140,
  }}
        ListEmptyComponent={
          <EmptyState 
            title="No course found"
            message="Try another search keyword."
          />
        }
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() => router.push(`/course/${item.id}`)}
            onBookmark={() => handleBookmark(item.id)}
          />
        )}
      />
      </View>
    </View>
    </SafeAreaView>
  );
}