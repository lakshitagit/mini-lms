# Mini LMS Mobile App

Mini LMS is a React Native Expo mobile application built for the React Native Expo Developer Assignment. The app demonstrates authentication, API integration, native features, WebView integration, offline handling, local persistence, optimized lists, and state management.


## NOTE - FreeAPI authentication may not persist demo users consistently across devices. The app includes a local fallback user store for stable demo login, but local fallback data is device-specific.




## Tech Stack

- React Native with Expo
- TypeScript
- Expo Router
- NativeWind
- Zustand
- TanStack React Query
- Expo SecureStore
- AsyncStorage
- React Native WebView
- Expo Notifications
- Expo Image Picker
- LegendList
- NetInfo
- Toast messages

## Features

### Authentication

- Register using FreeAPI `/api/v1/users/register`
- Login using FreeAPI `/api/v1/users/login`
- Logout using FreeAPI `/api/v1/users/logout`
- Basic token refresh using `/api/v1/users/refresh-token`
- Access and refresh tokens stored securely using Expo SecureStore
- Auto-login on app restart
- User-specific local data isolation

### Profile

- Displays logged-in user's name and email
- Profile picture update using image picker
- Profile image saved locally per user
- User statistics:
  - Enrolled courses
  - Bookmarked courses
- Preferences:
  - Dark mode
  - Notifications toggle

### Course Catalog

- Fetches courses from FreeAPI `/api/v1/public/randomproducts`
- Fetches instructors from FreeAPI `/api/v1/public/randomusers`
- Products are treated as courses
- Random users are treated as instructors
- Course list includes:
  - Course thumbnail
  - Course title
  - Description
  - Instructor name
  - Bookmark button
  - Status badge
- Search courses by title, description, instructor, or price
- Pull-to-refresh
- Optimized rendering using LegendList

### Course Details

- Full course information
- Enroll button with visual feedback
- Bookmark toggle with local persistence
- Open course content in WebView

### WebView Integration

- Course content rendered using a local HTML template
- Native course data passed into WebView
- Headers sent from native layer to WebView
- JavaScript injection for native-to-web communication
- WebView-to-native communication using `postMessage`
- Lesson completion updates native course status
- WebView error screen with retry

### Native Features

- Local notifications
- Notification permission request
- Notification when user bookmarks 5 or more courses
- 24-hour inactive user reminder
- Image picker for profile photo
- Network monitoring with offline banner

### Offline Handling

- Global offline banner using NetInfo
- User-friendly error states
- Retry mechanism for API calls
- Timeout handling through Axios

## Folder Structure

```txt
app/
  (auth)/
    login.tsx
    register.tsx
  (tabs)/
    courses.tsx
    bookmarks.tsx
    profile.tsx
    _layout.tsx
  course/
    [id].tsx
    webview.tsx
  _layout.tsx
  index.tsx

src/
  api/
    auth.api.ts
    client.ts
    courses.api.ts
  components/
    CourseCard.tsx
    OfflineBanner.tsx
  hooks/
    useNetworkStatus.ts
    useTheme.ts
  services/
    authStorage.ts
    notificationService.ts
  store/
    auth.store.ts
    course.store.ts
    preferences.store.ts
  theme/
    colors.ts
  types/
    course.types.ts
  utils/
    courseMapper.ts
    htmlTemplate.ts