import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';

interface Review {
  id: string;
  date: string;
  service: string;
  stylist: string;
  stylistImage: string;
  rating: number;
  review: string;
}

const reviews: Review[] = [
  {
    id: '1',
    date: 'Oct 26, 2024',
    service: 'Balayage with Style',
    stylist: 'Jessica L.',
    stylistImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
    review: 'Amazing service! Jessica did an incredible job with my balayage. Highly recommend!',
  },
  {
    id: '2',
    date: 'Oct 20, 2024',
    service: 'Haircut & Styling',
    stylist: 'Marco P.',
    stylistImage: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=80',
    rating: 5,
    review: 'Great haircut and styling. Marco is very professional and friendly.',
  },
  {
    id: '3',
    date: 'Oct 15, 2024',
    service: 'Color Treatment',
    stylist: 'Sarah M.',
    stylistImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    rating: 4,
    review: 'Good color treatment, but took longer than expected.',
  },
];

export default function MyReviewsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <IconSymbol
        key={i}
        name={i < rating ? 'star.fill' : 'star'}
        size={16}
        color={i < rating ? colors.homeRatingGold : customerTextSecondary}
      />
    ));
  };

  const renderReviewCard = ({ item }: { item: Review }) => (
    <View style={[styles.reviewCard, { backgroundColor: customerCardBg }]}>
      <View style={styles.reviewHeader}>
        <View style={styles.reviewHeaderLeft}>
          <Image source={{ uri: item.stylistImage }} style={styles.stylistAvatar} contentFit="cover" />
          <View style={styles.reviewInfo}>
            <Text style={[styles.stylistName, { color: customerTextPrimary }]}>{item.stylist}</Text>
            <Text style={[styles.serviceName, { color: customerTextSecondary }]}>{item.service}</Text>
            <Text style={[styles.reviewDate, { color: customerTextSecondary }]}>{item.date}</Text>
          </View>
        </View>
      </View>
      <View style={styles.ratingRow}>{renderStars(item.rating)}</View>
      <Text style={[styles.reviewText, { color: customerTextPrimary }]}>{item.review}</Text>
      <TouchableOpacity style={styles.editButton}>
        <Text style={[styles.editButtonText, { color: customerPrimary }]}>Edit Review</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>My Reviews</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <FlatList
          data={reviews}
          renderItem={renderReviewCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: customerCardBg }]}>
            <IconSymbol name="star.fill" size={48} color={customerPrimary} />
          </View>
          <Text style={[styles.emptyTitle, { color: customerTextPrimary }]}>No Reviews Yet</Text>
          <Text style={[styles.emptyDescription, { color: customerTextSecondary }]}>
            Your reviews will appear here after you leave them.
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
  reviewCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  reviewHeader: {
    marginBottom: 12,
  },
  reviewHeaderLeft: {
    flexDirection: 'row',
    gap: 12,
  },
  stylistAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  reviewInfo: {
    flex: 1,
  },
  stylistName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  serviceName: {
    fontSize: 14,
    marginBottom: 4,
    fontFamily: 'system',
  },
  reviewDate: {
    fontSize: 12,
    fontFamily: 'system',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 12,
  },
  reviewText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
    fontFamily: 'system',
  },
  editButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  editButtonText: {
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

