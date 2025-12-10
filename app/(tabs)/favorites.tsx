import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Favorite {
  id: string;
  name: string;
  type: 'stylist' | 'salon';
  rating: number;
  reviewCount: number;
  image: string;
  location?: string;
  distance?: string;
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
    distance: '0.8 mi away',
    services: ['Haircut', 'Color', 'Styling'],
  },
  {
    id: '4',
    name: 'The Nail Bar',
    type: 'salon',
    rating: 4.9,
    reviewCount: 298,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80',
    location: '456 Polish Street',
    distance: '1.2 mi away',
    services: ['Manicure', 'Pedicure', 'Nail Art'],
  },
];

export default function FavoritesScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Stylists', 'Salons'];

  const filteredFavorites =
    activeFilter === 'All'
      ? favorites
      : activeFilter === 'Stylists'
        ? favorites.filter((f) => f.type === 'stylist')
        : favorites.filter((f) => f.type === 'salon');

  const renderFavoriteCard = ({ item }: { item: Favorite }) => (
    <TouchableOpacity
      style={[styles.favoriteCard, { backgroundColor: colors.homeCardBackground }]}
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
            <Text style={[styles.favoriteName, { color: colors.homeTextPrimary }]}>
              {item.name}
            </Text>
            {item.location && (
              <Text style={[styles.favoriteLocation, { color: colors.homeTextSecondary }]}>
                {item.location}
              </Text>
            )}
            {item.distance && (
              <Text style={[styles.favoriteDistance, { color: colors.homeTextSecondary }]}>
                {item.distance}
              </Text>
            )}
          </View>
          <Pressable
            style={styles.heartButton}
            onPress={() => {
              // Handle unfavorite
            }}>
            <IconSymbol name="heart.fill" size={24} color={colors.homePrimaryAccent} />
          </Pressable>
        </View>
        <View style={styles.ratingRow}>
          <IconSymbol name="star.fill" size={16} color={colors.homeRatingGold} />
          <Text style={[styles.ratingText, { color: colors.homeTextPrimary }]}>
            {item.rating} ({item.reviewCount} reviews)
          </Text>
        </View>
        {item.services && (
          <View style={styles.servicesRow}>
            {item.services.slice(0, 3).map((service, index) => (
              <View
                key={index}
                style={[styles.serviceTag, { backgroundColor: colors.homePrimaryAccent }]}>
                <Text style={[styles.serviceTagText, { color: colors.homeTextPrimary }]}>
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
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>Favorites</Text>
        <Pressable style={styles.headerIcon}>
          <IconSymbol name="magnifyingglass" size={24} color={colors.homeTextPrimary} />
        </Pressable>
      </View>

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setActiveFilter(filter)}
            style={[
              styles.filterButton,
              {
                backgroundColor:
                  activeFilter === filter
                    ? colors.homePrimaryAccent
                    : colors.homeCardBackground,
              },
            ]}>
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    activeFilter === filter
                      ? colors.homeTextPrimary
                      : colors.homeTextSecondary,
                },
              ]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Favorites List */}
      {filteredFavorites.length > 0 ? (
        <FlatList
          data={filteredFavorites}
          renderItem={renderFavoriteCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.homeCardBackground }]}>
            <IconSymbol name="heart" size={48} color={colors.homePrimaryAccent} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.homeTextPrimary }]}>
            No Favorites Yet
          </Text>
          <Text style={[styles.emptyDescription, { color: colors.homeTextSecondary }]}>
            Start adding stylists and salons to your favorites to see them here.
          </Text>
        </View>
      )}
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
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: 'system',
  },
  headerIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filtersContainer: {
    paddingBottom: 30,
    marginTop: 0,
  },
  filtersContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 40,
    minWidth: 80,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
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
    marginBottom: 2,
    fontFamily: 'system',
  },
  favoriteDistance: {
    fontSize: 12,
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
