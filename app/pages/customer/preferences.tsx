import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';
import { useState } from 'react';

export default function PreferencesScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Preferences</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Notification Preferences */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>NOTIFICATIONS</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="bell" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Email Notifications</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Receive updates via email
                </Text>
              </View>
            </View>
            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>

          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="message" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>SMS Notifications</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Receive updates via SMS
                </Text>
              </View>
            </View>
            <Switch
              value={smsNotifications}
              onValueChange={setSmsNotifications}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>

          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="bell" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Push Notifications</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Receive push notifications
                </Text>
              </View>
            </View>
            <Switch
              value={pushNotifications}
              onValueChange={setPushNotifications}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>

        {/* App Preferences */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>APP PREFERENCES</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="slider.horizontal.3" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Dark Mode</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Use dark theme
                </Text>
              </View>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>

        {/* Marketing Preferences */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>MARKETING</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="envelope" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Marketing Emails</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Receive promotional emails
                </Text>
              </View>
            </View>
            <Switch
              value={marketingEmails}
              onValueChange={setMarketingEmails}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Tabs */}
      <CustomerTabs />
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
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextContainer: {
    flex: 1,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'system',
  },
  menuSubText: {
    fontSize: 12,
    fontFamily: 'system',
  },
});

