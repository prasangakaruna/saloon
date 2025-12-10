import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useState } from 'react';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';

export default function PaymentRewardsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [activeTab, setActiveTab] = useState('Payment');
  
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>
          Payment & Rewards
        </Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Balance and Rewards Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: customerTextPrimary }]}>$75.00</Text>
            <Text style={[styles.summaryLabel, { color: customerTextSecondary }]}>
              Wallet Balance
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <View style={styles.pointsRow}>
              <IconSymbol name="star.fill" size={20} color={customerPrimary} />
              <Text style={[styles.summaryValue, { color: customerTextPrimary }]}>150</Text>
            </View>
            <Text style={[styles.summaryLabel, { color: customerTextSecondary }]}>
              Loyalty Points
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <Pressable
            onPress={() => setActiveTab('Payment')}
            style={[
              styles.tab,
              activeTab === 'Payment' && {
                backgroundColor: customerPrimary,
              },
            ]}>
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === 'Payment'
                      ? customerTextPrimary
                      : customerTextPrimary,
                },
              ]}>
              Payment
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab('Rewards')}
            style={[
              styles.tab,
              activeTab === 'Rewards' && {
                backgroundColor: customerPrimary,
              },
            ]}>
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === 'Rewards'
                      ? customerTextPrimary
                      : customerTextPrimary,
                },
              ]}>
              Rewards
            </Text>
          </Pressable>
        </View>

        {activeTab === 'Payment' && (
          <View style={styles.content}>
            {/* Payment Methods Section */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>
                Payment Methods
              </Text>
              <View style={[styles.paymentCard, { backgroundColor: customerCardBg }]}>
                <View style={styles.paymentCardLeft}>
                  <View style={[styles.paymentIcon, { backgroundColor: customerPrimary }]}>
                    <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
                  </View>
                  <Text style={[styles.paymentText, { color: customerTextPrimary }]}>
                    Visa ending in 1234
                  </Text>
                </View>
                <TouchableOpacity>
                  <Text style={[styles.editLink, { color: customerPrimary }]}>Edit</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.paymentCard, { backgroundColor: customerCardBg }]}>
                <View style={styles.paymentCardLeft}>
                  <View style={[styles.paymentIcon, { backgroundColor: '#2196F3' }]}>
                    <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
                  </View>
                  <Text style={[styles.paymentText, { color: customerTextPrimary }]}>
                    Mastercard ending in 5678
                  </Text>
                </View>
                <TouchableOpacity>
                  <Text style={[styles.editLink, { color: customerPrimary }]}>Edit</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={[styles.addPaymentCard, { backgroundColor: customerCardBg }]}
                onPress={() => router.push('/pages/customer/payment-methods')}>
                <View style={[styles.addIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="plus" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.addPaymentText, { color: customerPrimary }]}>
                  + Add New Payment Method
                </Text>
              </TouchableOpacity>
              <View style={styles.securityNote}>
                <IconSymbol name="lock" size={14} color={customerTextSecondary} />
                <Text style={[styles.securityText, { color: customerTextSecondary }]}>
                  Your payment information is stored securely.
                </Text>
              </View>
            </View>

            {/* Wallet Section */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Wallet</Text>
              <TouchableOpacity
                style={[styles.walletItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.walletIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.walletText, { color: customerTextPrimary }]}>
                  Store Credit
                </Text>
                <Text style={[styles.walletAmount, { color: customerTextPrimary }]}>$25.00</Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.walletItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.walletIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="gift" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.walletText, { color: customerTextPrimary }]}>Gift Cards</Text>
                <Text style={[styles.walletAmount, { color: customerTextPrimary }]}>$50.00</Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.walletItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.walletIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="star.fill" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.walletText, { color: customerTextPrimary }]}>
                  Promo Codes
                </Text>
                <Text style={[styles.walletAmount, { color: customerTextPrimary }]}>View</Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
            </View>

            {/* More Actions Section */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>More Actions</Text>
              <TouchableOpacity
                style={[styles.actionItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.actionIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="heart.fill" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.actionText, { color: customerTextPrimary }]}>
                  Manage Membership
                </Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.actionIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="person.badge.plus.fill" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.actionText, { color: customerTextPrimary }]}>
                  Refer a Friend & Earn
                </Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.actionIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="heart.fill" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.actionText, { color: customerTextPrimary }]}>
                  Add a Tip to Past Appointment
                </Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionItem, { backgroundColor: customerCardBg }]}>
                <View style={[styles.actionIcon, { backgroundColor: customerPrimary }]}>
                  <IconSymbol name="arrow.right" size={20} color={customerTextPrimary} />
                </View>
                <Text style={[styles.actionText, { color: customerTextPrimary }]}>
                  Split a Payment
                </Text>
                <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeTab === 'Rewards' && (
          <View style={styles.content}>
            <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Rewards</Text>
            <Text style={[styles.rewardsDescription, { color: customerTextSecondary }]}>
              Your loyalty points and rewards will appear here.
            </Text>
          </View>
        )}

        {/* Bottom Button */}
        <TouchableOpacity
          style={[styles.bottomButton, { backgroundColor: customerPrimary }]}
          onPress={() => {
            // Handle purchase gift card
          }}>
          <Text style={[styles.bottomButtonText, { color: customerTextPrimary }]}>
            Purchase a Gift Card
          </Text>
        </TouchableOpacity>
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
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 20,
  },
  summaryItem: {
    flex: 1,
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  summaryLabel: {
    fontSize: 14,
    fontFamily: 'system',
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  paymentCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  editLink: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  addPaymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  addIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPaymentText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  securityText: {
    fontSize: 12,
    fontFamily: 'system',
  },
  walletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  walletIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  walletAmount: {
    fontSize: 16,
    fontWeight: '700',
    marginRight: 8,
    fontFamily: 'system',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  rewardsDescription: {
    fontSize: 14,
    fontFamily: 'system',
  },
  bottomButton: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  bottomButtonText: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
});

