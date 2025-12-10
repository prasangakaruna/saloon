import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';
import { useState } from 'react';

export default function NotificationSettingsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [appointments, setAppointments] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [reviews, setReviews] = useState(true);
  const [messages, setMessages] = useState(true);
  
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Notification Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Appointments */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>APPOINTMENTS</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="calendar" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Appointment Updates</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Notifications about your appointments
                </Text>
              </View>
            </View>
            <Switch
              value={appointments}
              onValueChange={setAppointments}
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
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Reminders</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Reminders before appointments
                </Text>
              </View>
            </View>
            <Switch
              value={reminders}
              onValueChange={setReminders}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>

        {/* Messages */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>MESSAGES</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="message" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>New Messages</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Notifications for new messages
                </Text>
              </View>
            </View>
            <Switch
              value={messages}
              onValueChange={setMessages}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>

        {/* Other */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>OTHER</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Review Requests</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Notifications to leave reviews
                </Text>
              </View>
            </View>
            <Switch
              value={reviews}
              onValueChange={setReviews}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>

          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="gift" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Promotions & Offers</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Special offers and promotions
                </Text>
              </View>
            </View>
            <Switch
              value={promotions}
              onValueChange={setPromotions}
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

