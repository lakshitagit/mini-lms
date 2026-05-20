import { BlurView } from "expo-blur";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { registerUser } from "@/api/auth.api";
import { useTheme } from "@/hooks/useTheme";
import { useAuthStore } from "@/store/auth.store";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
export default function RegisterScreen() {
  const setSession = useAuthStore(state => state.setSession);
  const { isDarkMode } = useTheme();
  const { screenPadding, authCardWidth, titleSize } = useResponsiveLayout();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  function validateEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validatePassword(value: string) {
    return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/.test(value);
  }

  async function handleRegister() {
    const trimmedEmail = email.trim().toLowerCase();

    if (!fullName.trim() || !trimmedEmail || !password.trim()) {
      Toast.show({
        type: "error",
        text1: "Missing details",
        text2: "Please fill all fields.",
      });
      return;
    }

    if (!validateEmail(trimmedEmail)) {
      Toast.show({
        type: "error",
        text1: "Invalid email",
        text2: "Please enter a valid email address.",
      });
      return;
    }

    if (!validatePassword(password)) {
      Toast.show({
        type: "error",
        text1: "Weak password",
        text2: "Password must contain uppercase, lowercase and a number.",
      });
      return;
    }

    try {
      setLoading(true);

const result = await registerUser({
  fullName: fullName.trim(),
  email: trimmedEmail,
  password,
});

      await setSession({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user: {
          ...result.user,
          name: fullName.trim(),
          fullName: fullName.trim(),
          email: trimmedEmail,
        },
      });

      Toast.show({
        type: "success",
        text1: "Registration successful",
        text2: "Welcome to Mini LMS 🎉",
      });

      router.replace("/courses");
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Registration failed",
        text2:
          error?.response?.data?.message ||
          error?.message ||
          "Could not create account.",
      });
    } finally {
      setLoading(false);
    }
  }

  const bg = isDarkMode ? "bg-black" : "bg-[#F4F5F7]";
  const text = isDarkMode ? "text-white" : "text-gray-950";
  const subText = isDarkMode ? "text-zinc-400" : "text-gray-500";
  const inputBg = isDarkMode ? "bg-white/20" : "bg-black/10";
  const inputText = isDarkMode ? "text-white" : "text-gray-950";

  return (
    <View className={`flex-1 items-center justify-center px-6 ${screenPadding} ${bg}`}>
      <View className="absolute h-80 w-80 rounded-full bg-white/10 blur-2xl" />
      <View className="absolute bottom-20 h-72 w-72 rounded-full bg-zinc-500/10 blur-2xl" />

      <BlurView
        intensity={isDarkMode ? 35 : 60}
        tint={isDarkMode ? "dark" : "light"}
        className={`${authCardWidth} overflow-hidden rounded-[36px] border border-white/30`}
      >
        <View className="px-7 py-10">
          <Text className={`${titleSize} font-extrabold ${text}`}>
            Create account,
          </Text>

          <Text className={`mt-1 text-base ${subText}`}>
            Start your learning journey.
          </Text>

          <View className="mt-10 gap-5">
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Full Name"
              placeholderTextColor={isDarkMode ? "#d4d4d8" : "#6b7280"}
              className={`rounded-full px-6 py-5 text-base ${inputBg} ${inputText}`}
            />

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email ID"
              placeholderTextColor={isDarkMode ? "#d4d4d8" : "#6b7280"}
              keyboardType="email-address"
              autoCapitalize="none"
              className={`rounded-full px-6 py-5 text-base ${inputBg} ${inputText}`}
            />

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={isDarkMode ? "#d4d4d8" : "#6b7280"}
              secureTextEntry
              className={`rounded-full px-6 py-5 text-base ${inputBg} ${inputText}`}
            />

            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              className={isDarkMode ? "rounded-full bg-white/30 py-5" : "rounded-full bg-black py-5"}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-center text-lg font-extrabold text-white">
                  SIGN UP
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text className={`text-center text-sm font-semibold ${text}`}>
                Already have an account? Sign in
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </View>
  );
}