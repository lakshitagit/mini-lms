import { Redirect } from "expo-router";
import { useAuthStore } from "@/store/auth.store";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const token = useAuthStore(state => state.token);
  const isLoading = useAuthStore(state => state.isLoading);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator />
      </View>
    );
  }

 return token ? <Redirect href="/courses" /> : <Redirect href="/login" />;
}