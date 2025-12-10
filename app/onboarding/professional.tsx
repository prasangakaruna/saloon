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

export default function ProfessionalOnboardingScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '',
    location: '',
    hourlyRate: '',
    serviceRates: '',
    availability: '',
    certifications: '',
    languages: '',
    bio: '',
  });

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Complete onboarding and navigate to professional pages
      router.replace('/pages/professional');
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
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>Personal Information</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Let's start with your basic details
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
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>Professional Details</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Tell us about your professional background
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Specialization</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="star.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., Hair Styling, Color Specialist"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.specialization}
            onChangeText={(value) => updateFormData('specialization', value)}
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Years of Experience</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="calendar" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., 5 years"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.experience}
            onChangeText={(value) => updateFormData('experience', value)}
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Location</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="building.2.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="City, State"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.location}
            onChangeText={(value) => updateFormData('location', value)}
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Certifications</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="star.fill" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., Licensed Cosmetologist, Master Colorist"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.certifications}
            onChangeText={(value) => updateFormData('certifications', value)}
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Languages Spoken</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="message" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., English, Spanish, French"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.languages}
            onChangeText={(value) => updateFormData('languages', value)}
          />
        </View>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>Pricing & Rates</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Set your pricing and service rates
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Hourly Rate</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="dollarsign.circle" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., $75/hour"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.hourlyRate}
            onChangeText={(value) => updateFormData('hourlyRate', value)}
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Service Rates</Text>
        <View style={[styles.textAreaContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <TextInput
            style={[styles.textArea, { color: colors.welcomeText }]}
            placeholder="e.g., Haircut: $85, Color Treatment: $220, Balayage: $280"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.serviceRates}
            onChangeText={(value) => updateFormData('serviceRates', value)}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Availability</Text>
        <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <IconSymbol name="calendar" size={20} color={colors.welcomeCardDescription} />
          <TextInput
            style={[styles.input, { color: colors.welcomeText }]}
            placeholder="e.g., Mon-Fri 9AM-6PM, Weekends by appointment"
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.availability}
            onChangeText={(value) => updateFormData('availability', value)}
          />
        </View>
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: colors.welcomeText }]}>About You</Text>
      <Text style={[styles.stepDescription, { color: colors.welcomeCardDescription }]}>
        Share a brief bio about yourself
      </Text>

      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.welcomeText }]}>Bio</Text>
        <View style={[styles.textAreaContainer, { backgroundColor: colors.welcomeCardBackground }]}>
          <TextInput
            style={[styles.textArea, { color: colors.welcomeText }]}
            placeholder="Tell us about your skills, experience, and what makes you unique..."
            placeholderTextColor={colors.welcomeCardDescription}
            value={formData.bio}
            onChangeText={(value) => updateFormData('bio', value)}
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
          <Text style={[styles.headerTitle, { color: colors.welcomeText }]}>Professional Onboarding</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(step / 4) * 100}%`, backgroundColor: colors.welcomePrimaryButton },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.welcomeCardDescription }]}>
            Step {step} of 4
          </Text>
        </View>

        {/* Gradient Header */}
        <LinearGradient
          colors={[colors.welcomePrimaryButton, colors.welcomeImageOverlay]}
          style={styles.gradientHeader}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}>
          <View style={styles.headerIconContainer}>
            <IconSymbol name="person.badge.plus.fill" size={48} color={colors.welcomePrimaryButtonText} />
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
          {step === 4 && renderStep4()}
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
              {step === 4 ? 'Complete' : 'Next'}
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

