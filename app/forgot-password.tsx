import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

//const { height } = Dimensions.get('window');
const ANDROID_HEIGHT = 800;

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleReset = () => {
    console.log('Reset link sent to:', email);
    router.replace('/login'); // or wherever you want to go after reset
  };

  return (
    <View style={styles.container}>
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
        style={styles.rightShadow}
      />

      <TouchableOpacity
        style={{ position: 'absolute', top: 50, left: 20, zIndex: 10 }}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={28} color="#FFD700" />
      </TouchableOpacity>

      <Text style={styles.title}>Forgot Password?</Text>
      <Text style={styles.subtitle}>
        Enter your email address below and we&apos;ll send you a reset link.
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Text style={styles.resetText}>Send Reset Link</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  rightShadow: {
    position: 'absolute',
    right: 0,
    top: ANDROID_HEIGHT * 0.15,
    width: 380,
    height: ANDROID_HEIGHT * 0.7,
    borderTopLeftRadius: 1000,
    borderBottomLeftRadius: 1000,
    opacity: 3.5,
    zIndex: 1,
  },
  title: {
    fontSize: 32,
    color: '#FFD700',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    zIndex: 3,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 30,
    zIndex: 3,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#666',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 25,
    color: '#fff',
    backgroundColor: 'transparent',
    zIndex: 3,
  },
  resetBtn: {
    width: '100%',
    height: 50,
    backgroundColor: 'transparent',
    borderColor: '#FFD700',
    borderWidth: 1,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  resetText: {
    color: '#FFD700',
    fontWeight: '600',
  },
});
