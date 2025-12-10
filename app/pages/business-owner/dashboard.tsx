import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BusinessOwnerTabs from './components/BusinessOwnerTabs';

export default function DashboardScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Dashboard</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Revenue Overview */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Revenue Overview</Text>
          <View style={[styles.revenueCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.revenueLabel, { color: customerTextSecondary }]}>Today</Text>
            <Text style={[styles.revenueAmount, { color: customerTextPrimary }]}>$1,250</Text>
          </View>
          <View style={[styles.revenueCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.revenueLabel, { color: customerTextSecondary }]}>This Week</Text>
            <Text style={[styles.revenueAmount, { color: customerTextPrimary }]}>$8,450</Text>
          </View>
          <View style={[styles.revenueCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.revenueLabel, { color: customerTextSecondary }]}>This Month</Text>
            <Text style={[styles.revenueAmount, { color: customerTextPrimary }]}>$32,100</Text>
          </View>
        </View>

        {/* Today's Schedule */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Today's Schedule</Text>
          <View style={[styles.scheduleCard, { backgroundColor: customerCardBg }]}>
            <View style={styles.scheduleTime}>
              <Text style={[styles.timeText, { color: customerPrimary }]}>9:00 AM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={[styles.scheduleService, { color: customerTextPrimary }]}>
                Haircut & Styling
              </Text>
              <Text style={[styles.scheduleClient, { color: customerTextSecondary }]}>
                With Sarah M.
              </Text>
            </View>
          </View>
          <View style={[styles.scheduleCard, { backgroundColor: customerCardBg }]}>
            <View style={styles.scheduleTime}>
              <Text style={[styles.timeText, { color: customerPrimary }]}>11:30 AM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={[styles.scheduleService, { color: customerTextPrimary }]}>
                Color Treatment
              </Text>
              <Text style={[styles.scheduleClient, { color: customerTextSecondary }]}>
                With Emma L.
              </Text>
            </View>
          </View>
          <View style={[styles.scheduleCard, { backgroundColor: customerCardBg }]}>
            <View style={styles.scheduleTime}>
              <Text style={[styles.timeText, { color: customerPrimary }]}>2:00 PM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={[styles.scheduleService, { color: customerTextPrimary }]}>
                Manicure & Pedicure
              </Text>
              <Text style={[styles.scheduleClient, { color: customerTextSecondary }]}>
                With Maria K.
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Quick Stats</Text>
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="calendar" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>48</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Appointments</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="person.3.fill" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>12</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Staff Members</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="star.fill" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>4.8</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Avg Rating</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="heart.fill" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>234</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Reviews</Text>
            </View>
          </View>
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
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  revenueCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  revenueLabel: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'system',
  },
  revenueAmount: {
    fontSize: 32,
    fontWeight: '700',
    fontFamily: 'system',
  },
  scheduleCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 16,
  },
  scheduleTime: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
  scheduleInfo: {
    flex: 1,
  },
  scheduleService: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  scheduleClient: {
    fontSize: 14,
    fontFamily: 'system',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: 'system',
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'system',
  },
});

