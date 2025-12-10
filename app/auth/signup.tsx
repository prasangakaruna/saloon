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

export default function SignUpScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSignUp = () => {
    // Handle sign up logic here
    console.log('Sign Up:', { name, email, phone, password });
    // Navigate to home screen after successful sign up
    if (name && email && phone && password && confirmPassword && acceptTerms) {
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.welcomeBackground }]} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <IconSymbol name="chevron.left" size={24} color={colors.welcomeText} />
            </Pressable>
            <Text style={[styles.headerTitle, { color: colors.welcomeText }]}>Create Account</Text>
            <View style={styles.headerRight} />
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
            <Text style={[styles.welcomeText, { color: colors.welcomePrimaryButtonText }]}>
              Join Us Today
            </Text>
            <Text style={[styles.subtitleText, { color: colors.welcomePrimaryButtonText }]}>
              Create your account to get started
            </Text>
          </LinearGradient>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Name Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.welcomeText }]}>Full Name</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
                <IconSymbol name="person.fill" size={20} color={colors.welcomeCardDescription} />
                <TextInput
                  style={[styles.input, { color: colors.welcomeText }]}
                  placeholder="Enter your full name"
                  placeholderTextColor={colors.welcomeCardDescription}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
              </View>
            </View>

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.welcomeText }]}>Email</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
                <IconSymbol name="envelope" size={20} color={colors.welcomeCardDescription} />
                <TextInput
                  style={[styles.input, { color: colors.welcomeText }]}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.welcomeCardDescription}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Phone Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.welcomeText }]}>Phone Number</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
                <IconSymbol name="message" size={20} color={colors.welcomeCardDescription} />
                <TextInput
                  style={[styles.input, { color: colors.welcomeText }]}
                  placeholder="Enter your phone number"
                  placeholderTextColor={colors.welcomeCardDescription}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.welcomeText }]}>Password</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
                <IconSymbol name="lock" size={20} color={colors.welcomeCardDescription} />
                <TextInput
                  style={[styles.input, { color: colors.welcomeText }]}
                  placeholder="Create a password"
                  placeholderTextColor={colors.welcomeCardDescription}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
                  <IconSymbol
                    name={showPassword ? 'eye.slash.fill' : 'eye.fill'}
                    size={20}
                    color={colors.welcomeCardDescription}
                  />
                </Pressable>
              </View>
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.welcomeText }]}>Confirm Password</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.welcomeCardBackground }]}>
                <IconSymbol name="lock" size={20} color={colors.welcomeCardDescription} />
                <TextInput
                  style={[styles.input, { color: colors.welcomeText }]}
                  placeholder="Confirm your password"
                  placeholderTextColor={colors.welcomeCardDescription}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                />
                <Pressable
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}>
                  <IconSymbol
                    name={showConfirmPassword ? 'eye.slash.fill' : 'eye.fill'}
                    size={20}
                    color={colors.welcomeCardDescription}
                  />
                </Pressable>
              </View>
            </View>

            {/* Terms and Conditions */}
            <View style={styles.termsContainer}>
              <Pressable
                style={styles.checkboxContainer}
                onPress={() => setAcceptTerms(!acceptTerms)}>
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: acceptTerms
                        ? colors.welcomePrimaryButton
                        : colors.welcomeCardBackground,
                      borderColor: colors.welcomeCardDescription,
                    },
                  ]}>
                  {acceptTerms && (
                    <Text style={{ color: colors.welcomePrimaryButtonText, fontSize: 14, fontWeight: 'bold' }}>✓</Text>
                  )}
                </View>
                <Text style={[styles.termsText, { color: colors.welcomeText }]}>
                  I agree to the{' '}
                  <Text style={[styles.termsLink, { color: colors.welcomePrimaryButton }]}>
                    Terms of Service
                  </Text>{' '}
                  and{' '}
                  <Text style={[styles.termsLink, { color: colors.welcomePrimaryButton }]}>
                    Privacy Policy
                  </Text>
                </Text>
              </Pressable>
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              style={[styles.signUpButton, { backgroundColor: colors.welcomePrimaryButton }]}
              onPress={handleSignUp}
              activeOpacity={0.8}>
              <Text style={[styles.signUpButtonText, { color: colors.welcomePrimaryButtonText }]}>
                Sign Up
              </Text>
            </TouchableOpacity>

            {/* Sign In Link */}
            <View style={styles.signInContainer}>
              <Text style={[styles.signInText, { color: colors.welcomeText }]}>
                Already have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => router.push('/auth/login')}>
                <Text style={[styles.signInLink, { color: colors.welcomePrimaryButton }]}>
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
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
  gradientHeader: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    fontFamily: 'system',
  },
  subtitleText: {
    fontSize: 16,
    fontFamily: 'system',
    opacity: 0.9,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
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
  eyeButton: {
    padding: 4,
  },
  termsContainer: {
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'system',
  },
  termsLink: {
    fontWeight: '600',
    fontFamily: 'system',
  },
  signUpButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  signUpButtonText: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'system',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    fontSize: 14,
    fontFamily: 'system',
  },
  signInLink: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

