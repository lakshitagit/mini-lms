import { Course } from "@/types/course.types";

const FALLBACK_COURSE_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3";

const FALLBACK_INSTRUCTOR_IMAGE =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330";

function getValidImageUrl(value: unknown, fallback: string) {
  if (typeof value !== "string") return fallback;

  const trimmed = value.trim();

  const isValid =
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:image");

  if (!isValid) return fallback;

  if (
    trimmed.includes("undefined") ||
    trimmed.includes("null") ||
    trimmed.length < 10
  ) {
    return fallback;
  }

  return trimmed;
}

export function mapCourse(product: any, instructor: any): Course {
  const rawCourseImage =
    product?.thumbnail ||
    product?.image ||
    product?.images?.[0]?.url ||
    product?.images?.[0];

  const rawInstructorImage =
    instructor?.picture?.medium ||
    instructor?.picture?.thumbnail ||
    instructor?.picture?.large;

  return {
    id: String(product?._id || product?.id || product?.title),

    title:
      product?.title ||
      product?.name ||
      product?.productName ||
      "Untitled Course",

    description:
      product?.description ||
      product?.category ||
      product?.brand ||
      "No description available.",

    thumbnail: getValidImageUrl(rawCourseImage, FALLBACK_COURSE_IMAGE),

    price: Number(product?.price ?? 0),

    instructorName:
      instructor?.name?.first && instructor?.name?.last
        ? `${instructor.name.first} ${instructor.name.last}`
        : instructor?.login?.username || "Unknown Instructor",

    instructorAvatar: getValidImageUrl(
      rawInstructorImage,
      FALLBACK_INSTRUCTOR_IMAGE
    ),

    isBookmarked: false,
    isEnrolled: false,
    isCompleted: false,
  };
}