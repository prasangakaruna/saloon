import { Stack } from 'expo-router';

export default function CustomerLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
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
        name="account-settings"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="appointments"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="payment-rewards"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="payment-methods"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="support-help"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="profile-information"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="preferences"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="favorites"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="notification-settings"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="privacy-controls"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="security-settings"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="subscription-membership"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="order-history"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="my-reviews"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}

