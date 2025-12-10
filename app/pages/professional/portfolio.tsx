import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';

const portfolioImages = [
  'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80',
  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
];

export default function PortfolioScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderPortfolioItem = ({ item, index }: { item: string; index: number }) => (
    <View style={styles.portfolioItem}>
      <Image source={{ uri: item }} style={styles.portfolioImage} contentFit="cover" />
      <Pressable style={[styles.deleteButton, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
        <IconSymbol name="arrow.right" size={16} color={customerTextPrimary} />
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Portfolio</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            // Add new image
          }}>
          <IconSymbol name="plus" size={24} color={customerPrimary} />
        </TouchableOpacity>
      </View>

      {/* Portfolio Grid */}
      <FlatList
        data={portfolioImages}
        renderItem={renderPortfolioItem}
        keyExtractor={(item, index) => `portfolio-${index}`}
        numColumns={2}
        contentContainerStyle={styles.portfolioGrid}
        columnWrapperStyle={styles.portfolioRow}
        showsVerticalScrollIndicator={false}
      />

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
  addButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  portfolioGrid: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  portfolioRow: {
    gap: 12,
    marginBottom: 12,
  },
  portfolioItem: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  portfolioImage: {
    width: '100%',
    height: '100%',
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

