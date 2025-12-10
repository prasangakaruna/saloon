import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function LoginScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // Handle login logic here
    console.log('Login:', { email, password });
    // Navigate to home screen (tabs) after successful login
    if (email && password) {
      router.replace('/(tabs)');
    }
  };

  const handleForgotPassword = () => {
    // Handle forgot password
    console.log('Forgot password');
  };

  const handleSignUp = () => {
    // Navigate to sign up screen
    console.log('Navigate to sign up');
    // router.push('/auth/signup');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.welcomeBackground }]} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <LinearGradient
          colors={[colors.welcomePrimaryButton, colors.welcomeCardBackground, colors.welcomeBackground]}
          locations={[0, 0.5, 1]}
          style={styles.headerGradient}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}>
            <IconSymbol name="chevron.left" size={24} color={colors.welcomeText} />
          </Pressable>
          <View style={styles.headerContent}>
            <Text style={[styles.headerTitle, { color: colors.welcomeText }]}>Welcome Back</Text>
            <Text style={[styles.headerSubtitle, { color: colors.welcomeCardDescription }]}>
              Sign in to continue
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: colors.welcomeText }]}>Email</Text>
            <View style={[styles.inputWrapper, { backgroundColor: colors.welcomeCardBackground, borderColor: colors.welcomeCardPressed }]}>
              <IconSymbol name="envelope" size={20} color={colors.welcomeCardDescription} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { color: colors.welcomeText }]}
                placeholder="Enter your email"
                placeholderTextColor={colors.welcomeCardDescription}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: colors.welcomeText }]}>Password</Text>
            <View style={[styles.inputWrapper, { backgroundColor: colors.welcomeCardBackground, borderColor: colors.welcomeCardPressed }]}>
              <IconSymbol name="lock" size={20} color={colors.welcomeCardDescription} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { color: colors.welcomeText }]}
                placeholder="Enter your password"
                placeholderTextColor={colors.welcomeCardDescription}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="password"
              />
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}>
                <IconSymbol
                  name={showPassword ? 'eye.slash' : 'eye'}
                  size={20}
                  color={colors.welcomeCardDescription}
                />
              </Pressable>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleForgotPassword}
            style={styles.forgotPasswordButton}>
            <Text style={[styles.forgotPasswordText, { color: colors.welcomePrimaryButton }]}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginButton, { backgroundColor: colors.welcomePrimaryButton }]}
            onPress={handleLogin}
            activeOpacity={0.8}>
            <Text style={[styles.loginButtonText, { color: colors.welcomePrimaryButtonText }]}>
              Log In
            </Text>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={[styles.divider, { backgroundColor: colors.welcomeDivider }]} />
            <Text style={[styles.dividerText, { color: colors.welcomeCardDescription }]}>OR</Text>
            <View style={[styles.divider, { backgroundColor: colors.welcomeDivider }]} />
          </View>

          <View style={styles.signUpContainer}>
            <Text style={[styles.signUpText, { color: colors.welcomeText }]}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/auth/signup')}>
              <Text style={[styles.signUpLink, { color: colors.welcomePrimaryButton }]}>Sign Up</Text>
            </TouchableOpacity>
          </View>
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
  headerGradient: {
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerContent: {
    gap: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    fontFamily: 'system',
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'system',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'system',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    height: 56,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'system',
  },
  eyeIcon: {
    padding: 4,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
  loginButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'system',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    paddingHorizontal: 16,
    fontSize: 14,
    fontFamily: 'system',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 14,
    fontFamily: 'system',
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

