import { Platform } from "react-native";

const isExpoGoAndroid = __DEV__ && Platform.OS === "android";

export async function requestNotificationPermission() {
  if (isExpoGoAndroid) return false;

  const Notifications = await import("expo-notifications");
  const { status } = await Notifications.requestPermissionsAsync();

  return status === "granted";
}

export async function showBookmarkMilestoneNotification() {
  if (isExpoGoAndroid) return;

  const Notifications = await import("expo-notifications");

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Great learning list!",
      body: "You have bookmarked 5+ courses. Start learning now.",
    },
    trigger: null,
  });
}
export async function setupNotificationChannel() {
  if (Platform.OS !== "android") return;

  const Notifications = await import("expo-notifications");

  await Notifications.setNotificationChannelAsync("default", {
    name: "default",
    importance: Notifications.AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: "#2563eb",
  });
}
export async function scheduleInactiveReminder() {
  if (isExpoGoAndroid) return;

  const Notifications = await import("expo-notifications");

  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Continue learning",
      body: "You have not opened the LMS app for 24 hours.",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 86400,
    },
  });
}