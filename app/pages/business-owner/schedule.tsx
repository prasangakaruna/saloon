import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router } from 'expo-router';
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
import BusinessOwnerTabs from './components/BusinessOwnerTabs';

interface Appointment {
  id: string;
  time: string;
  clientName: string;
  service: string;
  stylist: string;
  status: 'confirmed' | 'pending' | 'completed';
}

const appointments: Appointment[] = [
  {
    id: '1',
    time: '9:00 AM',
    clientName: 'Sarah M.',
    service: 'Haircut & Styling',
    stylist: 'Jessica L.',
    status: 'confirmed',
  },
  {
    id: '2',
    time: '10:30 AM',
    clientName: 'Emma L.',
    service: 'Color Treatment',
    stylist: 'Marco P.',
    status: 'confirmed',
  },
  {
    id: '3',
    time: '11:30 AM',
    clientName: 'Olivia K.',
    service: 'Manicure',
    stylist: 'Maria K.',
    status: 'pending',
  },
  {
    id: '4',
    time: '2:00 PM',
    clientName: 'Sophia R.',
    service: 'Haircut',
    stylist: 'Sarah M.',
    status: 'confirmed',
  },
  {
    id: '5',
    time: '3:30 PM',
    clientName: 'Isabella T.',
    service: 'Styling',
    stylist: 'Jessica L.',
    status: 'pending',
  },
];

export default function ScheduleScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [selectedDate, setSelectedDate] = useState('Today');
  
  // Use previous theme colors (teal/green theme)
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#4CAF50';
      case 'pending':
        return '#FFA726';
      case 'completed':
        return customerTextSecondary;
      default:
        return customerTextSecondary;
    }
  };

  const renderAppointmentItem = (appointment: Appointment) => (
    <View
      key={appointment.id}
      style={[styles.appointmentItem, { backgroundColor: customerCardBg }]}>
      <View style={styles.appointmentTime}>
        <Text style={[styles.timeText, { color: customerPrimary }]}>{appointment.time}</Text>
      </View>
      <View style={styles.appointmentDetails}>
        <View style={styles.appointmentHeader}>
          <Text style={[styles.clientName, { color: customerTextPrimary }]}>
            {appointment.clientName}
          </Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(appointment.status) },
            ]}>
            <Text style={[styles.statusText, { color: customerTextPrimary }]}>
              {appointment.status}
            </Text>
          </View>
        </View>
        <Text style={[styles.serviceText, { color: customerTextPrimary }]}>
          {appointment.service}
        </Text>
        <Text style={[styles.stylistText, { color: customerTextSecondary }]}>
          With {appointment.stylist}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Schedule</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            // Add new appointment
          }}>
          <IconSymbol name="plus" size={24} color={customerPrimary} />
        </TouchableOpacity>
      </View>

       <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
         {/* Date Filter */}
         <ScrollView
           horizontal
           showsHorizontalScrollIndicator={false}
           style={styles.dateFilter}
           contentContainerStyle={styles.dateFilterContent}>
           {['Today', 'Tomorrow', 'This Week', 'Next Week'].map((date) => (
             <TouchableOpacity
               key={date}
               onPress={() => setSelectedDate(date)}
               style={[
                 styles.dateButton,
                 {
                   backgroundColor:
                     selectedDate === date ? customerPrimary : customerCardBg,
                 },
               ]}>
               <Text
                 style={[
                   styles.dateText,
                   {
                     color:
                       selectedDate === date ? customerTextPrimary : customerTextSecondary,
                   },
                 ]}>
                 {date}
               </Text>
             </TouchableOpacity>
           ))}
         </ScrollView>

         {/* Appointments List */}
         <View style={styles.appointmentsContainer}>
           {appointments.map(renderAppointmentItem)}
         </View>
       </ScrollView>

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
  dateFilter: {
    marginTop: 8,
    marginBottom: 24,
  },
  dateFilterContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  dateButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 40,
    minWidth: 80,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  scrollView: {
    flex: 1,
  },
  appointmentsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  appointmentItem: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 16,
  },
  appointmentTime: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
  appointmentDetails: {
    flex: 1,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
    fontFamily: 'system',
  },
  serviceText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'system',
  },
  stylistText: {
    fontSize: 14,
    fontFamily: 'system',
  },
});

