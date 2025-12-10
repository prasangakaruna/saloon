import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { useState } from 'react';
import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Category {
  id: string;
  name: string;
  icon: string;
}

interface Salon {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  image: string;
  location: string;
  distance: string;
  services: string[];
}

const categories: Category[] = [
  { id: '1', name: 'Haircut', icon: 'star.fill' },
  { id: '2', name: 'Color', icon: 'star.fill' },
  { id: '3', name: 'Nails', icon: 'star.fill' },
  { id: '4', name: 'Styling', icon: 'star.fill' },
  { id: '5', name: 'Beauty', icon: 'star.fill' },
];

const salons: Salon[] = [
  {
    id: '1',
    name: 'Aura Beauty Salon',
    rating: 4.9,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    location: '123 Beauty Lane',
    distance: '0.5 mi away',
    services: ['Haircut', 'Color', 'Styling'],
  },
  {
    id: '2',
    name: 'Glamour Studio',
    rating: 4.8,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80',
    location: '456 Fashion Street',
    distance: '1.2 mi away',
    services: ['Haircut', 'Styling', 'Beauty'],
  },
  {
    id: '3',
    name: 'Elite Styling Studio',
    rating: 4.7,
    reviewCount: 456,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
    location: '789 Style Avenue',
    distance: '0.8 mi away',
    services: ['Haircut', 'Color', 'Styling'],
  },
  {
    id: '4',
    name: 'The Nail Bar',
    rating: 4.9,
    reviewCount: 298,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80',
    location: '321 Polish Street',
    distance: '1.4 mi away',
    services: ['Nails', 'Manicure', 'Pedicure'],
  },
  {
    id: '5',
    name: 'Color Me Beautiful',
    rating: 4.6,
    reviewCount: 167,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
    location: '555 Color Boulevard',
    distance: '2.1 mi away',
    services: ['Color', 'Haircut', 'Beauty'],
  },
  {
    id: '6',
    name: 'Beauty Haven',
    rating: 4.8,
    reviewCount: 312,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    location: '777 Beauty Road',
    distance: '1.8 mi away',
    services: ['Beauty', 'Styling', 'Nails'],
  },
];

export default function ExploreScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [selectedCategory, setSelectedCategory] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSalons = salons.filter((salon) => {
    if (selectedCategory && salon.services.some((s) => categories.find((c) => c.id === selectedCategory)?.name === s)) {
      return true;
    }
    if (searchQuery && !salon.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const renderSalonCard = ({ item }: { item: Salon }) => (
    <TouchableOpacity
      style={[styles.salonCard, { backgroundColor: colors.homeCardBackground }]}
      onPress={() => {
        // Navigate to salon details
      }}>
      <Image source={{ uri: item.image }} style={styles.salonImage} contentFit="cover" />
      <View style={styles.salonContent}>
        <View style={styles.salonHeader}>
          <View style={styles.salonInfo}>
            <Text style={[styles.salonName, { color: colors.homeTextPrimary }]}>{item.name}</Text>
            <View style={styles.ratingRow}>
              <IconSymbol name="star.fill" size={16} color={colors.homeRatingGold} />
              <Text style={[styles.ratingText, { color: colors.homeTextPrimary }]}>
                {item.rating} ({item.reviewCount} reviews)
              </Text>
            </View>
            <Text style={[styles.salonLocation, { color: colors.homeTextSecondary }]}>
              {item.location} • {item.distance}
            </Text>
          </View>
        </View>
        <View style={styles.servicesRow}>
          {item.services.slice(0, 3).map((service, index) => (
            <View
              key={index}
              style={[styles.serviceTag, { backgroundColor: colors.homePrimaryAccent }]}>
              <Text style={[styles.serviceTagText, { color: colors.homeTextPrimary }]}>{service}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>Explore</Text>
        <Pressable style={styles.headerIcon}>
          <IconSymbol name="slider.horizontal.3" size={24} color={colors.homeTextPrimary} />
        </Pressable>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.homeSearchBackground }]}>
        <IconSymbol name="magnifyingglass" size={20} color={colors.homeTextSecondary} />
        <TextInput
          style={[styles.searchInput, { color: colors.homeTextPrimary }]}
          placeholder="Search salons, stylists..."
          placeholderTextColor={colors.homeTextSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            onPress={() => setSelectedCategory(category.id)}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  selectedCategory === category.id
                    ? colors.homeCategorySelected
                    : colors.homeCategoryUnselected,
              },
            ]}>
            <Text
              style={[
                styles.categoryText,
                {
                  color:
                    selectedCategory === category.id
                      ? colors.homeTextPrimary
                      : colors.homeTextSecondary,
                },
              ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Salons List */}
      <View style={styles.resultsHeader}>
        <Text style={[styles.resultsText, { color: colors.homeTextPrimary }]}>
          {filteredSalons.length} {filteredSalons.length === 1 ? 'Salon' : 'Salons'} Found
        </Text>
      </View>

      {filteredSalons.length > 0 ? (
        <FlatList
          data={filteredSalons}
          renderItem={renderSalonCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.homeCardBackground }]}>
            <IconSymbol name="explore" size={48} color={colors.homePrimaryAccent} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.homeTextPrimary }]}>
            No Salons Found
          </Text>
          <Text style={[styles.emptyDescription, { color: colors.homeTextSecondary }]}>
            Try adjusting your search or filters to find more results.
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  resultsHeader: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  resultsText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  salonCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  salonImage: {
    width: '100%',
    height: 200,
  },
  salonContent: {
    padding: 16,
  },
  salonHeader: {
    marginBottom: 12,
  },
  salonInfo: {
    flex: 1,
  },
  salonName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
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
  salonLocation: {
    fontSize: 14,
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
