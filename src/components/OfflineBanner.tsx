import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setOffline(!state.isConnected);
    });

    return unsubscribe;
  }, []);

  if (!offline) return null;

  return (
    <SafeAreaView
      edges={["top"]}
      className="absolute left-0 right-0 top-0 z-50 bg-red-500"
    >
      <Text className="py-3 text-center font-bold text-white">
        No Internet Connection
      </Text>
    </SafeAreaView>
  );
}