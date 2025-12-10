import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BusinessOwnerTabs from './components/BusinessOwnerTabs';
import { useState } from 'react';

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [notifications, setNotifications] = useState(true);
  const [autoConfirm, setAutoConfirm] = useState(false);
  
  // Use previous theme colors (teal/green theme)
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Business Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Business Information */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>BUSINESS INFORMATION</Text>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to business profile
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="building.2.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Business Profile
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to services
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Services & Pricing
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to hours
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="calendar" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Business Hours
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Appointments */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>APPOINTMENTS</Text>
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="calendar" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Auto-Confirm Appointments
            </Text>
            <Switch
              value={autoConfirm}
              onValueChange={setAutoConfirm}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to booking settings
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="slider.horizontal.3" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Booking Settings
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>NOTIFICATIONS</Text>
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="bell" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Push Notifications
            </Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to notification preferences
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="bell" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Notification Preferences
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Payments */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>PAYMENTS</Text>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to payment methods
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Payment Methods
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to payout settings
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="arrow.right" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Payout Settings
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>ACCOUNT</Text>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to account details
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="person.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Account Details
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to security
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="lock" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Security & Privacy
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Tabs */}
      <BusinessOwnerTabs />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'system',
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: 'system',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

