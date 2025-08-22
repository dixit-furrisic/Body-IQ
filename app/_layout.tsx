import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./../global.css";

export default function RootLayout() {
  const [loaded] = useFonts({
    "Montserrat-Regular": require("./../assets/fonts/Montserrat-Regular.ttf"),   
    "Montserrat-SemiBold": require("./../assets/fonts/Montserrat-SemiBold.ttf"),   
  });

  if (!loaded) return null;

  return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(personalDetails)" />
        </Stack>
      </SafeAreaProvider>
  );
}