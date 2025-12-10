import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';

interface EarningsItem {
  id: string;
  date: string;
  client: string;
  service: string;
  amount: string;
}

const earningsData: EarningsItem[] = [
  {
    id: '1',
    date: 'Today',
    client: 'Sarah M.',
    service: 'Haircut & Styling',
    amount: '$85',
  },
  {
    id: '2',
    date: 'Today',
    client: 'Emma L.',
    service: 'Color Treatment',
    amount: '$220',
  },
  {
    id: '3',
    date: 'Yesterday',
    client: 'Olivia K.',
    service: 'Balayage',
    amount: '$280',
  },
  {
    id: '4',
    date: 'Yesterday',
    client: 'Sophia R.',
    service: 'Haircut',
    amount: '$75',
  },
];

export default function EarningsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [selectedPeriod, setSelectedPeriod] = useState('Today');
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderEarningsItem = (item: EarningsItem) => (
    <View key={item.id} style={[styles.earningsItem, { backgroundColor: customerCardBg }]}>
      <View style={styles.earningsInfo}>
        <Text style={[styles.serviceName, { color: customerTextPrimary }]}>{item.service}</Text>
        <Text style={[styles.clientName, { color: customerTextSecondary }]}>
          {item.client} • {item.date}
        </Text>
      </View>
      <Text style={[styles.amountText, { color: customerTextPrimary }]}>{item.amount}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Earnings & Reports</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={[styles.summaryCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.summaryLabel, { color: customerTextSecondary }]}>Total Earnings</Text>
            <Text style={[styles.summaryAmount, { color: customerTextPrimary }]}>$12,450</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: customerCardBg }]}>
            <Text style={[styles.summaryLabel, { color: customerTextSecondary }]}>This Month</Text>
            <Text style={[styles.summaryAmount, { color: customerTextPrimary }]}>$3,200</Text>
          </View>
        </View>

        {/* Period Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.periodFilter}
          contentContainerStyle={styles.periodFilterContent}>
          {['Today', 'This Week', 'This Month', 'This Year'].map((period) => (
            <TouchableOpacity
              key={period}
              onPress={() => setSelectedPeriod(period)}
              style={[
                styles.periodButton,
                {
                  backgroundColor:
                    selectedPeriod === period ? customerPrimary : customerCardBg,
                },
              ]}>
              <Text
                style={[
                  styles.periodText,
                  {
                    color:
                      selectedPeriod === period ? customerTextPrimary : customerTextSecondary,
                  },
                ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Earnings List */}
        <View style={styles.earningsList}>
          <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Recent Earnings</Text>
          {earningsData.map(renderEarningsItem)}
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
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 24,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
  },
  summaryLabel: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'system',
  },
  summaryAmount: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'system',
  },
  periodFilter: {
    marginBottom: 24,
  },
  periodFilterContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  periodButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 40,
    minWidth: 80,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  earningsList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  earningsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  earningsInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  clientName: {
    fontSize: 14,
    fontFamily: 'system',
  },
  amountText: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'system',
  },
});

