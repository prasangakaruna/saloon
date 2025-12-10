import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerTabs from './components/CustomerTabs';
import { useState } from 'react';

export default function ProfileInformationScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [name, setName] = useState('Jessica');
  const [email, setEmail] = useState('jessica@email.com');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [address, setAddress] = useState('123 Main Street, City, State 12345');
  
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
        <Text style={[styles.headerTitle, { color: customerTextPrimary }]}>Profile Information</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Picture Section */}
        <View style={styles.section}>
          <View style={styles.avatarSection}>
            <View style={[styles.avatarContainer, { backgroundColor: '#FFB6C1' }]}>
              <IconSymbol name="person.fill" size={48} color={customerTextPrimary} />
            </View>
            <TouchableOpacity style={[styles.changePhotoButton, { backgroundColor: customerPrimary }]}>
              <Text style={[styles.changePhotoText, { color: customerTextPrimary }]}>Change Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: customerTextSecondary }]}>PERSONAL INFORMATION</Text>
          
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: customerTextSecondary }]}>Full Name</Text>
            <TextInput
              style={[styles.input, { backgroundColor: customerCardBg, color: customerTextPrimary }]}
              value={name}
              onChangeText={setName}
              placeholderTextColor={customerTextSecondary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: customerTextSecondary }]}>Email</Text>
            <TextInput
              style={[styles.input, { backgroundColor: customerCardBg, color: customerTextPrimary }]}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholderTextColor={customerTextSecondary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: customerTextSecondary }]}>Phone Number</Text>
            <TextInput
              style={[styles.input, { backgroundColor: customerCardBg, color: customerTextPrimary }]}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={customerTextSecondary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: customerTextSecondary }]}>Address</Text>
            <TextInput
              style={[styles.input, { backgroundColor: customerCardBg, color: customerTextPrimary }]}
              value={address}
              onChangeText={setAddress}
              multiline
              placeholderTextColor={customerTextSecondary}
            />
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: customerPrimary }]}
          onPress={() => {
            // Handle save
            router.back();
          }}>
          <Text style={[styles.saveButtonText, { color: customerTextPrimary }]}>Save Changes</Text>
        </TouchableOpacity>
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
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: 'system',
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 8,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  changePhotoButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'system',
  },
  input: {
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    fontFamily: 'system',
  },
  saveButton: {
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
});

