export type Course = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  instructorName: string;
  instructorAvatar: string;
  isBookmarked: boolean;
  isEnrolled: boolean;
  isCompleted: boolean;
};