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
  View
} from 'react-native';
import { supabase } from '../lib/supabase';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed


const ANDROID_WIDTH = 360;
const ANDROID_HEIGHT = 800;

const SignUpScreen: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [phone, setPhone] = useState<string>('');


  const router = useRouter();
  const handleSignup = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    console.log("\ud83d\udce9 Attempting signup with:", email);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });

      console.log("\ud83d\udce6 Supabase response:", data);

      if (error || !data.user) {
        alert("Signup failed: " + (error?.message || "no user returned"));
        return;
      }

      const user = data.user;
      console.log("\u2705 USER ID:", user.id);

      // \u23f3 Wait briefly to ensure foreign key target is ready
      await new Promise((resolve) => setTimeout(resolve, 1500)); // 1.5 seconds

      const { error: profileError } = await supabase.from("profiles").insert([
        {
          id: user.id,
          name,
          phone_number: phone,
        },
      ]);

      if (profileError) {
        console.error("\u274c Profile insert failed:", profileError);
        alert("Profile insert failed: " + profileError.message);
        return;
      }

      alert("Signup successful! Please check your email.");
      router.push("/login");
    } catch (err) {
      console.error("\u274c Unexpected error:", err);
      alert("Something went wrong. Please try again.");
    }
  };


  return (
    <View style={globalStyles.outerWrapper}>
      <View style={[globalStyles.androidFrame, localStyles.androidFrameOverride]}>
        {/* Right Red Shadow */}
        <LinearGradient
          colors={[
            'rgba(232, 6, 6, 0.15)',
            'rgba(169, 27, 27, 0.1)',
            'rgba(255, 0, 0, 0.05)',
            'rgba(255, 0, 0, 0.02)',
            'transparent',
          ]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={[globalStyles.rightShadow, localStyles.rightShadowOverride]}
        />

        {/* Smudge Fades */}
        <LinearGradient colors={['black', 'transparent']} style={globalStyles.topFade} />
        <LinearGradient colors={['transparent', 'black']} style={globalStyles.bottomFade} />

        {/* Branding */}
        <Text style={[globalStyles.title, localStyles.titleOverride]}>
          Kmark’s
          <Text style={globalStyles.highlight}>GYM</Text>
        </Text>
        <Text style={[globalStyles.subtitle, localStyles.subtitleOverride]}>make a difference</Text>

        {/* Heading */}
        <Text style={globalStyles.headerTextStart}>Get Started !</Text>

        {/* Name Input */}
        <TextInput
          placeholder="Name"
          placeholderTextColor="#ccc"
          style={[globalStyles.input, localStyles.transparentInputBackground]} // Added local override
          value={name}
          onChangeText={(text: string) => setName(text)}
        />
        <TextInput
          placeholder="Phone number"
          placeholderTextColor="#ccc"
          style={[globalStyles.input, localStyles.transparentInputBackground]} // Added local override
          value={phone}
          keyboardType="phone-pad"
          onChangeText={(text: string) => setPhone(text)}
        />


        {/* Email Input */}
        <TextInput
          placeholder="Email address*"
          placeholderTextColor="#ccc"
          style={[globalStyles.input, localStyles.transparentInputBackground]} // Added local override
          value={email}
          keyboardType="email-address"
          onChangeText={(text: string) => setEmail(text)}
        />

        {/* Password with Eye Toggle */}
        <View style={globalStyles.passwordContainer}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#ccc"
            secureTextEntry={!passwordVisible}
            style={globalStyles.passwordInput}
            value={password}
            onChangeText={(text) => setPassword(text)}
          />
          <TouchableOpacity
            onPress={() => {
              Haptics.selectionAsync();
              setPasswordVisible(!passwordVisible);
            }}
          >
            <Ionicons
              name={passwordVisible ? 'eye-off' : 'eye'}
              size={22}
              color="#ccc"
            />
          </TouchableOpacity>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity style={globalStyles.loginBtn} onPress={handleSignup}>
          <Text style={globalStyles.loginText}>SIGN UP</Text>
        </TouchableOpacity>

        {/* Already have account */}
        <View style={globalStyles.signupRow}>
          <Text style={globalStyles.signupText}>Already have an account ? </Text>
          <TouchableOpacity onPress={() => router.push('/login')}>
            <Text style={globalStyles.signupLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignUpScreen;

const localStyles = StyleSheet.create({
  androidFrameOverride: {
    justifyContent: 'flex-start',
    paddingHorizontal: 25,
    paddingTop: 60,
  },
  rightShadowOverride: {
    top: ANDROID_HEIGHT * 0.15,
    width: 380,
    height: ANDROID_HEIGHT * 0.7,
    opacity: 3.5,
  },
  titleOverride: {
    fontSize: 42,
  },
  subtitleOverride: {
    paddingRight: 20,
    alignSelf: 'flex-end',
  },
  transparentInputBackground: { // New local style for transparent input
    backgroundColor: 'transparent',
  }
});