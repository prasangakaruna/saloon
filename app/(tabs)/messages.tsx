import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { useState } from 'react';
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

interface Message {
  id: string;
  name: string;
  image: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  unreadCount?: number;
}

const messages: Message[] = [
  {
    id: '1',
    name: 'Jessica L.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    lastMessage: 'Thank you for booking! See you on Tuesday at 2:00 PM.',
    timestamp: '2h ago',
    unread: true,
    unreadCount: 2,
  },
  {
    id: '2',
    name: 'Marco P.',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=80',
    lastMessage: 'Your appointment is confirmed for next week.',
    timestamp: '1d ago',
    unread: false,
  },
  {
    id: '3',
    name: 'Elite Styling Studio',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=100&q=80',
    lastMessage: 'We have a special offer this month!',
    timestamp: '3d ago',
    unread: true,
    unreadCount: 1,
  },
  {
    id: '4',
    name: 'Maria K.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    lastMessage: 'Thanks for the great review!',
    timestamp: '1w ago',
    unread: false,
  },
];

export default function MessagesScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [searchQuery, setSearchQuery] = useState('');

  const renderMessageItem = ({ item }: { item: Message }) => (
    <TouchableOpacity
      style={[styles.messageItem, { backgroundColor: colors.homeCardBackground }]}
      onPress={() => {
        // Navigate to chat
      }}>
      <Image source={{ uri: item.image }} style={styles.avatar} contentFit="cover" />
      <View style={styles.messageContent}>
        <View style={styles.messageHeader}>
          <Text style={[styles.messageName, { color: colors.homeTextPrimary }]}>{item.name}</Text>
          <Text style={[styles.messageTime, { color: colors.homeTextSecondary }]}>
            {item.timestamp}
          </Text>
        </View>
        <View style={styles.messageFooter}>
          <Text
            style={[
              styles.messageText,
              {
                color: item.unread ? colors.homeTextPrimary : colors.homeTextSecondary,
                fontWeight: item.unread ? '600' : '400',
              },
            ]}
            numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unread && item.unreadCount && (
            <View style={[styles.unreadBadge, { backgroundColor: colors.homePrimaryAccent }]}>
              <Text style={[styles.unreadCount, { color: colors.homeTextPrimary }]}>
                {item.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>Messages</Text>
        <Pressable style={styles.headerIcon}>
          <IconSymbol name="plus" size={24} color={colors.homeTextPrimary} />
        </Pressable>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.homeCardBackground }]}>
        <IconSymbol name="magnifyingglass" size={20} color={colors.homeTextSecondary} />
        <TextInput
          style={[styles.searchInput, { color: colors.homeTextPrimary }]}
          placeholder="Search messages..."
          placeholderTextColor={colors.homeTextSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Messages List */}
      {messages.length > 0 ? (
        <FlatList
          data={messages}
          renderItem={renderMessageItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.homeCardBackground }]}>
            <IconSymbol name="message" size={48} color={colors.homePrimaryAccent} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.homeTextPrimary }]}>
            No Messages Yet
          </Text>
          <Text style={[styles.emptyDescription, { color: colors.homeTextSecondary }]}>
            Your conversations with stylists and salons will appear here.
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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  messageItem: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  messageName: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
  messageTime: {
    fontSize: 12,
    fontFamily: 'system',
  },
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  messageText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'system',
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  unreadCount: {
    fontSize: 12,
    fontWeight: '700',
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
