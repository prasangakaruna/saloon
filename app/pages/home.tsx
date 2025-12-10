import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { useState } from 'react';
import { router } from 'expo-router';
import {
  FlatList,
  Modal,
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
}

interface Stylist {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
}

interface Salon {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  image: string;
  services: string[];
  location: string;
  distance: string;
  category: string;
}

const categories: Category[] = [
  { id: '1', name: 'Haircut' },
  { id: '2', name: 'Color' },
  { id: '3', name: 'Nails' },
  { id: '4', name: 'Styling' },
  { id: '5', name: 'Beauty' },
];

const featuredStylists: Stylist[] = [
  {
    id: '1',
    name: 'Gabriella',
    rating: 4.9,
    reviewCount: 120,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    category: '1', // Haircut
  },
  {
    id: '2',
    name: 'Anna Marie',
    rating: 4.8,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    category: '2', // Color
  },
  {
    id: '3',
    name: 'Sophia',
    rating: 4.9,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    category: '4', // Styling
  },
  {
    id: '4',
    name: 'Isabella',
    rating: 5.0,
    reviewCount: 203,
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80',
    category: '2', // Color
  },
  {
    id: '5',
    name: 'Emma',
    rating: 4.9,
    reviewCount: 145,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    category: '1', // Haircut
  },
  {
    id: '6',
    name: 'Olivia',
    rating: 4.8,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
    category: '4', // Styling
  },
  {
    id: '7',
    name: 'Mia',
    rating: 4.9,
    reviewCount: 134,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
    category: '3', // Nails
  },
  {
    id: '8',
    name: 'Ava',
    rating: 4.8,
    reviewCount: 167,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    category: '5', // Beauty
  },
];

