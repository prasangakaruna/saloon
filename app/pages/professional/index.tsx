import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';

export default function ProfessionalHomeScreen() {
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Professional</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.statValue, { color: customerTextPrimary }]}>$2,450</Text>
            <Text style={[styles.statLabel, { color: customerTextSecondary }]}>This Month</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.statValue, { color: customerTextPrimary }]}>24</Text>
            <Text style={[styles.statLabel, { color: customerTextSecondary }]}>Appointments</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>QUICK ACTIONS</Text>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              router.push('/pages/professional/dashboard');
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="house.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Dashboard
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              router.push('/pages/professional/schedule');
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="calendar" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Schedule & Appointments
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              router.push('/pages/professional/clients');
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="person.3.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              My Clients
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
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              router.push('/pages/professional/earnings');
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Earnings & Reports
            </Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>SETTINGS</Text>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              router.push('/pages/professional/settings');
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="slider.horizontal.3" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>
              Professional Settings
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
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  statLabel: {
    fontSize: 14,
    fontFamily: 'system',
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

