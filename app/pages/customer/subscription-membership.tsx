import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';

export default function SubscriptionMembershipScreen() {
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Subscription & Membership</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Current Membership */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>CURRENT MEMBERSHIP</Text>
          <View style={[styles.membershipCard, { backgroundColor: customerCardBg }]}>
            <View style={styles.membershipHeader}>
              <View style={[styles.membershipIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="star.fill" size={24} color={customerTextPrimary} />
              </View>
              <View style={styles.membershipInfo}>
                <Text style={[styles.membershipName, { color: customerTextPrimary }]}>Premium Member</Text>
                <Text style={[styles.membershipStatus, { color: customerTextSecondary }]}>Active</Text>
              </View>
            </View>
            <Text style={[styles.membershipDescription, { color: customerTextSecondary }]}>
              Enjoy exclusive benefits, priority booking, and special discounts.
            </Text>
            <View style={styles.membershipDetails}>
              <Text style={[styles.membershipDetail, { color: customerTextPrimary }]}>
                Renews on: Dec 31, 2024
              </Text>
              <Text style={[styles.membershipDetail, { color: customerTextPrimary }]}>
                Price: $29.99/month
              </Text>
            </View>
          </View>
        </View>

        {/* Membership Plans */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>MEMBERSHIP PLANS</Text>
          
          <View style={[styles.planCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.planName, { color: customerTextPrimary }]}>Basic</Text>
            <Text style={[styles.planPrice, { color: customerTextPrimary }]}>Free</Text>
            <Text style={[styles.planDescription, { color: customerTextSecondary }]}>
              Standard booking features
            </Text>
          </View>

          <View style={[styles.planCard, { backgroundColor: customerPrimary }]}>
            <Text style={[styles.planName, { color: customerTextPrimary }]}>Premium</Text>
            <Text style={[styles.planPrice, { color: customerTextPrimary }]}>$29.99/month</Text>
            <Text style={[styles.planDescription, { color: customerTextSecondary }]}>
              Priority booking, exclusive discounts, and more
            </Text>
          </View>

          <View style={[styles.planCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.planName, { color: customerTextPrimary }]}>VIP</Text>
            <Text style={[styles.planPrice, { color: customerTextPrimary }]}>$49.99/month</Text>
            <Text style={[styles.planDescription, { color: customerTextSecondary }]}>
              All Premium benefits plus personal stylist consultation
            </Text>
          </View>
        </View>

        {/* Manage Subscription */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Manage subscription
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="slider.horizontal.3" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>Manage Subscription</Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Cancel subscription
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="arrow.right" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>Cancel Subscription</Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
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
  membershipCard: {
    padding: 20,
    borderRadius: 12,
  },
  membershipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  membershipIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  membershipInfo: {
    flex: 1,
  },
  membershipName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  membershipStatus: {
    fontSize: 14,
    fontFamily: 'system',
  },
  membershipDescription: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
    fontFamily: 'system',
  },
  membershipDetails: {
    gap: 8,
  },
  membershipDetail: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  planCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  planPrice: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  planDescription: {
    fontSize: 14,
    lineHeight: 20,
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

