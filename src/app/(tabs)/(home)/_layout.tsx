import { Stack } from 'expo-router';

import { Colors } from '@/constants/theme';

/** Stack inside the Home tab, so Search keeps the tab bar (design 02). */
export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}
    />
  );
}
