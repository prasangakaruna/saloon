import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';

interface Order {
  id: string;
  date: string;
  service: string;
  stylist: string;
  amount: string;
  status: 'completed' | 'cancelled' | 'refunded';
  image: string;
}

const orders: Order[] = [
  {
    id: '1',
    date: 'Oct 26, 2024',
    service: 'Balayage with Style',
    stylist: 'Jessica L.',
    amount: '$150',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80',
  },
  {
    id: '2',
    date: 'Oct 20, 2024',
    service: 'Haircut & Styling',
    stylist: 'Marco P.',
    amount: '$85',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
  },
  {
    id: '3',
    date: 'Oct 15, 2024',
    service: 'Color Treatment',
    stylist: 'Sarah M.',
    amount: '$120',
    status: 'cancelled',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
  },
  {
    id: '4',
    date: 'Oct 10, 2024',
    service: 'Manicure & Pedicure',
    stylist: 'Maria K.',
    amount: '$75',
    status: 'refunded',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80',
  },
];

export default function OrderHistoryScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#4CAF50';
      case 'cancelled':
        return '#FF5252';
      case 'refunded':
        return '#FFA726';
      default:
        return customerTextSecondary;
    }
  };

  const renderOrderCard = ({ item }: { item: Order }) => (
    <TouchableOpacity
      style={[styles.orderCard, { backgroundColor: customerCardBg }]}
      onPress={() => {
        // Navigate to order details
      }}>
      <Image source={{ uri: item.image }} style={styles.orderImage} contentFit="cover" />
      <View style={styles.orderContent}>
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <Text style={[styles.orderDate, { color: customerTextSecondary }]}>{item.date}</Text>
            <Text style={[styles.orderService, { color: customerTextPrimary }]}>{item.service}</Text>
            <Text style={[styles.orderStylist, { color: customerTextSecondary }]}>
              With {item.stylist}
            </Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) },
            ]}>
            <Text style={[styles.statusText, { color: customerTextPrimary }]}>
              {item.status}
            </Text>
          </View>
        </View>
        <View style={styles.orderFooter}>
          <Text style={[styles.orderAmount, { color: customerTextPrimary }]}>{item.amount}</Text>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={[styles.viewButtonText, { color: customerPrimary }]}>View Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Order History</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Orders List */}
      {orders.length > 0 ? (
        <FlatList
          data={orders}
          renderItem={renderOrderCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: customerCardBg }]}>
            <IconSymbol name="doc.text" size={48} color={customerPrimary} />
          </View>
          <Text style={[styles.emptyTitle, { color: customerTextPrimary }]}>No Orders Yet</Text>
          <Text style={[styles.emptyDescription, { color: customerTextSecondary }]}>
            Your order history will appear here.
          </Text>
        </View>
      )}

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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  orderCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  orderImage: {
    width: '100%',
    height: 150,
  },
  orderContent: {
    padding: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderDate: {
    fontSize: 12,
    marginBottom: 4,
    fontFamily: 'system',
  },
  orderService: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  orderStylist: {
    fontSize: 14,
    fontFamily: 'system',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
    fontFamily: 'system',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderAmount: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'system',
  },
  viewButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  emptyDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: 'system',
  },
});

