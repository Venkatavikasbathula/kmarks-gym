import {
  FontAwesome5,
  Ionicons,
} from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useProtectedRoute } from '../lib/auth/useProtectedRoute';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed


const { height } = Dimensions.get('window');

export default function TrainerManagement() {
  useProtectedRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHovered, setMenuHovered] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const router = useRouter();

  const menuItems = [
    { label: 'Home', screen: '/home' },
    { label: 'Client Management', screen: '/client' },
    { label: 'Trainer Management', screen: '/trainer' },
    { label: 'Log Out', screen: '/login' },
  ];

  return (
    <SafeAreaView style={globalStyles.container}>
      <View style={globalStyles.androidWrapper}>
        <LinearGradient
          colors={['rgba(232, 6, 6, 0.15)', 'rgba(169, 27, 27, 0.1)', 'rgba(255, 0, 0, 0.05)', 'rgba(255, 0, 0, 0.02)', 'transparent']}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={[globalStyles.rightShadow, localStyles.rightShadowOverride]}
        />

        <View style={globalStyles.header}>
          <Pressable
            onPress={() => setMenuOpen(!menuOpen)}
            onHoverIn={() => setMenuHovered(true)}
            onHoverOut={() => setMenuHovered(false)}>
            <Ionicons
              name="menu"
              size={26}
              color={menuHovered ? '#cd7f32' : '#fff'}
            />
          </Pressable>
          <Text style={globalStyles.headerText}>Trainer Management</Text>
          <Ionicons name="settings-outline" size={26} color="#fff" />
        </View>

        {menuOpen && (
          <View style={globalStyles.sideMenu}>
            {menuItems.map((item, index) => (
              <Pressable
                key={index}
                onPress={() => {
                  setActiveItem(item.label);
                  setMenuOpen(false);
                  router.push(item.screen as any);
                }}
                onHoverIn={() => setActiveItem(item.label)}
                onHoverOut={() => setActiveItem(null)}>
                <View style={globalStyles.menuItem}>
                  <Text style={[globalStyles.menuItemText, activeItem === item.label && globalStyles.menuItemTextActive]}>
                    {item.label}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        <View style={globalStyles.tabs}>
          {['Home', 'Client', 'Trainer'].map((tab) => (
            <Pressable
              key={tab}
              onPress={() => {
                router.push(`/${tab.toLowerCase()}` as any);
              }}>
              <Text style={[globalStyles.tabText, tab === 'Trainer' && globalStyles.activeTab, localStyles.tabTextOverride]}>
                {tab}
              </Text>
            </Pressable>
          ))}
        </View>

        <ScrollView contentContainerStyle={[globalStyles.cardContainer, localStyles.cardContainerOverride]}>
          <ActionCard
            icon={<Ionicons name="person-add-outline" size={26} color="#b87333" />}
            label="New Registration"
            onPress={() => router.push('/trainer-registration' as any)}
          />
          <ActionCard
            icon={<Ionicons name="create-outline" size={26} color="#b87333" />}
            label="Edit Information"
            onPress={() => router.push('/trainers/list')}
          />
          <ActionCard
            icon={<FontAwesome5 name="search" size={24} color="#b87333" />}
            label="View Details"
            onPress={() => {
              console.log('Pressed View Details');
              router.push('/trainer-view-details' as any);
            }}

          />
          <ActionCard
            icon={<Ionicons name="people-outline" size={24} color="#b87333" />}
            label="Trainer Assigned to Client"
            onPress={() => router.push('/trainer-assignment' as any)}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function ActionCard({ icon, label, onPress }: { icon: React.ReactNode; label: string; onPress?: () => void; }) {
  const [hovered, setHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[globalStyles.cardWrapper, localStyles.cardWrapperOverride, hovered && globalStyles.cardHovered, isPressed && globalStyles.cardPressed]}
    >
      <View style={localStyles.card}> {/* Using local card style due to different properties */}
        <View style={globalStyles.cardLeft}>
          {icon}
          <Text style={localStyles.cardText}>{label}</Text>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#fff" />
      </View>
    </Pressable>
  );
}

const localStyles = StyleSheet.create({
  rightShadowOverride: {
    top: height * 0.15,
    width: 220,
    height: height * 0.7,
    opacity: 3.55,
  },
  tabTextOverride: {
    fontWeight: '400', // Override to default for all tabs
  },
  cardContainerOverride: {
    paddingBottom: 50,
  },
  cardWrapperOverride: {
    borderRadius: 18,
    marginVertical: 25,
  },
  card: { // Unique properties for this card type
    height: 65,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    paddingHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});