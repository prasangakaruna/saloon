import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="professional"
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
    </Stack>
  );
}

