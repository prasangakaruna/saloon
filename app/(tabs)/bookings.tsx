import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Appointment {
  id: string;
  date: string;
  time: string;
  service: string;
  providerName: string;
  providerImage: string;
  location: string;
  price: string;
  image: string;
}

const upcomingAppointments: Appointment[] = [
  {
    id: '1',
    date: 'Tuesday, Oct 26',
    time: '2:00 PM',
    service: 'Balayage with Style',
    providerName: 'Jessica L.',
    providerImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    location: 'at Glamour Studio, 123 Beauty Lane',
    price: '$150',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
  },
  {
    id: '2',
    date: 'Friday, Nov 5',
    time: '11:00 AM',
    service: 'Classic Manicure',
    providerName: 'Maria K.',
    providerImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    location: 'at The Nail Bar, 456 Polish Street',
    price: '$50',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80',
  },
];

const historyAppointments: Appointment[] = [
  {
    id: '3',
    date: 'Monday, Oct 18',
    time: '3:00 PM',
    service: 'Haircut & Styling',
    providerName: 'Sarah M.',
    providerImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    location: 'at Style Studio, 789 Fashion Ave',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&q=80',
  },
];

export default function BookingsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [activeTab, setActiveTab] = useState('Upcoming');

  const renderAppointmentCard = (appointment: Appointment) => (
    <View
      key={appointment.id}
      style={[styles.appointmentCard, { backgroundColor: colors.homeCardBackground }]}>
      <Image source={{ uri: appointment.image }} style={styles.appointmentImage} contentFit="cover" />
      <View style={styles.appointmentContent}>
        <View style={styles.appointmentHeader}>
          <View style={styles.appointmentInfo}>
            <Text style={[styles.appointmentDateTime, { color: colors.homeTextPrimary }]}>
              {appointment.date} at {appointment.time}
            </Text>
            <Text style={[styles.appointmentService, { color: colors.homeTextPrimary }]}>
              {appointment.service}
            </Text>
            <View style={styles.providerRow}>
              <Text style={[styles.providerLabel, { color: colors.homeTextSecondary }]}>With </Text>
              <Image
                source={{ uri: appointment.providerImage }}
                style={styles.providerAvatar}
                contentFit="cover"
              />
              <Text style={[styles.providerName, { color: colors.homeTextPrimary }]}>
                {appointment.providerName}
              </Text>
            </View>
            <Text style={[styles.appointmentLocation, { color: colors.homeTextSecondary }]}>
              {appointment.location}
            </Text>
            <Text style={[styles.appointmentPrice, { color: colors.homeTextPrimary }]}>
              {appointment.price}
            </Text>
          </View>
          <View style={styles.appointmentActions}>
            <Pressable style={styles.actionIcon}>
              <IconSymbol name="calendar" size={20} color={colors.homeTextPrimary} />
            </Pressable>
            <Pressable style={styles.actionIcon}>
              <IconSymbol name="arrow.right" size={20} color={colors.homeTextPrimary} />
            </Pressable>
          </View>
        </View>
        {activeTab === 'Upcoming' && (
          <View style={styles.appointmentButtons}>
            <TouchableOpacity
              style={[styles.cancelButton, { backgroundColor: colors.homeCardBackground }]}>
              <Text style={[styles.cancelButtonText, { color: colors.homeTextPrimary }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.rescheduleButton, { backgroundColor: colors.homePrimaryAccent }]}>
              <Text style={[styles.rescheduleButtonText, { color: colors.homeTextPrimary }]}>
                Reschedule
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={[styles.emptyIcon, { backgroundColor: colors.homeCardBackground }]}>
        <IconSymbol name="calendar" size={48} color={colors.homePrimaryAccent} />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.homeTextPrimary }]}>
        No {activeTab === 'Upcoming' ? 'Upcoming' : 'Past'} Appointments
      </Text>
      <Text style={[styles.emptyDescription, { color: colors.homeTextSecondary }]}>
        {activeTab === 'Upcoming'
          ? "You don't have any appointments scheduled yet. Ready to book your next look?"
          : "You don't have any past appointments yet."}
      </Text>
      {activeTab === 'Upcoming' && (
        <TouchableOpacity
          style={[styles.bookButton, { backgroundColor: colors.homePrimaryAccent }]}
          onPress={() => {
            // Navigate to booking
          }}>
          <Text style={[styles.bookButtonText, { color: colors.homeTextPrimary }]}>
            Book a Service
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>My Bookings</Text>
        <Pressable style={styles.headerIcon}>
          <IconSymbol name="magnifyingglass" size={24} color={colors.homeTextPrimary} />
        </Pressable>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Pressable
          onPress={() => setActiveTab('Upcoming')}
          style={[styles.tab, activeTab === 'Upcoming' && styles.activeTab]}>
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === 'Upcoming'
                    ? colors.homePrimaryAccent
                    : colors.homeTextSecondary,
              },
            ]}>
            Upcoming
          </Text>
          {activeTab === 'Upcoming' && (
            <View style={[styles.tabIndicator, { backgroundColor: colors.homePrimaryAccent }]} />
          )}
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('History')}
          style={[styles.tab, activeTab === 'History' && styles.activeTab]}>
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === 'History'
                    ? colors.homePrimaryAccent
                    : colors.homeTextSecondary,
              },
            ]}>
            History
          </Text>
          {activeTab === 'History' && (
            <View style={[styles.tabIndicator, { backgroundColor: colors.homePrimaryAccent }]} />
          )}
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'Upcoming' ? (
          <>
            {upcomingAppointments.map(renderAppointmentCard)}
            {upcomingAppointments.length === 0 && renderEmptyState()}
          </>
        ) : (
          <>
            {historyAppointments.map(renderAppointmentCard)}
            {historyAppointments.length === 0 && renderEmptyState()}
          </>
        )}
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
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    position: 'relative',
  },
  activeTab: {},
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  scrollView: {
    flex: 1,
  },
  appointmentCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  appointmentImage: {
    width: '100%',
    height: 200,
  },
  appointmentContent: {
    padding: 16,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentDateTime: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  appointmentService: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 6,
  },
  providerLabel: {
    fontSize: 14,
    fontFamily: 'system',
  },
  providerAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  providerName: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  appointmentLocation: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'system',
  },
  appointmentPrice: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  appointmentActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appointmentButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  rescheduleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  rescheduleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 60,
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
    marginBottom: 24,
    lineHeight: 20,
    fontFamily: 'system',
  },
  bookButton: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  bookButtonText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
});
