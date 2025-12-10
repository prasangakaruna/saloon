import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';

export default function SupportHelpScreen() {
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
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>Support & Help</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.homeCardBackground }]}>
          <IconSymbol name="magnifyingglass" size={20} color={colors.homeTextSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.homeTextPrimary }]}
            placeholder="Search Help Center"
            placeholderTextColor={colors.homeTextSecondary}
          />
        </View>

        {/* Satisfaction Guarantee Section */}
        <View style={[styles.guaranteeCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={[styles.guaranteeIcon, { backgroundColor: colors.homePrimaryAccent }]}>
            <IconSymbol name="lock" size={24} color={colors.homePrimaryButtonText} />
          </View>
          <View style={styles.guaranteeContent}>
            <Text style={[styles.guaranteeTitle, { color: colors.homeTextPrimary }]}>
              Our Satisfaction Guarantee
            </Text>
            <Text style={[styles.guaranteeText, { color: colors.homeTextSecondary }]}>
              Not happy with your service? We'll help make it right with a free fix or a partial
              refund.
            </Text>
          </View>
        </View>

        {/* Help Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[styles.helpOption, { backgroundColor: colors.homeCardBackground }]}
            onPress={() => {
              // Navigate to help center
            }}>
            <View style={[styles.helpIcon, { backgroundColor: colors.homePrimaryAccent }]}>
              <IconSymbol name="star.fill" size={20} color={colors.homePrimaryButtonText} />
            </View>
            <View style={styles.helpContent}>
              <Text style={[styles.helpTitle, { color: colors.homeTextPrimary }]}>Help Center</Text>
              <Text style={[styles.helpSubtitle, { color: colors.homeTextSecondary }]}>
                Find FAQs, guides, and tutorials
              </Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.helpOption, { backgroundColor: colors.homeCardBackground }]}
            onPress={() => {
              // Navigate to live chat
            }}>
            <View style={[styles.helpIcon, { backgroundColor: colors.homePrimaryAccent }]}>
              <IconSymbol name="message" size={20} color={colors.homePrimaryButtonText} />
            </View>
            <View style={styles.helpContent}>
              <Text style={[styles.helpTitle, { color: colors.homeTextPrimary }]}>Live Chat</Text>
              <Text style={[styles.helpSubtitle, { color: colors.homeTextSecondary }]}>
                Available 9am-5pm
              </Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.helpOption, { backgroundColor: colors.homeCardBackground }]}
            onPress={() => {
              // Navigate to refund request
            }}>
            <View style={[styles.helpIcon, { backgroundColor: colors.homePrimaryAccent }]}>
              <IconSymbol name="doc.text" size={20} color={colors.homePrimaryButtonText} />
            </View>
            <View style={styles.helpContent}>
              <Text style={[styles.helpTitle, { color: colors.homeTextPrimary }]}>
                Submit a Refund Request
              </Text>
              <Text style={[styles.helpSubtitle, { color: colors.homeTextSecondary }]}>
                Start a request for a recent appointment
              </Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  guaranteeCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 24,
    gap: 16,
  },
  guaranteeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guaranteeContent: {
    flex: 1,
  },
  guaranteeTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  guaranteeText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'system',
  },
  optionsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  helpOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  helpIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpContent: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  helpSubtitle: {
    fontSize: 14,
    fontFamily: 'system',
  },
});

