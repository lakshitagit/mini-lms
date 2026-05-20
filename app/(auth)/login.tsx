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
import { loginUser } from "@/api/auth.api";
import { useTheme } from "@/hooks/useTheme";
import { useAuthStore } from "@/store/auth.store";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
export default function LoginScreen() {
  const setSession = useAuthStore(state => state.setSession);
  const { isDarkMode } = useTheme();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { screenPadding, authCardWidth, titleSize } = useResponsiveLayout();
  function validateEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function handleLogin() {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !password.trim()) {
      Toast.show({
        type: "error",
        text1: "Missing details",
        text2: "Please enter email and password.",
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

    try {
      setLoading(true);

      const result = await loginUser({
        email: trimmedEmail,
        password,
      });

      await setSession({
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user: {
          ...result.user,
          email: trimmedEmail,
          name:
            result.user?.fullName ||
            result.user?.name ||
            trimmedEmail.split("@")[0],
        },
      });

      Toast.show({
        type: "success",
        text1: "Login successful",
        text2: "Welcome back 👋",
      });

      router.replace("/courses");
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "Login failed",
        text2:
          error?.response?.data?.message ||
          error?.message ||
          "Invalid credentials.",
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
            Welcome back,
          </Text>

          <Text className={`mt-1 text-base ${subText}`}>
            Please enter your details.
          </Text>

          <View className="mt-10 gap-5">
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

            <View className="flex-row items-center justify-between px-2">
              <Text className={`text-sm ${subText}`}>Remember Me</Text>
              <Text className={`text-sm ${subText}`}>Forgot Password?</Text>
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className={isDarkMode ? "rounded-full bg-white/30 py-5" : "rounded-full bg-black py-5"}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-center text-lg font-extrabold text-white">
                  SIGN IN
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/register")}>
              <Text className={`text-center text-sm font-semibold ${text}`}>
                Don&apos;t have an account? Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </View>
  );
}