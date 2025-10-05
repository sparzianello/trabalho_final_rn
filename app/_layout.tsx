import { ThemeProvider } from "@/styles/ThemeProvider";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ChatScreen } from "./screens/Chat/ChatScreen";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ChatScreen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
