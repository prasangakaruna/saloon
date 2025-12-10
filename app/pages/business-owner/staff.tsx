import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BusinessOwnerTabs from './components/BusinessOwnerTabs';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  image: string;
  appointments: number;
  rating: number;
  status: 'online' | 'offline';
}

const staffMembers: StaffMember[] = [
  {
    id: '1',
    name: 'Jessica L.',
    role: 'Senior Stylist',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    appointments: 12,
    rating: 4.9,
    status: 'online',
  },
  {
    id: '2',
    name: 'Marco P.',
    role: 'Color Specialist',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=80',
    appointments: 8,
    rating: 4.8,
    status: 'online',
  },
  {
    id: '3',
    name: 'Maria K.',
    role: 'Nail Technician',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    appointments: 15,
    rating: 4.9,
    status: 'offline',
  },
  {
    id: '4',
    name: 'Sarah M.',
    role: 'Stylist',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    appointments: 10,
    rating: 4.7,
    status: 'online',
  },
];

export default function StaffScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
  // Use previous theme colors (teal/green theme)
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderStaffCard = ({ item }: { item: StaffMember }) => (
    <TouchableOpacity
      style={[styles.staffCard, { backgroundColor: customerCardBg }]}
      onPress={() => {
        // Navigate to staff details
      }}>
      <View style={styles.staffHeader}>
        <View style={styles.staffInfo}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: item.image }} style={styles.avatar} contentFit="cover" />
            <View
              style={[
                styles.statusIndicator,
                {
                  backgroundColor: item.status === 'online' ? '#4CAF50' : customerTextSecondary,
                },
              ]}
            />
          </View>
          <View style={styles.staffDetails}>
            <Text style={[styles.staffName, { color: customerTextPrimary }]}>{item.name}</Text>
            <Text style={[styles.staffRole, { color: customerTextSecondary }]}>{item.role}</Text>
            <View style={styles.staffStats}>
              <View style={styles.ratingRow}>
                <IconSymbol name="star.fill" size={14} color={colors.homeRatingGold} />
                <Text style={[styles.ratingText, { color: customerTextPrimary }]}>
                  {item.rating}
                </Text>
              </View>
              <Text style={[styles.appointmentsText, { color: customerTextSecondary }]}>
                • {item.appointments} appointments
              </Text>
            </View>
          </View>
        </View>
        <Pressable style={styles.moreButton}>
          <IconSymbol name="slider.horizontal.3" size={20} color={customerTextSecondary} />
        </Pressable>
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Staff Management</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            // Add new staff
          }}>
          <IconSymbol name="plus" size={24} color={customerPrimary} />
        </TouchableOpacity>
      </View>

      {/* Staff List */}
      {staffMembers.length > 0 ? (
        <FlatList
          data={staffMembers}
          renderItem={renderStaffCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: customerCardBg }]}>
            <IconSymbol name="person.3.fill" size={48} color={customerPrimary} />
          </View>
          <Text style={[styles.emptyTitle, { color: customerTextPrimary }]}>No Staff Members</Text>
          <Text style={[styles.emptyDescription, { color: customerTextSecondary }]}>
            Add staff members to manage your team.
          </Text>
        </View>
      )}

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
  addButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  staffCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  staffHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  staffInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#0D4D4A',
  },
  staffDetails: {
    flex: 1,
  },
  staffName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  staffRole: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'system',
  },
  staffStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  appointmentsText: {
    fontSize: 12,
    fontFamily: 'system',
  },
  moreButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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

