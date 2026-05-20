import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { Course } from "@/types/course.types";

const GUEST_USER_ID = "guest";

function bookmarkKey(userId: string) {
  return `bookmarked_courses_${userId}`;
}

function enrolledKey(userId: string) {
  return `enrolled_course_ids_${userId}`;
}

function completedKey(userId: string) {
  return `completed_course_ids_${userId}`;
}

type CourseState = {
  courses: Course[];
  bookmarkedCourses: Course[];
  bookmarkedIds: string[];
  enrolledIds: string[];
  completedIds: string[];
  currentUserId: string | null;

  setCourses: (courses: Course[]) => void;
  hydrateCourseState: (userId: string) => Promise<void>;
  clearCourseState: () => void;
  toggleBookmark: (courseId: string) => Promise<number>;
  enrollCourse: (courseId: string) => Promise<void>;
  markCourseCompleted: (courseId: string) => Promise<void>;
};

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  bookmarkedCourses: [],
  bookmarkedIds: [],
  enrolledIds: [],
  completedIds: [],
  currentUserId: null,

  setCourses: courses => {
    const { bookmarkedIds, enrolledIds, completedIds } = get();

    set({
      courses: courses.map(course => ({
        ...course,
        isBookmarked: bookmarkedIds.includes(course.id),
        isEnrolled: enrolledIds.includes(course.id),
        isCompleted: completedIds.includes(course.id),
      })),
    });
  },

  hydrateCourseState: async userId => {
    const safeUserId = userId || GUEST_USER_ID;

    const [bookmarksRaw, enrolledRaw, completedRaw] = await Promise.all([
      AsyncStorage.getItem(bookmarkKey(safeUserId)),
      AsyncStorage.getItem(enrolledKey(safeUserId)),
      AsyncStorage.getItem(completedKey(safeUserId)),
    ]);

    const bookmarkedCourses: Course[] = bookmarksRaw
      ? JSON.parse(bookmarksRaw)
      : [];

    const bookmarkedIds = bookmarkedCourses.map(course => course.id);
    const enrolledIds: string[] = enrolledRaw ? JSON.parse(enrolledRaw) : [];
    const completedIds: string[] = completedRaw ? JSON.parse(completedRaw) : [];

    set(state => ({
      currentUserId: safeUserId,
      bookmarkedCourses: bookmarkedCourses.map(course => ({
        ...course,
        isBookmarked: true,
        isEnrolled: enrolledIds.includes(course.id),
        isCompleted: completedIds.includes(course.id),
      })),
      bookmarkedIds,
      enrolledIds,
      completedIds,
      courses: state.courses.map(course => ({
        ...course,
        isBookmarked: bookmarkedIds.includes(course.id),
        isEnrolled: enrolledIds.includes(course.id),
        isCompleted: completedIds.includes(course.id),
      })),
    }));
  },

  clearCourseState: () => {
    set(state => ({
      currentUserId: null,
      bookmarkedCourses: [],
      bookmarkedIds: [],
      enrolledIds: [],
      completedIds: [],
      courses: state.courses.map(course => ({
        ...course,
        isBookmarked: false,
        isEnrolled: false,
        isCompleted: false,
      })),
    }));
  },

  toggleBookmark: async courseId => {
    const {
      bookmarkedCourses,
      bookmarkedIds,
      courses,
      enrolledIds,
      completedIds,
    } = get();

    const userId = get().currentUserId || GUEST_USER_ID;
    const exists = bookmarkedIds.includes(courseId);

    let updatedBookmarkedCourses: Course[];

    if (exists) {
      updatedBookmarkedCourses = bookmarkedCourses.filter(
        course => course.id !== courseId
      );
    } else {
      const courseToBookmark = courses.find(course => course.id === courseId);

      if (!courseToBookmark) return bookmarkedCourses.length;

      updatedBookmarkedCourses = [
        ...bookmarkedCourses,
        {
          ...courseToBookmark,
          isBookmarked: true,
          isEnrolled: enrolledIds.includes(courseId),
          isCompleted: completedIds.includes(courseId),
        },
      ];
    }

    const updatedBookmarkedIds = updatedBookmarkedCourses.map(
      course => course.id
    );

    await AsyncStorage.setItem(
      bookmarkKey(userId),
      JSON.stringify(updatedBookmarkedCourses)
    );

    set(state => ({
      currentUserId: userId,
      bookmarkedCourses: updatedBookmarkedCourses,
      bookmarkedIds: updatedBookmarkedIds,
      courses: state.courses.map(course =>
        course.id === courseId
          ? { ...course, isBookmarked: !exists }
          : course
      ),
    }));

    return updatedBookmarkedCourses.length;
  },

  enrollCourse: async courseId => {
    const userId = get().currentUserId || GUEST_USER_ID;
    const { enrolledIds } = get();

    if (enrolledIds.includes(courseId)) return;

    const updated = [...enrolledIds, courseId];

    await AsyncStorage.setItem(enrolledKey(userId), JSON.stringify(updated));

    set(state => ({
      currentUserId: userId,
      enrolledIds: updated,
      courses: state.courses.map(course =>
        course.id === courseId ? { ...course, isEnrolled: true } : course
      ),
      bookmarkedCourses: state.bookmarkedCourses.map(course =>
        course.id === courseId ? { ...course, isEnrolled: true } : course
      ),
    }));
  },

  markCourseCompleted: async courseId => {
    const userId = get().currentUserId || GUEST_USER_ID;
    const { completedIds } = get();

    if (completedIds.includes(courseId)) return;

    const updated = [...completedIds, courseId];

    await AsyncStorage.setItem(completedKey(userId), JSON.stringify(updated));

    set(state => ({
      currentUserId: userId,
      completedIds: updated,
      courses: state.courses.map(course =>
        course.id === courseId ? { ...course, isCompleted: true } : course
      ),
      bookmarkedCourses: state.bookmarkedCourses.map(course =>
        course.id === courseId ? { ...course, isCompleted: true } : course
      ),
    }));
  },
}));