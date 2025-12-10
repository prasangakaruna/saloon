import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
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

export default function PaymentMethodsScreen() {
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
          <IconSymbol name="chevron.left" size={24} color={colors.homeTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>
          Payment Methods
        </Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Cards & Wallets Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.homeTextPrimary }]}>Cards & Wallets</Text>
          
          <TouchableOpacity
            style={[styles.paymentMethodCard, { backgroundColor: colors.homeCardBackground }]}>
            <View style={styles.paymentMethodLeft}>
              <View style={[styles.paymentIcon, { backgroundColor: colors.homePrimaryAccent }]}>
                <IconSymbol name="star.fill" size={20} color={colors.homePrimaryButtonText} />
              </View>
              <View style={styles.paymentMethodInfo}>
                <Text style={[styles.paymentMethodName, { color: colors.homeTextPrimary }]}>
                  Apple Pay
                </Text>
                <Text style={[styles.paymentMethodSubtext, { color: colors.homePrimaryAccent }]}>
                  Default payment...
                </Text>
              </View>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentMethodCard, { backgroundColor: colors.homeCardBackground }]}>
            <View style={styles.paymentMethodLeft}>
              <View style={[styles.paymentIcon, { backgroundColor: colors.homePrimaryAccent }]}>
                <IconSymbol name="star.fill" size={20} color={colors.homePrimaryButtonText} />
              </View>
              <View style={styles.paymentMethodInfo}>
                <Text style={[styles.paymentMethodName, { color: colors.homeTextPrimary }]}>
                  Visa •••• 1234
                </Text>
                <Text style={[styles.paymentMethodSubtext, { color: colors.homeTextSecondary }]}>
                  Expires 12/25
                </Text>
              </View>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.paymentMethodCard, { backgroundColor: colors.homeCardBackground }]}>
            <View style={styles.paymentMethodLeft}>
              <View style={[styles.paymentIcon, { backgroundColor: '#2196F3' }]}>
                <IconSymbol name="star.fill" size={20} color={colors.homePrimaryButtonText} />
              </View>
              <View style={styles.paymentMethodInfo}>
                <Text style={[styles.paymentMethodName, { color: colors.homeTextPrimary }]}>
                  Mastercard •••• 5678
                </Text>
                <Text style={[styles.paymentMethodSubtext, { color: colors.homeTextSecondary }]}>
                  Expires 08/26
                </Text>
              </View>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Promotions Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.homeTextPrimary }]}>Promotions</Text>
          
          <View style={[styles.paymentMethodCard, { backgroundColor: colors.homeCardBackground }]}>
            <View style={styles.paymentMethodLeft}>
              <View style={[styles.paymentIcon, { backgroundColor: colors.homePrimaryAccent }]}>
                <IconSymbol name="star.fill" size={20} color={colors.homePrimaryButtonText} />
              </View>
              <View style={styles.paymentMethodInfo}>
                <Text style={[styles.paymentMethodName, { color: colors.homeTextPrimary }]}>
                  Ride Credits
                </Text>
                <Text style={[styles.paymentMethodSubtext, { color: colors.homeTextSecondary }]}>
                  $5.00 Balance
                </Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.paymentMethodCard, { backgroundColor: colors.homeCardBackground }]}>
            <View style={styles.paymentMethodLeft}>
              <View style={[styles.paymentIcon, { backgroundColor: colors.homePrimaryAccent }]}>
                <IconSymbol name="star.fill" size={20} color={colors.homePrimaryButtonText} />
              </View>
              <View style={styles.paymentMethodInfo}>
                <Text style={[styles.paymentMethodName, { color: colors.homeTextPrimary }]}>
                  Add Prom...
                </Text>
              </View>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </TouchableOpacity>
        </View>

        {/* Security Note */}
        <View style={styles.securityNote}>
          <IconSymbol name="lock" size={14} color={colors.homeTextSecondary} />
          <Text style={[styles.securityText, { color: colors.homeTextSecondary }]}>
            Your payment information is stored securely.
          </Text>
        </View>
      </ScrollView>

      {/* Add Payment Method Button */}
      <TouchableOpacity
        style={[styles.addButton, { backgroundColor: colors.homePrimaryAccent }]}
        onPress={() => {
          // Handle add payment method
        }}>
        <IconSymbol name="plus" size={24} color={colors.homePrimaryButtonText} />
        <Text style={[styles.addButtonText, { color: colors.homePrimaryButtonText }]}>
          Add Payment Method
        </Text>
      </TouchableOpacity>
      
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
    paddingBottom: 100,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  paymentMethodLeft: {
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
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  paymentMethodSubtext: {
    fontSize: 14,
    fontFamily: 'system',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  securityText: {
    fontSize: 12,
    fontFamily: 'system',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
});

