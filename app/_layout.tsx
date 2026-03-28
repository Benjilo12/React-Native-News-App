import { Stack } from "expo-router";
import { useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { Color } from "@/constants/theme";

export const unstable_settings = {
  anchor: "(tabs)",
};

function AuthGate() {
  const { user, initializing } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (initializing) return;

    const inTabsGroup = segments[0] === "(tabs)";
    const currentSegment = String(segments[0] ?? "");
    const inAuthScreens =
      currentSegment === "signin" || currentSegment === "register";

    if (!user && inTabsGroup) {
      router.replace("/signin");
      return;
    }

    if (user && inAuthScreens) {
      router.replace("/");
    }
  }, [user, initializing, segments, router]);

  return null;
}

function RootNavigation() {
  return (
    <>
      <AuthGate />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
        <Stack.Screen name="signin" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="light" backgroundColor={Color.gray} />
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigation />
    </AuthProvider>
  );
}
