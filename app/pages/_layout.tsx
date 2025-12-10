import { Stack } from 'expo-router';

export default function PagesLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="home"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="stylist-profile"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="customer"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="business-owner"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="professional"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}

