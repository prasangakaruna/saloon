import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';

export default function DashboardScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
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
        {/* Earnings Overview */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Earnings Overview</Text>
          <View style={[styles.earningsCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.earningsLabel, { color: customerTextSecondary }]}>Today</Text>
            <Text style={[styles.earningsAmount, { color: customerTextPrimary }]}>$320</Text>
          </View>
          <View style={[styles.earningsCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.earningsLabel, { color: customerTextSecondary }]}>This Week</Text>
            <Text style={[styles.earningsAmount, { color: customerTextPrimary }]}>$1,850</Text>
          </View>
          <View style={[styles.earningsCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.earningsLabel, { color: customerTextSecondary }]}>This Month</Text>
            <Text style={[styles.earningsAmount, { color: customerTextPrimary }]}>$7,200</Text>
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
              <Text style={[styles.scheduleClient, { color: customerTextPrimary }]}>
                Sarah M.
              </Text>
              <Text style={[styles.scheduleService, { color: customerTextSecondary }]}>
                Haircut & Styling
              </Text>
            </View>
          </View>
          <View style={[styles.scheduleCard, { backgroundColor: customerCardBg }]}>
            <View style={styles.scheduleTime}>
              <Text style={[styles.timeText, { color: customerPrimary }]}>11:30 AM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={[styles.scheduleClient, { color: customerTextPrimary }]}>
                Emma L.
              </Text>
              <Text style={[styles.scheduleService, { color: customerTextSecondary }]}>
                Color Treatment
              </Text>
            </View>
          </View>
          <View style={[styles.scheduleCard, { backgroundColor: customerCardBg }]}>
            <View style={styles.scheduleTime}>
              <Text style={[styles.timeText, { color: customerPrimary }]}>2:00 PM</Text>
            </View>
            <View style={styles.scheduleInfo}>
              <Text style={[styles.scheduleClient, { color: customerTextPrimary }]}>
                Olivia K.
              </Text>
              <Text style={[styles.scheduleService, { color: customerTextSecondary }]}>
                Balayage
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
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>24</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Appointments</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="person.3.fill" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>48</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Clients</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="star.fill" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>4.9</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Avg Rating</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
              <IconSymbol name="heart.fill" size={24} color={customerPrimary} />
              <Text style={[styles.statValue, { color: customerTextPrimary }]}>156</Text>
              <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Reviews</Text>
            </View>
          </View>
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
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  earningsCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  earningsLabel: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'system',
  },
  earningsAmount: {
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
  scheduleClient: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  scheduleService: {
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

