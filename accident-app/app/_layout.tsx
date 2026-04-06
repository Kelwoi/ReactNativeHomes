import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Головна" }} />
      <Stack.Screen name="participantA" options={{ title: "Учасник А" }} />
      <Stack.Screen name="participantB" options={{ title: "Учасник Б" }} />
      <Stack.Screen name="damage" options={{ title: "Пошкодження" }} />
    </Stack>
  );
}