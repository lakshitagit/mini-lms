import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { uploadProfileImage } from "@/api/profile.api";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/store/auth.store";
import { useCourseStore } from "@/store/course.store";
import { usePreferencesStore } from "@/store/preferences.store";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { SafeAreaView } from "react-native-safe-area-context";
export default function ProfileScreen() {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const updateProfileImage = useAuthStore(state => state.updateProfileImage);

  const enrolledCount = useCourseStore(state => state.enrolledIds.length);
  const bookmarkCount = useCourseStore(state => state.bookmarkedCourses.length);

  const theme = usePreferencesStore(state => state.theme);
  const notificationsEnabled = usePreferencesStore(
    state => state.notificationsEnabled
  );
  const hydratePreferences = usePreferencesStore(
    state => state.hydratePreferences
  );
  const toggleTheme = usePreferencesStore(state => state.toggleTheme);
  const toggleNotifications = usePreferencesStore(
    state => state.toggleNotifications
  );

  const [isPickingImage, setIsPickingImage] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { contentWidth, screenPadding, isLandscape } = useResponsiveLayout();

  const isDarkMode = theme === "dark";

  useEffect(() => {
    hydratePreferences();
  }, []);

const handlePickImage = async () => {
  Alert.alert(
    "Profile Photo",
    "Choose an option",
    [
      {
        text: "Camera",
        onPress: async () => {
          const permission =
            await ImagePicker.requestCameraPermissionsAsync();

          if (!permission.granted) {
            Toast.show({
              type: "error",
              text1: "Permission required",
              text2: "Camera access is needed.",
            });
            return;
          }

          const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          });

          if (!result.canceled) {
            const imageUri = result.assets[0].uri;

            setIsImageLoading(true);

            await updateProfileImage(imageUri);

            setTimeout(() => {
              setIsImageLoading(false);
            }, 700);

            Toast.show({
              type: "success",
              text1: "Profile updated",
              text2: "Photo updated successfully.",
            });
          }
        },
      },

      {
        text: "Gallery",
        onPress: async () => {
          const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

          if (!permission.granted) {
            Toast.show({
              type: "error",
              text1: "Permission required",
              text2: "Gallery access is needed.",
            });
            return;
          }

          const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          });

          if (!result.canceled) {
            const imageUri = result.assets[0].uri;

            setIsImageLoading(true);

            await updateProfileImage(imageUri);

            setTimeout(() => {
              setIsImageLoading(false);
            }, 700);

            Toast.show({
              type: "success",
              text1: "Profile updated",
              text2: "Photo updated successfully.",
            });
          }
        },
      },

      {
        text: "Cancel",
        style: "cancel",
      },
    ]
  );
};

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      await logout();

      Toast.show({
        type: "success",
        text1: "Logged out",
        text2: "You have been logged out successfully.",
      });

      router.replace("/login");
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Logout failed",
        text2: error?.message || "Please try again.",
      });
    } finally {
      setIsLoggingOut(false);
    }
  }

  const screenBg = isDarkMode ? "bg-black" : "bg-[#F6F7FB]";
  const cardBg = isDarkMode ? "bg-zinc-900" : "bg-white";
  const titleColor = isDarkMode ? "text-white" : "text-gray-900";
  const subTextColor = isDarkMode ? "text-zinc-400" : "text-gray-500";
  const normalTextColor = isDarkMode ? "text-zinc-100" : "text-gray-700";

  return (
    <SafeAreaView
  edges={["top"]}
  className={`flex-1 ${screenBg}`}
>
    <ScrollView
    className="flex-1"
    contentContainerStyle={{
      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 140,
    }}
    showsVerticalScrollIndicator={false}
  >
      <View className={contentWidth}>
      <Text className={`text-4xl font-extrabold ${titleColor}`}>
        Profile
      </Text>

      <Text className={`mt-1 ${subTextColor}`}>
        Manage your learning account
      </Text>

      <View className={`mt-6 items-center rounded-3xl p-6 shadow ${cardBg}`}>
       <View className="h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-gray-300">
  {user?.avatar ? (
    <Image
      source={{ uri: user.avatar }}
      className="h-28 w-28 rounded-full"
      resizeMode="cover"
      onLoadEnd={() => setIsImageLoading(false)}
      onError={() => setIsImageLoading(false)}
    />
  ) : (
    <Text className="text-4xl font-bold text-white">
      {(user?.name || "U").charAt(0).toUpperCase()}
    </Text>
  )}

  {isImageLoading ? (
    <View className="absolute h-28 w-28 items-center justify-center rounded-full bg-black/30">
      <ActivityIndicator color="#fff" />
    </View>
  ) : null}
</View>

        <TouchableOpacity
          onPress={handlePickImage}
          disabled={isPickingImage}
          className="mt-4 rounded-full bg-black px-5 py-3"
        >
          {isPickingImage ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="font-bold text-white">Change Photo</Text>
          )}
        </TouchableOpacity>

        <Text className={`mt-5 text-2xl font-bold ${titleColor}`}>
          {user?.name || "User"}
        </Text>

        <Text className={`mt-1 ${subTextColor}`}>
          {user?.email || "No email available"}
        </Text>
      </View>

      <View className="mt-5 flex-row gap-4">
        <View className={`flex-1 rounded-3xl p-5 shadow ${cardBg}`}>
          <Text className={`text-3xl font-extrabold ${titleColor}`}>
            {enrolledCount}
          </Text>
          <Text className={`mt-1 ${subTextColor}`}>Enrolled</Text>
        </View>

        <View className={`flex-1 rounded-3xl p-5 shadow ${cardBg}`}>
          <Text className={`text-3xl font-extrabold ${titleColor}`}>
            {bookmarkCount}
          </Text>
          <Text className={`mt-1 ${subTextColor}`}>Bookmarks</Text>
        </View>
      </View>

      <View className={`mt-5 rounded-3xl p-5 shadow ${cardBg}`}>
        <Text className={`mb-4 text-xl font-bold ${titleColor}`}>
          Preferences
        </Text>

        <View className="flex-row items-center justify-between py-3">
          <Text className={`text-base font-semibold ${normalTextColor}`}>
            Dark Mode
          </Text>

          <Switch value={isDarkMode} onValueChange={toggleTheme} />
        </View>

        <View className="flex-row items-center justify-between py-3">
          <Text className={`text-base font-semibold ${normalTextColor}`}>
            Notifications
          </Text>

          <Switch
            value={notificationsEnabled}
            onValueChange={toggleNotifications}
          />
        </View>
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        disabled={isLoggingOut}
        className="mb-10 mt-8 rounded-2xl bg-red-600 py-4"
      >
        {isLoggingOut ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-center font-bold text-white">Logout</Text>
        )}
      </TouchableOpacity>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}