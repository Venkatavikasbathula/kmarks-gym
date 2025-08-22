import {
  AntDesign,
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePathname, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet, // Keep StyleSheet for local styles
  Text,
  View,
} from 'react-native';
import { useProtectedRoute } from '../lib/auth/useProtectedRoute';
import globalStyles from '../app//styles/globalstyles.ts'; // Adjust path if needed

const { height } = Dimensions.get('window');

export default function ClientManagementScreen() {
  useProtectedRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHovered, setMenuHovered] = useState(false);
  const router = useRouter();
  const currentPath = usePathname();

  const menuItems = [
    { label: 'Home', screen: '/home' },
    { label: 'Client Management', screen: '/client' },
    { label: 'Trainer Management', screen: '/trainer' },
    { label: 'Logout', screen: '/logout' },
  ];

  const tabs = [
    { label: 'Home', screen: '/home' },
    { label: 'Client', screen: '/client' },
    { label: 'Trainer', screen: '/trainer' },
  ];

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
          style={globalStyles.rightShadow} // Uses the new common rightShadow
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
          <Text style={globalStyles.headerText}>Client Management</Text>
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
                  <Text
                    style={[
                      globalStyles.menuItemText,
                      currentPath === item.screen && globalStyles.menuItemTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* Tabs */}
        <View style={globalStyles.tabs}>
          {tabs.map((tab) => (
            <Pressable
              key={tab.label}
              onPress={() => router.push(tab.screen as any)}
            >
              <Text
                style={[
                  globalStyles.tabText,
                  currentPath === tab.screen && globalStyles.activeTab,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Action Cards */}
        <ScrollView
          contentContainerStyle={globalStyles.cardContainer} // Using updated global cardContainer
          showsVerticalScrollIndicator={false}
        >
          <ActionCard
            icon={<Ionicons name="person-add" size={26} color="#b87333" />}
            label="New Registration"
            onPress={() => router.push('/newRegistration')}
          />

          <ActionCard
            icon={<MaterialIcons name="edit" size={26} color="#b87333" />}
            label="Edit Information"
            onPress={() => router.push('/editInformation/client-list' as any)}
          />

          <ActionCard
            icon={<FontAwesome5 name="search" size={24} color="#b87333" />}
            label="View Details"
            onPress={() => router.push('/view-client-details' as any)}
          />

          <ActionCard
            icon={<Feather name="bell" size={26} color="#b87333" />}
            label="Update Payment"
            onPress={() => router.push('/update-payment' as any)}
          />

          <ActionCard
            icon={<AntDesign name="idcard" size={24} color="#b87333" />}
            label="Subscription Status"
            onPress={() => router.push('/subscription-status' as any)}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

type ActionCardProps = {
  icon: React.ReactNode;
  label: string;
  onPress?: () => void;
};

function ActionCard({ icon, label, onPress }: ActionCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={({ pressed }) => [
        globalStyles.cardWrapper,
        hovered && globalStyles.cardHovered,
        pressed && globalStyles.cardPressed,
      ]}
    >
      <View style={globalStyles.card}> {/* Using the new common card style */}
        <View style={globalStyles.cardLeft}>
          {icon}
          <Text style={globalStyles.cardText}>{label}</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#fff" />
      </View>
    </Pressable>
  );
}

// No local styles needed as all were common or adapted to global styles
const localStyles = StyleSheet.create({});