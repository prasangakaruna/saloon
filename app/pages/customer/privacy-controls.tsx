import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';
import { useState } from 'react';

export default function PrivacyControlsScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [profileVisibility, setProfileVisibility] = useState(true);
  const [shareData, setShareData] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  
  const customerPrimary = colors.homePrimaryAccent;
  const customerCardBg = colors.homeCardBackground;
  const customerTextPrimary = colors.homeTextPrimary;
  const customerTextSecondary = colors.homeTextSecondary;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.homeBackground }]} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={customerTextPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Privacy Controls</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Privacy */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>PROFILE PRIVACY</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="person.fill" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Profile Visibility</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Make your profile visible to stylists
                </Text>
              </View>
            </View>
            <Switch
              value={profileVisibility}
              onValueChange={setProfileVisibility}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>

        {/* Data Sharing */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>DATA SHARING</Text>
          
          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="arrow.right" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Share Data with Partners</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Allow data sharing with business partners
                </Text>
              </View>
            </View>
            <Switch
              value={shareData}
              onValueChange={setShareData}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>

          <View style={[styles.menuItem, { backgroundColor: customerCardBg }]}>
            <View style={styles.menuItemLeft}>
              <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
                <IconSymbol name="slider.horizontal.3" size={20} color={customerTextPrimary} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={[styles.menuText, { color: customerTextPrimary }]}>Analytics & Usage</Text>
                <Text style={[styles.menuSubText, { color: customerTextSecondary }]}>
                  Help improve app with usage analytics
                </Text>
              </View>
            </View>
            <Switch
              value={analytics}
              onValueChange={setAnalytics}
              trackColor={{ false: customerCardBg, true: customerPrimary }}
              thumbColor={customerTextPrimary}
            />
          </View>
        </View>

        {/* Privacy Policy */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to privacy policy
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="doc.text" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>Privacy Policy</Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: customerCardBg }]}
            onPress={() => {
              // Navigate to terms of service
            }}>
            <View style={[styles.menuIcon, { backgroundColor: customerPrimary }]}>
              <IconSymbol name="doc.text" size={20} color={customerTextPrimary} />
            </View>
            <Text style={[styles.menuText, { color: customerTextPrimary }]}>Terms of Service</Text>
            <IconSymbol name="chevron.right" size={20} color={customerTextSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Tabs */}
      <CustomerTabs />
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
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: 'system',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    gap: 12,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextContainer: {
    flex: 1,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'system',
  },
  menuSubText: {
    fontSize: 12,
    fontFamily: 'system',
  },
});

