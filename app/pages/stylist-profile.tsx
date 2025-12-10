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
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
  baseCost: string;
  markup: string;
  category: string;
}

interface Appointment {
  id: string;
  time: string;
  clientName: string;
  service: string;
}

const services: Service[] = [
  {
    id: '1',
    name: "Women's Haircut",
    price: '$75',
    description: 'Shampoo, cut, and style.',
    baseCost: '$50.00',
    markup: 'Markup (50%) +$25.00',
    category: 'Cuts & Styling',
  },
  {
    id: '2',
    name: 'Blowout',
    price: '$55',
    description: 'Wash and professional styling.',
    baseCost: '$40.00',
    markup: 'Markup ($15 Fixed) +$15.00',
    category: 'Cuts & Styling',
  },
  {
    id: '3',
    name: 'Updo/Special Occasion',
    price: '$90',
    description: 'For weddings, proms, and events.',
    baseCost: '$60.00',
    markup: 'Markup (50%) +$30.00',
    category: 'Cuts & Styling',
  },
  {
    id: '4',
    name: 'Full Highlights',
    price: '$220',
    description: 'Highlights throughout the hair.',
    baseCost: '$150.00',
    markup: 'Markup ($70 Fixed) +$70.00',
    category: 'Color Services',
  },
  {
    id: '5',
    name: 'Balayage',
    price: '$250',
    description: 'Hand-painted highlights.',
    baseCost: '$175.00',
    markup: 'Markup (43% Approx) +$75.00',
    category: 'Color Services',
  },
];

const appointments: Appointment[] = [
  {
    id: '1',
    time: '10:00 AM',
    clientName: 'Jenna Ortega',
    service: 'Balayage & Cut',
  },
  {
    id: '2',
    time: '12:30 PM',
    clientName: 'Maria Rodriguez',
    service: 'Full Highlights',
  },
  {
    id: '3',
    time: '03:00 PM',
    clientName: 'Sophie Turner',
    service: "Women's Haircut",
  },
];

const tabs = ['Financials', 'Calendar', 'Services', 'Portfolio'];

