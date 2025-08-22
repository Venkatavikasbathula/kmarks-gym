import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const { height } = Dimensions.get('window');

export default function LogoutScreen() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHovered, setMenuHovered] = useState(false);

  const menuItems = [
    { label: 'Home', screen: '/home' },
    { label: 'Client Management', screen: '/client' },
    { label: 'Trainer Management', screen: '/trainer' },
    { label: 'Logout', screen: '/logout' },
  ];

  useEffect(() => {
    const logout = async () => {
      await AsyncStorage.clear();
    };
    logout();
  }, []);

  return (
    <SafeAreaView style={globalStyles.container}>
      <View style={globalStyles.androidWrapper}>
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

        {/* Header */}
        <View style={globalStyles.header}>
          <Pressable
            onPress={() => setMenuOpen(!menuOpen)}
            onHoverIn={() => setMenuHovered(true)}
            onHoverOut={() => setMenuHovered(false)}
          >
            <Ionicons
              name="menu"
              size={26}
              color={menuHovered ? '#cd7f32' : '#fff'}
            />
          </Pressable>
          <Text style={globalStyles.headerText}>Logout</Text>
          <Ionicons name="settings-outline" size={26} color="#fff" />
        </View>

        {/* Side Menu */}
        {menuOpen && (
          <View style={globalStyles.sideMenu}>
            {menuItems.map((item, index) => (
              <Pressable
                key={index}
                onPress={() => {
                  setMenuOpen(false);
                  router.push(item.screen as any);
                }}
              >
                <View style={globalStyles.menuItem}>
                  <Text style={globalStyles.menuItemText}>{item.label}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* Main Content */}
        <View style={globalStyles.content}>
          <Ionicons
            name="log-out-outline"
            size={64}
            color="#b87333"
            style={{ marginBottom: 20 }}
          />
          <Text style={globalStyles.logoutTitle}>You&apos;ve been logged out!</Text>
          <Text style={globalStyles.logoutSubtitle}>
            Thank you for using the app.
          </Text>

          <Pressable
            style={({ pressed }) => [
              globalStyles.logoutButton,
              pressed && globalStyles.logoutButtonPressed,
            ]}
            onPress={() => router.replace('/home')}
          >
            <Text style={globalStyles.logoutButtonText}>Go to Home</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  rightShadowOverride: {
    top: height * 0.15,
    width: 220,
    height: height * 0.7,
    opacity: 3.55,
  },
});