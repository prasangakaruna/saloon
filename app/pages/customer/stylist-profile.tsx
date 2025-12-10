import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CustomerStylistProfileScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const params = useLocalSearchParams();
  const [isFavorite, setIsFavorite] = useState(false);

  const stylistName = (params.name as string) || 'Marco P.';
  const stylistTitle = (params.title as string) || 'Color & Balayage Specialist at Aura Beauty';
  const stylistImage = (params.image as string) || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80';
  const rating = (params.rating as string) || '4.9';
  const reviewCount = (params.reviewCount as string) || '234';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={colors.homeTextPrimary} />
        </Pressable>
        <View style={styles.headerRight}>
          <Pressable onPress={() => setIsFavorite(!isFavorite)} style={styles.headerIcon}>
            <IconSymbol
              name={isFavorite ? 'heart.fill' : 'heart'}
              size={24}
              color={isFavorite ? colors.homePrimaryAccent : colors.homeTextPrimary}
            />
          </Pressable>
          <Pressable style={styles.headerIcon}>
            <IconSymbol name="arrow.right" size={24} color={colors.homeTextPrimary} />
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image source={{ uri: stylistImage }} style={styles.profileImage} contentFit="cover" />
            <View style={[styles.verifiedBadge, { backgroundColor: '#4CAF50' }]}>
              <IconSymbol name="star.fill" size={16} color={colors.homePrimaryButtonText} />
            </View>
          </View>
          <Text style={[styles.profileName, { color: colors.homeTextPrimary }]}>
            {stylistName}
          </Text>
          <Text style={[styles.profileTitle, { color: colors.homeTextSecondary }]}>
            {stylistTitle}
          </Text>
          <View style={styles.ratingRow}>
            <IconSymbol name="star.fill" size={18} color={colors.homeRatingGold} />
            <Text style={[styles.ratingDisplay, { color: colors.homeTextPrimary }]}>
              {rating} ({reviewCount} reviews)
            </Text>
          </View>
        </View>
      </ScrollView>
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
  headerRight: {
    flexDirection: 'row',
    gap: 16,
  },
  headerIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#0D4D4A',
  },
  profileName: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  profileTitle: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: 'system',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingDisplay: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

