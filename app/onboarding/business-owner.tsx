import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

export default function BusinessOwnerOnboardingScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    address: '',
    description: '',
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete onboarding and navigate to business owner pages
      router.replace('/pages/business-owner');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>Owner Information</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Let's start with your personal details
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Full Name</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="person.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="Enter your full name"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.name}
            onChangeText={(value) => updateFormData('name', value)}
            autoCapitalize="words"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Email</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="envelope" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="Enter your email"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.email}
            onChangeText={(value) => updateFormData('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Phone Number</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="message" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="Enter your phone number"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.phone}
            onChangeText={(value) => updateFormData('phone', value)}
            keyboardType="phone-pad"
          />
        </View>
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>Business Information</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Tell us about your business
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Business Name</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="building.2.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="Enter your business name"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.businessName}
            onChangeText={(value) => updateFormData('businessName', value)}
            autoCapitalize="words"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Business Type</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="star.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., Salon, Barber Shop, Spa"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.businessType}
            onChangeText={(value) => updateFormData('businessType', value)}
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Business Address</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="building.2.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="Street address, City, State"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.address}
            onChangeText={(value) => updateFormData('address', value)}
          />
        </View>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>About Your Business</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Share details about your business
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Business Description</Text>
        <View style={[styles.textAreaContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <TextInput
            style={[styles.textArea, { color: colors.welcomeText }]}
            placeholder="Tell us about your business, services offered, and what makes you unique..."
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.description}
            onChangeText={(value) => updateFormData('description', value)}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.welcomeBackground }]} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={handleBack} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color={colors.welcomeText} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.welcomeText }]}>Business Owner Onboarding</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(step / 3) * 100}%`, backgroundColor: colors.welcomePrimaryButton },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.welcomeCardDescription }]}>
            Step {step} of 3
          </Text>
        </View>

        {/* Gradient Header */}
        <LinearGradient
          colors={[colors.welcomePrimaryButton, colors.welcomeImageOverlay]}
          style={styles.gradientHeader}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}>
          <View style={styles.headerIconContainer}>
            <IconSymbol name="building.2.fill" size={48} color={colors.welcomePrimaryButtonText} />
          </View>
        </LinearGradient>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </ScrollView>

        {/* Navigation Buttons */}
        <View style={styles.buttonContainer}>
          {step > 1 && (
            <TouchableOpacity
              style={[styles.backButtonStyle, { backgroundColor: colors.welcomeCardBackground }]}
              onPress={handleBack}>
              <Text style={[styles.backButtonText, { color: colors.welcomeText }]}>Back</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[
              styles.nextButton,
              { backgroundColor: colors.welcomePrimaryButton, flex: 1 },
            ]}
            onPress={handleNext}>
            <Text style={[styles.nextButtonText, { color: colors.welcomePrimaryButtonText }]}>
              {step === 3 ? 'Complete' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  headerRight: {
    width: 40,
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    textAlign: 'right',
    fontFamily: 'system',
  },
  gradientHeader: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  stepContainer: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  stepTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  stepDescription: {
    fontSize: 16,
    marginBottom: 32,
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  textAreaContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    minHeight: 120,
  },
  textArea: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 16,
    gap: 12,
  },
  backButtonStyle: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'system',
  },
  nextButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'system',
  },
});

