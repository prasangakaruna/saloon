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
    id: 'account',
    title: 'Account',
    icon: 'person.fill',
    route: '/pages/customer/account-settings',
  },
  {
    id: 'appointments',
    title: 'Appointments',
    icon: 'calendar',
    route: '/pages/customer/appointments',
  },
  {
    id: 'payment',
    title: 'Payment',
    icon: 'star.fill',
    route: '/pages/customer/payment-rewards',
  },
  {
    id: 'support',
    title: 'Support',
    icon: 'message',
    route: '/pages/customer/support-help',
  },
];

export default function CustomerTabs() {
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
    if (pathname?.includes('account-settings')) return 'account';
    if (pathname?.includes('appointments')) return 'appointments';
    if (pathname?.includes('payment-rewards') || pathname?.includes('payment-methods')) return 'payment';
    if (pathname?.includes('support-help')) return 'support';
    if (pathname?.includes('customer') && !pathname?.includes('/')) return 'account';
    return 'account'; // default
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

