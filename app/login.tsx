import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { signInWithEmail } from '../lib/auth/login';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const ANDROID_WIDTH = 360;
const ANDROID_HEIGHT = 800;

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();

  const validateEmail = (input: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(input);
  };


  const handleLogin = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    } else {
      setEmailError(null);
    }

    const { data, error } = await signInWithEmail(email, password); // 🟢 Supabase login
    if (error) {
      console.error('Login error:', error.message);
      alert('Login failed: ' + error.message);
      return;
    }

    if (data?.user) {
      router.replace('/home');
    }
  };

  return (
    <View style={globalStyles.outerWrapper}>
      {/* Background Gradients */}
      <LinearGradient
        colors={['rgba(232, 6, 6, 0.15)', 'rgba(169, 27, 27, 0.1)', 'rgba(255, 0, 0, 0.05)', 'rgba(255, 0, 0, 0.02)', 'transparent']}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
        style={[globalStyles.rightShadow, localStyles.rightShadowOverride]}
      />
      <LinearGradient colors={['black', 'transparent']} style={globalStyles.topFade} />
      <LinearGradient colors={['transparent', 'black']} style={globalStyles.bottomFade} />

      {/* Content */}
      <View style={[globalStyles.androidFrame, localStyles.androidFrameOverride]}>
        <Text style={globalStyles.title}>
          Kmark’s<Text style={globalStyles.highlight}>GYM</Text>
        </Text>
        <Text style={globalStyles.subtitle}>make a difference</Text>

        <Text style={globalStyles.welcome}>Welcome Back !</Text>

        {/* Email Input */}
        <TextInput
          placeholder="Email"
          placeholderTextColor="#ccc"
          style={[globalStyles.input, localStyles.transparentInputBackground]} // Added local override
          value={email}
          onChangeText={(text) => setEmail(text)}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {emailError && <Text style={globalStyles.errorText}>{emailError}</Text>}

        {/* Password Input */}
        <View style={[globalStyles.passwordContainer, localStyles.passwordContainerOverride]}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#ccc"
            secureTextEntry={!passwordVisible}
            style={[globalStyles.passwordInput, localStyles.passwordInputOverride]}
            value={password}
            onChangeText={(text) => setPassword(text)}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
            style={globalStyles.iconWrapper}
          >
            <Ionicons
              name={passwordVisible ? 'eye-off' : 'eye'}
              size={22}
              color="#ccc"
            />
          </TouchableOpacity>

        </View>

        {/* Forgot Password */}
        <TouchableOpacity
          onPress={() => router.push('/forgot-password')}
          style={globalStyles.forgotBtn}
        >
          <Text style={globalStyles.forgot}>FORGOT PASSWORD ?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity style={globalStyles.loginBtn} onPress={handleLogin}>
          <Text style={globalStyles.loginText}>LOG IN</Text>
        </TouchableOpacity>

        {/* Sign Up */}
        <View style={globalStyles.signupRow}>
          <Text style={globalStyles.signupText}>Didn’t have an account ? </Text>
          <TouchableOpacity onPress={() => router.push('/signup')}>
            <Text style={globalStyles.signupLink}>SignUp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

const localStyles = StyleSheet.create({
  androidFrameOverride: {
    paddingHorizontal: 30, // Specific padding
    justifyContent: 'center', // Specific alignment
  },
  rightShadowOverride: {
    top: ANDROID_HEIGHT * 0.15, // Specific top position
    width: 380, // Specific width
    height: ANDROID_HEIGHT * 0.7, // Specific height
    opacity: 3.5, // Specific opacity
  },
  // Overrides for password container to match original padding and input flex
  passwordContainerOverride: {
    paddingHorizontal: 10,
  },
  passwordInputOverride: {
    paddingHorizontal: 10,
  },
  transparentInputBackground: { // New local style for transparent input
    backgroundColor: 'transparent',
  }
});