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
    route: '/pages/professional/dashboard',
  },
  {
    id: 'schedule',
    title: 'Schedule',
    icon: 'calendar',
    route: '/pages/professional/schedule',
  },
  {
    id: 'clients',
    title: 'Clients',
    icon: 'person.3.fill',
    route: '/pages/professional/clients',
  },
  {
    id: 'earnings',
    title: 'Earnings',
    icon: 'star.fill',
    route: '/pages/professional/earnings',
  },
];

export default function ProfessionalTabs() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const pathname = usePathname();
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  const getActiveTab = () => {
    if (pathname?.includes('dashboard')) return 'dashboard';
    if (pathname?.includes('schedule')) return 'schedule';
    if (pathname?.includes('clients')) return 'clients';
    if (pathname?.includes('earnings')) return 'earnings';
    if (pathname?.includes('professional') && !pathname?.includes('/')) return 'dashboard';
    return 'dashboard';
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