export default function StylistProfileScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const params = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState('Services');
  const [selectedDate, setSelectedDate] = useState(7);

  const stylistName = (params.name as string) || 'Alexina Jordan';
  const stylistTitle = (params.title as string) || 'Senior Stylist at The Curl Corner';
  const stylistImage = (params.image as string) || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80';
  const rating = (params.rating as string) || '4.9';
  const completed = (params.completed as string) || '1.2K';
  const followers = (params.followers as string) || '850';

  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, Service[]>);

  const renderServices = () => (
    <View style={styles.tabContent}>
      {/* Enhancement Cards */}
      <View style={[styles.enhancementCard, { backgroundColor: colors.homeCardBackground }]}>
        <View style={styles.enhancementHeader}>
          <IconSymbol name="star.fill" size={20} color={colors.homePrimaryAccent} />
          <Text style={[styles.enhancementTitle, { color: colors.homeTextPrimary }]}>
            AI Dynamic Pricing
          </Text>
        </View>
        <Text style={[styles.enhancementDescription, { color: colors.homeTextSecondary }]}>
          Maximize your revenue by automatically adjusting prices based on demand, time of day, and
          your popularity.
        </Text>
        <TouchableOpacity
          style={[styles.enhancementButton, { backgroundColor: colors.homePrimaryAccent }]}>
          <Text style={[styles.enhancementButtonText, { color: colors.homePrimaryButtonText }]}>
            Enable for $9/month
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.enhancementCard, { backgroundColor: colors.homeCardBackground }]}>
        <View style={styles.enhancementHeader}>
          <IconSymbol name="bell" size={20} color={colors.homePrimaryAccent} />
          <Text style={[styles.enhancementTitle, { color: colors.homeTextPrimary }]}>
            Advanced Marketing Suite
          </Text>
        </View>
        <Text style={[styles.enhancementDescription, { color: colors.homeTextSecondary }]}>
          Promote your services and engage clients with a social media scheduler and email campaign
          tools.
        </Text>
        <TouchableOpacity
          style={[styles.enhancementButton, { backgroundColor: colors.homePrimaryAccent }]}>
          <Text style={[styles.enhancementButtonText, { color: colors.homePrimaryButtonText }]}>
            Upgrade for $19/month
          </Text>
        </TouchableOpacity>
      </View>

      {/* Service Categories */}
      {Object.entries(groupedServices).map(([category, categoryServices]) => (
        <View key={category} style={styles.serviceCategory}>
          <View style={styles.serviceCategoryHeader}>
            <Text style={[styles.serviceCategoryTitle, { color: colors.homeTextPrimary }]}>
              {category}
            </Text>
            <TouchableOpacity>
              <Text style={[styles.editLink, { color: colors.homePrimaryAccent }]}>Edit</Text>
            </TouchableOpacity>
          </View>
          {categoryServices.map((service) => (
            <View
              key={service.id}
              style={[styles.serviceCard, { backgroundColor: colors.homeCardBackground }]}>
              <View style={styles.serviceHeader}>
                <Text style={[styles.serviceName, { color: colors.homeTextPrimary }]}>
                  {service.name}
                </Text>
                <Text style={[styles.servicePrice, { color: colors.homeTextPrimary }]}>
                  {service.price}
                </Text>
              </View>
              <Text style={[styles.serviceDescription, { color: colors.homeTextSecondary }]}>
                {service.description}
              </Text>
              <View style={styles.serviceBreakdown}>
                <Text style={[styles.breakdownText, { color: colors.homeTextSecondary }]}>
                  Base Cost {service.baseCost}
                </Text>
                <Text style={[styles.breakdownText, { color: colors.homeTextSecondary }]}>
                  {service.markup}
                </Text>
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  );

  const renderCalendar = () => (
    <View style={styles.tabContent}>
      <View style={[styles.calendarCard, { backgroundColor: colors.homeCardBackground }]}>
        <View style={styles.calendarHeader}>
          <Text style={[styles.calendarMonth, { color: colors.homeTextPrimary }]}>
            November 2023
          </Text>
          <View style={styles.calendarNav}>
            <Pressable>
              <IconSymbol name="chevron.left" size={20} color={colors.homeTextPrimary} />
            </Pressable>
            <Pressable>
              <IconSymbol name="chevron.right" size={20} color={colors.homeTextPrimary} />
            </Pressable>
          </View>
        </View>
        <View style={styles.calendarGrid}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <Text key={index} style={[styles.calendarDayLabel, { color: colors.homeTextSecondary }]}>
              {day}
            </Text>
          ))}
          {Array.from({ length: 30 }, (_, i) => i + 1).map((date) => (
            <Pressable
              key={date}
              onPress={() => setSelectedDate(date)}
              style={[
                styles.calendarDate,
                selectedDate === date && {
                  backgroundColor: colors.homePrimaryAccent,
                },
              ]}>
              <Text
                style={[
                  styles.calendarDateText,
                  {
                    color:
                      selectedDate === date
                        ? colors.homePrimaryButtonText
                        : colors.homeTextPrimary,
                  },
                ]}>
                {date}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.homeTextPrimary }]}>
        Upcoming Appointments
      </Text>
      {appointments.map((appointment) => (
        <View
          key={appointment.id}
          style={[styles.appointmentCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={[styles.appointmentTime, { backgroundColor: colors.homePrimaryAccent }]}>
            <Text style={[styles.appointmentTimeText, { color: colors.homePrimaryButtonText }]}>
              {appointment.time}
            </Text>
          </View>
          <View style={styles.appointmentInfo}>
            <Text style={[styles.appointmentClient, { color: colors.homeTextPrimary }]}>
              {appointment.clientName}
            </Text>
            <Text style={[styles.appointmentService, { color: colors.homeTextSecondary }]}>
              {appointment.service}
            </Text>
          </View>
          <Pressable>
            <IconSymbol name="chevron.right" size={20} color={colors.homeTextSecondary} />
          </Pressable>
        </View>
      ))}
    </View>
  );

  const renderFinancials = () => (
    <View style={styles.tabContent}>
      {/* Subscriptions Section */}
      <View style={styles.financialSection}>
        <View style={styles.financialSectionHeader}>
          <Text style={[styles.financialSectionTitle, { color: colors.homeTextPrimary }]}>
            Subscriptions
          </Text>
          <TouchableOpacity style={styles.financialSectionLink}>
            <Text style={[styles.financialSectionLinkText, { color: colors.homePrimaryAccent }]}>
              Manage Tiers
            </Text>
            <IconSymbol name="chevron.right" size={16} color={colors.homePrimaryAccent} />
          </TouchableOpacity>
        </View>
        <View style={[styles.financialItemCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={styles.financialItemLeft}>
            <IconSymbol name="person.fill" size={20} color={colors.homePrimaryAccent} />
            <View style={styles.financialItemInfo}>
              <Text style={[styles.financialItemTitle, { color: colors.homeTextPrimary }]}>
                Monthly Memberships
              </Text>
              <Text style={[styles.financialItemDescription, { color: colors.homeTextSecondary }]}>
                Offer subscription haircuts to clients.
              </Text>
            </View>
          </View>
          <Text style={[styles.financialItemValue, { color: colors.homeTextPrimary }]}>
            12 Subscribers
          </Text>
        </View>
      </View>

      {/* Invoicing & Receipts Section */}
      <View style={styles.financialSection}>
        <View style={styles.financialSectionHeader}>
          <Text style={[styles.financialSectionTitle, { color: colors.homeTextPrimary }]}>
            Invoicing & Receipts
          </Text>
          <TouchableOpacity style={styles.financialSectionLink}>
            <Text style={[styles.financialSectionLinkText, { color: colors.homePrimaryAccent }]}>
              View All
            </Text>
            <IconSymbol name="chevron.right" size={16} color={colors.homePrimaryAccent} />
          </TouchableOpacity>
        </View>
        <View style={[styles.financialItemCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={styles.financialItemLeft}>
            <IconSymbol name="envelope" size={20} color={colors.homePrimaryAccent} />
            <View style={styles.financialItemInfo}>
              <Text style={[styles.financialItemTitle, { color: colors.homeTextPrimary }]}>
                Automated Invoicing
              </Text>
              <Text style={[styles.financialItemDescription, { color: colors.homeTextSecondary }]}>
                Itemized receipts sent automatically.
              </Text>
            </View>
          </View>
          <View style={[styles.enabledBadge, { backgroundColor: '#4CAF50' }]}>
            <Text style={styles.enabledBadgeText}>Enabled</Text>
          </View>
        </View>
      </View>

      {/* Tax Documents Section */}
      <View style={styles.financialSection}>
        <View style={styles.financialSectionHeader}>
          <Text style={[styles.financialSectionTitle, { color: colors.homeTextPrimary }]}>
            Tax Documents
          </Text>
          <TouchableOpacity style={styles.financialSectionLink}>
            <Text style={[styles.financialSectionLinkText, { color: colors.homePrimaryAccent }]}>
              Manage
            </Text>
            <IconSymbol name="chevron.right" size={16} color={colors.homePrimaryAccent} />
          </TouchableOpacity>
        </View>
        <View style={[styles.financialItemCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={styles.financialItemLeft}>
            <IconSymbol name="doc.text" size={20} color={colors.homePrimaryAccent} />
            <View style={styles.financialItemInfo}>
              <Text style={[styles.financialItemTitle, { color: colors.homeTextPrimary }]}>
                1099 Generation
              </Text>
              <Text style={[styles.financialItemDescription, { color: colors.homeTextSecondary }]}>
                Automatic forms for US stylists.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Tipping Section */}
      <View style={styles.financialSection}>
        <View style={styles.financialSectionHeader}>
          <Text style={[styles.financialSectionTitle, { color: colors.homeTextPrimary }]}>
            Tipping
          </Text>
          <TouchableOpacity style={styles.financialSectionLink}>
            <Text style={[styles.financialSectionLinkText, { color: colors.homePrimaryAccent }]}>
              Customize
            </Text>
            <IconSymbol name="chevron.right" size={16} color={colors.homePrimaryAccent} />
          </TouchableOpacity>
        </View>
        <View style={[styles.financialItemCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={styles.financialItemLeft}>
            <IconSymbol name="dollarsign.circle" size={20} color={colors.homePrimaryAccent} />
            <View style={styles.financialItemInfo}>
              <Text style={[styles.financialItemTitle, { color: colors.homeTextPrimary }]}>
                Suggested Tip Amounts
              </Text>
              <View style={styles.tipButtonsContainer}>
                <TouchableOpacity
                  style={[styles.tipButton, { backgroundColor: colors.homeCardBackground }]}>
                  <Text style={[styles.tipButtonText, { color: colors.homeTextPrimary }]}>15%</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.tipButton, { backgroundColor: colors.homeCardBackground }]}>
                  <Text style={[styles.tipButtonText, { color: colors.homeTextPrimary }]}>18%</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.tipButton, { backgroundColor: colors.homeCardBackground }]}>
                  <Text style={[styles.tipButtonText, { color: colors.homeTextPrimary }]}>20%</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.tipButton, { backgroundColor: colors.homeCardBackground }]}>
                  <Text style={[styles.tipButtonText, { color: colors.homeTextPrimary }]}>
                    Custom
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Gift Cards Section */}
      <View style={styles.financialSection}>
        <View style={styles.financialSectionHeader}>
          <Text style={[styles.financialSectionTitle, { color: colors.homeTextPrimary }]}>
            Gift Cards
          </Text>
          <TouchableOpacity style={styles.financialSectionLink}>
            <Text style={[styles.financialSectionLinkText, { color: colors.homePrimaryAccent }]}>
              Redeem
            </Text>
            <IconSymbol name="chevron.right" size={16} color={colors.homePrimaryAccent} />
          </TouchableOpacity>
        </View>
        <View style={[styles.financialItemCard, { backgroundColor: colors.homeCardBackground }]}>
          <View style={styles.financialItemLeft}>
            <IconSymbol name="gift" size={20} color={colors.homePrimaryAccent} />
            <View style={styles.financialItemInfo}>
              <Text style={[styles.financialItemTitle, { color: colors.homeTextPrimary }]}>
                Digital Gift Cards
              </Text>
              <Text style={[styles.financialItemDescription, { color: colors.homeTextSecondary }]}>
                Accept and manage gift cards.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const renderPortfolio = () => {
    const portfolioImages = [
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
      'https://images.unsplash.com/photo-1560066984-138dadb4e035?w=400&q=80',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
      'https://images.unsplash.com/photo-1560066984-138dadb4e035?w=400&q=80',
    ];

    return (
      <View style={styles.tabContent}>
        <Text style={[styles.sectionTitle, { color: colors.homeTextPrimary }]}>Portfolio</Text>
        <View style={styles.portfolioGrid}>
          {portfolioImages.map((imageUri, index) => (
            <View key={index} style={styles.portfolioItem}>
              <Image
                source={{
                  uri: imageUri,
                }}
                style={styles.portfolioImage}
                contentFit="cover"
              />
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Financials':
        return renderFinancials();
      case 'Calendar':
        return renderCalendar();
      case 'Services':
        return renderServices();
      case 'Portfolio':
        return renderPortfolio();
      default:
        return renderServices();
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={colors.homeTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.homeTextPrimary }]}>
          {activeTab === 'Services' ? 'My Services' : activeTab === 'Calendar' ? 'My Profile' : activeTab === 'Financials' ? 'Financial Tools' : 'My Profile'}
        </Text>
        <Pressable style={styles.notificationButton}>
          <IconSymbol name="bell" size={24} color={colors.homeTextPrimary} />
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image source={{ uri: stylistImage }} style={styles.profileImage} contentFit="cover" />
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.homeTextPrimary }]}>
              {stylistName}
            </Text>
            <Text style={[styles.profileTitle, { color: colors.homeTextSecondary }]}>
              {stylistTitle}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.editProfileButton, { backgroundColor: colors.homePrimaryAccent }]}>
            <Text style={[styles.editProfileButtonText, { color: colors.homePrimaryButtonText }]}>
              Edit Profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* Statistics */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.homeCardBackground }]}>
            <Text style={[styles.statValue, { color: colors.homeTextPrimary }]}>{rating}</Text>
            <Text style={[styles.statLabel, { color: colors.homeTextSecondary }]}>Ratings</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.homeCardBackground }]}>
            <Text style={[styles.statValue, { color: colors.homeTextPrimary }]}>{completed}</Text>
            <Text style={[styles.statLabel, { color: colors.homeTextSecondary }]}>Completed</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.homeCardBackground }]}>
            <Text style={[styles.statValue, { color: colors.homeTextPrimary }]}>{followers}</Text>
            <Text style={[styles.statLabel, { color: colors.homeTextSecondary }]}>Followers</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={styles.tab}>
              <Text
                style={[
                  styles.tabText,
                  {
                    color:
                      activeTab === tab ? colors.homePrimaryAccent : colors.homeTextPrimary,
                  },
                ]}>
                {tab}
              </Text>
              {activeTab === tab && (
                <View
                  style={[styles.tabIndicator, { backgroundColor: colors.homePrimaryAccent }]}
                />
              )}
            </Pressable>
          ))}
        </View>

        {/* Tab Content */}
        {renderTabContent()}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.homePrimaryAccent }]}
        onPress={() => {
          // Handle add action
        }}>
        <IconSymbol name="plus" size={28} color={colors.homePrimaryButtonText} />
      </TouchableOpacity>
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
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  profileTitle: {
    fontSize: 14,
    fontFamily: 'system',
  },
  editProfileButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editProfileButtonText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'system',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    fontSize: 14,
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
  tabContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  enhancementCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  enhancementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  enhancementTitle: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
  enhancementDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
    fontFamily: 'system',
  },
  enhancementButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  enhancementButtonText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  serviceCategory: {
    marginBottom: 24,
  },
  serviceCategoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceCategoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  editLink: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  serviceCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
  servicePrice: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  serviceDescription: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: 'system',
  },
  serviceBreakdown: {
    gap: 4,
  },
  breakdownText: {
    fontSize: 12,
    fontFamily: 'system',
  },
  calendarCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calendarMonth: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  calendarNav: {
    flexDirection: 'row',
    gap: 16,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  calendarDayLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'system',
  },
  calendarDate: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  calendarDateText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    fontFamily: 'system',
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  appointmentTime: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appointmentTimeText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'system',
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentClient: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  appointmentService: {
    fontSize: 14,
    fontFamily: 'system',
  },
  financialSection: {
    marginBottom: 24,
  },
  financialSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  financialSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  financialSectionLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  financialSectionLinkText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  financialItemCard: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  financialItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  financialItemInfo: {
    flex: 1,
  },
  financialItemTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    fontFamily: 'system',
  },
  financialItemDescription: {
    fontSize: 14,
    fontFamily: 'system',
  },
  financialItemValue: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  enabledBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  enabledBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'system',
  },
  tipButtonsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  tipButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  tipButtonText: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'system',
  },
  portfolioGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  portfolioItem: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  portfolioImage: {
    width: '100%',
    height: '100%',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});

