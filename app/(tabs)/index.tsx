import "@/global.css";
import { Link } from 'expo-router';
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Zeitus!
      </Text>
      <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">Sign in</Link>
      <Link href="/subscriptions/spotify" className="mt-4 rounded bg-primary text-white p-4">Spotify Subscriptions</Link>
      <Link href={{
        pathname: "/subscriptions/[id]",
        params: { id: "claude" }  
      }} className="mt-4 rounded bg-primary text-white p-4">View claude Subscriptions</Link>
      
      
      
      <Link href="/(auth)/forgot-password" className="mt-4 rounded bg-primary text-white p-4">Forgot Password</Link>
    </View>
  );
}