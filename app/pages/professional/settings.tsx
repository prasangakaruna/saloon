import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';
import { useState } from 'react';

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [notifications, setNotifications] = useState(true);
  const [autoConfirm, setAutoConfirm] = useState(false);
  const [availability, setAvailability] = useState(true);
  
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Professional Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>PROFILE</Text>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to profile
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="person.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Profile Information
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              router.push('/pages/professional/services');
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
              router.push('/pages/professional/portfolio');
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="heart.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Portfolio
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Availability */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>AVAILABILITY</Text>
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="calendar" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Available for Bookings
            </Text>
            <Switch
              value={availability}
              onValueChange={setAvailability}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to working hours
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="calendar" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Working Hours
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
        </View>

        {/* Payments */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>PAYMENTS</Text>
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
      <ProfessionalTabs />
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
    justifyContent: 'space-between',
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

