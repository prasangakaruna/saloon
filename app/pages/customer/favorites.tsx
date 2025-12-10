import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';

interface Favorite {
  id: string;
  name: string;
  type: 'stylist' | 'salon';
  rating: number;
  reviewCount: number;
  image: string;
  location?: string;
  services?: string[];
}

const favorites: Favorite[] = [
  {
    id: '1',
    name: 'Marco P.',
    type: 'stylist',
    rating: 4.9,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80',
    location: 'Aura Beauty Salon',
  },
  {
    id: '2',
    name: 'Jessica L.',
    type: 'stylist',
    rating: 4.8,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    location: 'Glamour Studio',
  },
  {
    id: '3',
    name: 'Elite Styling Studio',
    type: 'salon',
    rating: 4.7,
    reviewCount: 456,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
    location: '123 Fashion Street',
    services: ['Haircut', 'Color', 'Styling'],
  },
];

export default function FavoritesScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderFavoriteCard = ({ item }: { item: Favorite }) => (
    <TouchableOpacity
      style={[styles.favoriteCard, { backgroundColor: customerCardBg }]}
      onPress={() => {
        if (item.type === 'stylist') {
          router.push({
            pathname: '/pages/customer/stylist-profile',
            params: {
              name: item.name,
              title: `Stylist at ${item.location}`,
              image: item.image,
              rating: item.rating.toString(),
              reviewCount: item.reviewCount.toString(),
            },
          });
        }
      }}>
      <Image source={{ uri: item.image }} style={styles.favoriteImage} contentFit="cover" />
      <View style={styles.favoriteContent}>
        <View style={styles.favoriteHeader}>
          <View style={styles.favoriteInfo}>
            <Text style={[styles.favoriteName, { color: customerTextPrimary }]}>{item.name}</Text>
            {item.location && (
              <Text style={[styles.favoriteLocation, { color: customerTextSecondary }]}>
                {item.location}
              </Text>
            )}
          </View>
          <Pressable
            style={styles.heartButton}
            onPress={() => {
              // Handle unfavorite
            }}>
            <IconSymbol name="heart.fill" size={24} color={customerPrimary} />
          </Pressable>
        </View>
        <View style={styles.ratingRow}>
          <IconSymbol name="star.fill" size={16} color={colors.homeRatingGold} />
          <Text style={[styles.ratingText, { color: customerTextPrimary }]}>
            {item.rating} ({item.reviewCount} reviews)
          </Text>
        </View>
        {item.services && (
          <View style={styles.servicesRow}>
            {item.services.slice(0, 3).map((service, index) => (
              <View
                key={index}
                style={[styles.serviceTag, { backgroundColor: customerPrimary }]}>
                <Text style={[styles.serviceTagText, { color: customerTextPrimary }]}>
                  {service}
                </Text>
              </View>
            ))}
          </View>
        )}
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Favorites</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Favorites List */}
      {favorites.length > 0 ? (
        <FlatList
          data={favorites}
          renderItem={renderFavoriteCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: customerCardBg }]}>
            <IconSymbol name="heart" size={48} color={customerPrimary} />
          </View>
          <Text style={[styles.emptyTitle, { color: customerTextPrimary }]}>No Favorites Yet</Text>
          <Text style={[styles.emptyDescription, { color: customerTextSecondary }]}>
            Start adding stylists and salons to your favorites to see them here.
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
  favoriteCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  favoriteImage: {
    width: '100%',
    height: 200,
  },
  favoriteContent: {
    padding: 16,
  },
  favoriteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  favoriteInfo: {
    flex: 1,
  },
  favoriteName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  favoriteLocation: {
    fontSize: 14,
    fontFamily: 'system',
  },
  heartButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  servicesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  serviceTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  serviceTagText: {
    fontSize: 12,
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

