import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfessionalTabs from './components/ProfessionalTabs';

interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  category: string;
}

const services: Service[] = [
  {
    id: '1',
    name: 'Haircut & Styling',
    duration: '60 min',
    price: '$85',
    category: 'Haircut',
  },
  {
    id: '2',
    name: 'Color Treatment',
    duration: '120 min',
    price: '$220',
    category: 'Color',
  },
  {
    id: '3',
    name: 'Balayage',
    duration: '180 min',
    price: '$280',
    category: 'Color',
  },
  {
    id: '4',
    name: 'Haircut',
    duration: '45 min',
    price: '$75',
    category: 'Haircut',
  },
  {
    id: '5',
    name: 'Styling',
    duration: '30 min',
    price: '$65',
    category: 'Styling',
  },
];

export default function ServicesScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const renderServiceCard = (service: Service) => (
    <View key={service.id} style={[styles.serviceCard, { backgroundColor: customerCardBg }]}>
      <View style={styles.serviceInfo}>
        <Text style={[styles.serviceName, { color: customerTextPrimary }]}>{service.name}</Text>
        <View style={styles.serviceDetails}>
          <Text style={[styles.serviceDetail, { color: customerTextSecondary }]}>
            {service.duration}
          </Text>
          <Text style={[styles.serviceDetail, { color: customerTextSecondary }]}>•</Text>
          <Text style={[styles.serviceDetail, { color: customerTextSecondary }]}>
            {service.category}
          </Text>
        </View>
      </View>
      <View style={styles.serviceRight}>
        <Text style={[styles.servicePrice, { color: customerTextPrimary }]}>{service.price}</Text>
        <Pressable style={styles.editButton}>
          <IconSymbol name="slider.horizontal.3" size={20} color={customerTextSecondary} />
        </Pressable>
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Services & Pricing</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            // Add new service
          }}>
          <IconSymbol name="plus" size={24} color={customerPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.servicesContainer}>
          {services.map(renderServiceCard)}
        </View>
      </ScrollView>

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
  scrollView: {
    flex: 1,
  },
  servicesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  serviceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  serviceDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  serviceDetail: {
    fontSize: 14,
    fontFamily: 'system',
  },
  serviceRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  servicePrice: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'system',
  },
  editButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