const popularSalons: Salon[] = [
  {
    id: '1',
    name: 'Aura Beauty Salon',
    rating: 4.9,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80',
    services: ['Balayage', "Women's Cut"],
    location: 'SoHo',
    distance: '1.2 mi away',
    category: '1', // Haircut
  },
  {
    id: '2',
    name: 'The Gents Barber',
    rating: 5.0,
    reviewCount: 180,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80',
    services: ['Fade', 'Beard Trim'],
    location: 'West Village',
    distance: '2.5 mi away',
    category: '1', // Haircut
  },
  {
    id: '3',
    name: 'Nail Haven Studio',
    rating: 4.8,
    reviewCount: 312,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    services: ['Gel', 'Manicure', 'Pedicure'],
    location: 'East Village',
    distance: '0.8 mi away',
    category: '3', // Nails
  },
  {
    id: '4',
    name: 'Color Studio NYC',
    rating: 4.9,
    reviewCount: 287,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    services: ['Hair Color', 'Highlights', 'Ombre'],
    location: 'Chelsea',
    distance: '1.8 mi away',
    category: '2', // Color
  },
  {
    id: '5',
    name: 'Glamour Nails & Spa',
    rating: 4.7,
    reviewCount: 425,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    services: ['Nail Art', 'Acrylic', 'Gel Polish'],
    location: 'Midtown',
    distance: '2.1 mi away',
    category: '3', // Nails
  },
  {
    id: '6',
    name: 'Elite Styling Studio',
    rating: 4.9,
    reviewCount: 198,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80',
    services: ['Bridal Styling', 'Updos', 'Hair Extensions'],
    location: 'Upper East Side',
    distance: '3.2 mi away',
    category: '4', // Styling
  },
  {
    id: '7',
    name: 'Beauty Bliss Salon',
    rating: 4.8,
    reviewCount: 356,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80',
    services: ['Facial', 'Waxing', 'Makeup'],
    location: 'Greenwich Village',
    distance: '1.5 mi away',
    category: '5', // Beauty
  },
  {
    id: '8',
    name: 'Classic Cuts',
    rating: 4.7,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80',
    services: ["Men's Cut", 'Trim', 'Shampoo'],
    location: 'Brooklyn',
    distance: '2.3 mi away',
    category: '1', // Haircut
  },
  {
    id: '9',
    name: 'Vibrant Colors',
    rating: 4.9,
    reviewCount: 267,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    services: ['Full Color', 'Root Touch-up', 'Toner'],
    location: 'Tribeca',
    distance: '1.9 mi away',
    category: '2', // Color
  },
  {
    id: '10',
    name: 'Perfect Polish',
    rating: 4.8,
    reviewCount: 298,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    services: ['French Manicure', 'Nail Repair', 'Paraffin'],
    location: 'Lower East Side',
    distance: '1.4 mi away',
    category: '3', // Nails
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [selectedCategory, setSelectedCategory] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Filter stylists and salons based on selected category
  const filteredStylists = featuredStylists.filter(
    (stylist) => stylist.category === selectedCategory
  );
  const filteredSalons = popularSalons.filter(
    (salon) => salon.category === selectedCategory
  );

  const handleLogout = () => {
    // Clear any user data/session here
    // You can add AsyncStorage or other storage clearing logic here
    // AsyncStorage.clear();
    
    setShowProfileMenu(false);
    // Navigate back to welcome screen
    router.replace('/welcome');
  };

  const renderCategoryItem = ({ item }: { item: Category }) => {
    const isSelected = item.id === selectedCategory;
    return (
      <Pressable
        onPress={() => setSelectedCategory(item.id)}
        style={[
          styles.categoryButton,
          {
            backgroundColor: isSelected
              ? colors.homeCategorySelected
              : colors.homeCategoryUnselected,
          },
        ]}>
        <Text style={[styles.categoryText, { color: colors.homeTextPrimary }]}>
          {item.name}
        </Text>
      </Pressable>
    );
  };

  const renderStylistItem = ({ item }: { item: Stylist }) => (
    <Pressable
      onPress={() => {
        router.push({
          pathname: '/pages/stylist-profile',
          params: {
            name: item.name,
            title: 'Senior Stylist',
            image: item.image,
            rating: item.rating.toString(),
            completed: item.reviewCount.toString(),
            followers: '850',
          },
        });
      }}>
      <View style={styles.stylistCard}>
        <Image
          source={{ uri: item.image }}
          style={styles.stylistImage}
          contentFit="cover"
        />
        <Text style={[styles.stylistName, { color: colors.homeTextPrimary }]}>
          {item.name}
        </Text>
        <View style={styles.ratingContainer}>
          <IconSymbol name="star.fill" size={14} color={colors.homeRatingGold} />
          <Text style={[styles.ratingText, { color: colors.homeTextPrimary }]}>
            {item.rating} ({item.reviewCount})
          </Text>
        </View>
      </View>
    </Pressable>
  );

  const renderSalonItem = ({ item }: { item: Salon }) => (
    <View style={[styles.salonCard, { backgroundColor: colors.homeCardBackground }]}>
      <Image
        source={{ uri: item.image }}
        style={styles.salonImage}
        contentFit="cover"
      />
      <View style={styles.salonInfo}>
        <Text style={[styles.salonName, { color: colors.homeTextPrimary }]}>
          {item.name}
        </Text>
        <View style={styles.ratingContainer}>
          <IconSymbol name="star.fill" size={14} color={colors.homeRatingGold} />
          <Text style={[styles.ratingText, { color: colors.homeTextPrimary }]}>
            {item.rating} ({item.reviewCount})
          </Text>
        </View>
        <Text style={[styles.salonServices, { color: colors.homeTextSecondary }]}>
          {item.services.join(', ')}
        </Text>
        <Text style={[styles.salonLocation, { color: colors.homeTextSecondary }]}>
          {item.location}, {item.distance}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.profileContainer}
            onPress={() => {
              router.push('/pages/customer');
            }}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
              }}
              style={styles.profileImage}
              contentFit="cover"
            />
          </Pressable>
          <View style={styles.greetingContainer}>
            <Text style={[styles.greeting, { color: colors.homeTextPrimary }]}>
              Hello, Jessica!
            </Text>
          </View>
          <Pressable style={styles.notificationButton}>
            <IconSymbol name="bell" size={24} color={colors.homeTextPrimary} />
          </Pressable>
        </View>

        {/* Profile Menu Modal */}
        <Modal
          visible={showProfileMenu}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowProfileMenu(false)}>
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setShowProfileMenu(false)}>
            <View
              style={[
                styles.profileMenu,
                { backgroundColor: colors.homeCardBackground },
              ]}
              onStartShouldSetResponder={() => true}>
              <View style={styles.profileMenuHeader}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
                  }}
                  style={styles.profileMenuImage}
                  contentFit="cover"
                />
                <Text style={[styles.profileMenuName, { color: colors.homeTextPrimary }]}>
                  Jessica
                </Text>
                <Text style={[styles.profileMenuEmail, { color: colors.homeTextSecondary }]}>
                  jessica@example.com
                </Text>
              </View>
              <View style={styles.profileMenuDivider} />
              <TouchableOpacity
                style={styles.profileMenuItem}
                onPress={handleLogout}>
                <IconSymbol name="arrow.right" size={20} color={colors.homePrimaryAccent} />
                <Text style={[styles.profileMenuText, { color: colors.homeTextPrimary }]}>
                  Log Out
                </Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Modal>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View
            style={[
              styles.searchBar,
              { backgroundColor: colors.homeSearchBackground },
            ]}>
            <IconSymbol name="magnifyingglass" size={20} color={colors.homeTextSecondary} />
            <TextInput
              style={[styles.searchInput, { color: colors.homeTextPrimary }]}
              placeholder="Service, stylist, or salon"
              placeholderTextColor={colors.homeTextSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <Pressable
            style={[
              styles.filterButton,
              { backgroundColor: colors.homePrimaryAccent },
            ]}>
            <IconSymbol name="slider.horizontal.3" size={20} color={colors.homeTextPrimary} />
          </Pressable>
        </View>

        {/* Category Filters */}
        <View style={styles.categoriesContainer}>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Featured Stylists */}
        {filteredStylists.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.homeTextPrimary }]}>
              Featured Stylists
            </Text>
            <FlatList
              data={filteredStylists}
              renderItem={renderStylistItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.stylistsList}
            />
          </View>
        )}

        {/* Popular Near You */}
        {filteredSalons.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.homeTextPrimary }]}>
              Popular Near You
            </Text>
            <View style={styles.salonsList}>
              {filteredSalons.map((salon) => (
                <View key={salon.id}>{renderSalonItem({ item: salon })}</View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  profileContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFB6C1',
    padding: 2,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 23,
  },
  greetingContainer: {
    flex: 1,
    marginLeft: 12,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'system',
  },
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  filterButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesContainer: {
    marginBottom: 24,
  },
  categoriesList: {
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    paddingHorizontal: 20,
    fontFamily: 'system',
  },
  stylistsList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  stylistCard: {
    width: 120,
    alignItems: 'center',
  },
  stylistImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 8,
  },
  stylistName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'system',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: 'system',
  },
  salonsList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  salonCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  salonImage: {
    width: '100%',
    height: 200,
  },
  salonInfo: {
    padding: 16,
  },
  salonName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  salonServices: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: 4,
    fontFamily: 'system',
  },
  salonLocation: {
    fontSize: 14,
    fontFamily: 'system',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  profileMenu: {
    borderRadius: 16,
    padding: 20,
    minWidth: 200,
    alignSelf: 'flex-start',
  },
  profileMenuHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  profileMenuImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  profileMenuName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  profileMenuEmail: {
    fontSize: 14,
    fontFamily: 'system',
  },
  profileMenuDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 12,
  },
  profileMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  profileMenuText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

