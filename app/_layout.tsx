import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import "./globals.css";

export default function RootLayout() {
  return (
    <>
      <StatusBar hidden={true} />
      <Stack screenOptions={{ headerShown: false }}>
        {/* Tabs group (home, search, etc.) */}
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
