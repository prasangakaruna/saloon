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
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';
import { useState } from 'react';

interface Client {
  id: string;
  name: string;
  image: string;
  lastVisit: string;
  totalVisits: number;
  totalSpent: string;
}

const clients: Client[] = [
  {
    id: '1',
    name: 'Sarah M.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    lastVisit: 'Oct 20, 2024',
    totalVisits: 12,
    totalSpent: '$1,020',
  },
  {
    id: '2',
    name: 'Emma L.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    lastVisit: 'Oct 18, 2024',
    totalVisits: 8,
    totalSpent: '$680',
  },
  {
    id: '3',
    name: 'Olivia K.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
    lastVisit: 'Oct 15, 2024',
    totalVisits: 15,
    totalSpent: '$1,350',
  },
  {
    id: '4',
    name: 'Sophia R.',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80',
    lastVisit: 'Oct 12, 2024',
    totalVisits: 6,
    totalSpent: '$510',
  },
];

export default function ClientsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [searchQuery, setSearchQuery] = useState('');
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderClientCard = ({ item }: { item: Client }) => (
    <TouchableOpacity
      style={[styles.clientCard, { backgroundColor: customerCardBg }]}
      onPress={() => {
        // Navigate to client details
      }}>
      <Image source={{ uri: item.image }} style={styles.clientAvatar} contentFit="cover" />
      <View style={styles.clientInfo}>
        <Text style={[styles.clientName, { color: customerTextPrimary }]}>{item.name}</Text>
        <Text style={[styles.clientDetail, { color: customerTextSecondary }]}>
          Last visit: {item.lastVisit}
        </Text>
        <View style={styles.clientStats}>
          <Text style={[styles.clientStat, { color: customerTextSecondary }]}>
            {item.totalVisits} visits
          </Text>
          <Text style={[styles.clientStat, { color: customerTextSecondary }]}>
            • {item.totalSpent} total
          </Text>
        </View>
      </View>
      <Pressable style={styles.moreButton}>
        <IconSymbol name="slider.horizontal.3" size={20} color={customerTextSecondary} />
      </Pressable>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>My Clients</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: customerCardBg }]}>
          <IconSymbol name="magnifyingglass" size={20} color={customerTextSecondary} />
          <TextInput
            style={[styles.searchInput, { color: customerTextPrimary }]}
            placeholder="Search clients..."
            placeholderTextColor={customerTextSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Clients List */}
      {filteredClients.length > 0 ? (
        <FlatList
          data={filteredClients}
          renderItem={renderClientCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: customerCardBg }]}>
            <IconSymbol name="person.3.fill" size={48} color={customerPrimary} />
          </View>
          <Text style={[styles.emptyTitle, { color: customerTextPrimary }]}>No Clients Found</Text>
          <Text style={[styles.emptyDescription, { color: customerTextSecondary }]}>
            Your clients will appear here.
          </Text>
        </View>
      )}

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
  headerRight: {
    width: 40,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  clientAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  clientDetail: {
    fontSize: 14,
    marginBottom: 4,
    fontFamily: 'system',
  },
  clientStats: {
    flexDirection: 'row',
    gap: 8,
  },
  clientStat: {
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

