import { LegendList } from "@legendapp/list";
import { router } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CourseCard } from "@/components/CourseCard";
import { EmptyState } from "@/components/EmptyState";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { useTheme } from "@/hooks/useTheme";
import { useCourseStore } from "@/store/course.store";

export default function BookmarksScreen() {
  const courses = useCourseStore(state => state.bookmarkedCourses);
  const toggleBookmark = useCourseStore(state => state.toggleBookmark);

  const { colors } = useTheme();
  const { contentWidth, listColumns } = useResponsiveLayout();

  return (
    <SafeAreaView
      edges={["top"]}
      className={`flex-1 ${colors.background}`}
    >
      <View className="flex-1 px-5 pt-4">
        <View className={`flex-1 ${contentWidth}`}>
          <Text className={`mb-4 text-3xl font-bold ${colors.text}`}>
            Bookmarked Courses
          </Text>

          <LegendList
            key={listColumns}
            data={courses}
            numColumns={listColumns}
            keyExtractor={item => item.id}
            estimatedItemSize={300}
            extraData={courses}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 140,
            }}
            ListEmptyComponent={
              <EmptyState
                title="No bookmarks yet"
                message="Tap the bookmark icon on courses to save them here."
              />
            }
            renderItem={({ item }) => (
              <CourseCard
                course={item}
                onPress={() => router.push(`/course/${item.id}`)}
                onBookmark={() => toggleBookmark(item.id)}
              />
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}