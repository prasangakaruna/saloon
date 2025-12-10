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
import BusinessOwnerTabs from './components/BusinessOwnerTabs';

interface RevenueItem {
  id: string;
  date: string;
  service: string;
  client: string;
  amount: string;
  stylist: string;
}

const revenueData: RevenueItem[] = [
  {
    id: '1',
    date: 'Today',
    service: 'Haircut & Styling',
    client: 'Sarah M.',
    amount: '$85',
    stylist: 'Jessica L.',
  },
  {
    id: '2',
    date: 'Today',
    service: 'Color Treatment',
    client: 'Emma L.',
    amount: '$220',
    stylist: 'Marco P.',
  },
  {
    id: '3',
    date: 'Today',
    service: 'Manicure',
    client: 'Olivia K.',
    amount: '$50',
    stylist: 'Maria K.',
  },
  {
    id: '4',
    date: 'Yesterday',
    service: 'Haircut',
    client: 'Sophia R.',
    amount: '$75',
    stylist: 'Sarah M.',
  },
  {
    id: '5',
    date: 'Yesterday',
    service: 'Styling',
    client: 'Isabella T.',
    amount: '$65',
    stylist: 'Jessica L.',
  },
];

export default function RevenueScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [selectedPeriod, setSelectedPeriod] = useState('Today');
  
  // Use previous theme colors (teal/green theme)
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderRevenueItem = (item: RevenueItem) => (
    <View key={item.id} style={[styles.revenueItem, { backgroundColor: customerCardBg }]}>
      <View style={styles.revenueInfo}>
        <Text style={[styles.serviceName, { color: customerTextPrimary }]}>{item.service}</Text>
        <Text style={[styles.clientName, { color: customerTextSecondary }]}>
          {item.client} • {item.stylist}
        </Text>
        <Text style={[styles.dateText, { color: customerTextSecondary }]}>{item.date}</Text>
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Revenue & Reports</Text>
        <View style={styles.headerRight} />
      </View>

       <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
         {/* Summary Cards */}
         <View style={styles.summaryContainer}>
           <View style={[styles.summaryCard, { backgroundColor: customerCardBg }]}>
             <Text style={[styles.summaryLabel, { color: customerTextSecondary }]}>Total Revenue</Text>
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

         {/* Revenue List */}
         <View style={styles.revenueList}>
           <Text style={[styles.sectionTitle, { color: customerTextPrimary }]}>Recent Transactions</Text>
           {revenueData.map(renderRevenueItem)}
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
  scrollView: {
    flex: 1,
  },
  revenueList: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  revenueItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  revenueInfo: {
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
    marginBottom: 4,
    fontFamily: 'system',
  },
  dateText: {
    fontSize: 12,
    fontFamily: 'system',
  },
  amountText: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'system',
  },
});

