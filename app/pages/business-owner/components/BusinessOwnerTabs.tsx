import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router, usePathname } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TabItem {
  id: string;
  title: string;
  icon: string;
  route: string;
}

const tabs: TabItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: 'house.fill',
    route: '/pages/business-owner/dashboard',
  },
  {
    id: 'staff',
    title: 'Staff',
    icon: 'person.3.fill',
    route: '/pages/business-owner/staff',
  },
  {
    id: 'schedule',
    title: 'Schedule',
    icon: 'calendar',
    route: '/pages/business-owner/schedule',
  },
  {
    id: 'revenue',
    title: 'Revenue',
    icon: 'star.fill',
    route: '/pages/business-owner/revenue',
  },
];

export default function BusinessOwnerTabs() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const pathname = usePathname();
  
  // Use previous theme colors (teal/green theme)
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  // Determine active tab based on current route
  const getActiveTab = () => {
    if (pathname?.includes('dashboard')) return 'dashboard';
    if (pathname?.includes('staff')) return 'staff';
    if (pathname?.includes('schedule')) return 'schedule';
    if (pathname?.includes('revenue')) return 'revenue';
    if (pathname?.includes('business-owner') && !pathname?.includes('/')) return 'dashboard';
    return 'dashboard'; // default
  };

  const activeTab = getActiveTab();

  const handleTabPress = (tab: TabItem) => {
    router.push(tab.route as any);
  };

  return (
    <View style={[styles.tabBar, { backgroundColor: customerCardBg }]}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabItem}
            onPress={() => handleTabPress(tab)}>
            <IconSymbol
              name={tab.icon as any}
              size={24}
              color={isActive ? customerPrimary : customerTextSecondary}
            />
            <Text
              style={[
                styles.tabLabel,
                {
                  color: isActive ? customerPrimary : customerTextSecondary,
                },
              ]}>
              {tab.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

