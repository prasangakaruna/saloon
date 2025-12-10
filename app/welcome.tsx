import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface UserRoleCardProps {
  title: string;
  description: string;
  onPress: () => void;
  colorScheme: 'light' | 'dark';
}

function UserRoleCard({ title, description, onPress, colorScheme }: UserRoleCardProps) {
  const colors = Colors[colorScheme];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.roleCard,
        {
          backgroundColor: pressed ? colors.welcomeCardPressed : colors.welcomeCardBackground,
        },
      ]}>
      <View style={styles.roleCardContent}>
        <View style={styles.roleCardText}>
          <Text style={[styles.roleCardTitle, { color: colors.welcomeText }]}>{title}</Text>
          <Text style={[styles.roleCardDescription, { color: colors.welcomeCardDescription }]}>
            {description}
          </Text>
        </View>
        <View style={[styles.roleCardIcon, { backgroundColor: colors.welcomePrimaryButton }]}>
          <IconSymbol name="chevron.right" size={20} color={colors.welcomePrimaryButtonText} />
        </View>
      </View>
    </Pressable>
  );
}

export default function WelcomeScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];

  const handleRoleSelect = (role: string) => {
    // Handle role selection - navigate to appropriate screen
    console.log(`Selected role: ${role}`);
    // router.push(`/onboarding/${role}`);
  };

  const handleLogin = () => {
    router.push('/auth/login');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.welcomeBackground }]} edges={['top']}>
      {/* Top Section - Salon Image with Gradient Overlay */}
      <View style={styles.imageSection}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=100&fm=jpg',
          }}
          style={styles.backgroundImage}
          contentFit="cover"
          priority="high"
        />
        <LinearGradient
          colors={['transparent', colors.welcomeBackground]}
          locations={[0, 0.7]}
          style={styles.gradientOverlay}>
          <View style={styles.sloganContainer}>
            <Text style={styles.sloganLine1}>Your Beauty Network,</Text>
            <Text style={styles.sloganLine2}>Simplified</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Middle Section - Role Selection */}
      <View style={styles.contentSection}>
        <Text style={[styles.questionText, { color: colors.welcomeText }]}>
          How will you be using the app?
        </Text>

        <View style={styles.roleCardsContainer}>
          <UserRoleCard
            title="I'm a Customer"
            description="Find and book top-rated stylists near you."
            onPress={() => router.push('/auth/login')}
            colorScheme={colorScheme}
          />
          <UserRoleCard
            title="I'm a Professional"
            description="Manage your schedule, clients, and earnings."
            onPress={() => {
              router.push('/onboarding/professional');
            }}
            colorScheme={colorScheme}
          />
          <UserRoleCard
            title="I'm a Business Owner"
            description="Grow your salon and empower your team."
            onPress={() => {
              router.push('/onboarding/business-owner');
            }}
            colorScheme={colorScheme}
          />
        </View>
      </View>

      {/* Bottom Section - Login */}
      <View style={styles.loginSection}>
        <View style={styles.dividerContainer}>
          <View style={[styles.divider, { backgroundColor: colors.welcomeDivider }]} />
          <Text style={[styles.loginPrompt, { color: colors.welcomeText }]}>
            Already have an account?
          </Text>
          <View style={[styles.divider, { backgroundColor: colors.welcomeDivider }]} />
        </View>

        <TouchableOpacity
          style={[styles.loginButton, { backgroundColor: colors.welcomePrimaryButton }]}
          onPress={handleLogin}
          activeOpacity={0.8}>
          <Text style={[styles.loginButtonText, { color: colors.welcomePrimaryButtonText }]}>
            Log In
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageSection: {
    height: '35%',
    width: '100%',
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 60,
    paddingLeft: 24,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sloganContainer: {
    gap: 4,
  },
  sloganLine1: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'system',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 0.5,
  },
  sloganLine2: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'system',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 0.5,
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 24,
    fontFamily: 'system',
  },
  roleCardsContainer: {
    gap: 16,
  },
  roleCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 4,
  },
  roleCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleCardText: {
    flex: 1,
    marginRight: 12,
  },
  roleCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'system',
  },
  roleCardDescription: {
    fontSize: 14,
    fontFamily: 'system',
  },
  roleCardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginSection: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 24,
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
  loginPrompt: {
    paddingHorizontal: 16,
    fontSize: 14,
    fontFamily: 'system',
  },
  loginButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'system',
  },
});

