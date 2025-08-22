import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons
} from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useProtectedRoute } from '../lib/auth/useProtectedRoute';
import { supabase } from '../lib/supabase';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const { height } = Dimensions.get('window');
const ANDROID_HEIGHT = 800; // This specific constant for shadow might be better moved to globalStyles or derived.

type ActionCardProps = {
  label: string;
  icon: React.ReactNode;
  count: number; // Changed email to count
  textInfo: string; // New prop for descriptive text
  percentage: number;
  onPress?: () => void;
};

export default function HomeDashboard() {
  useProtectedRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuHovered, setMenuHovered] = useState(false);
  const [activeCount, setActiveCount] = useState(0);
  const [recentPayments, setRecentPayments] = useState(0); // Dummy data for payments
  const [expiringCount, setExpiringCount] = useState(0);
  const [totalClients, setTotalClients] = useState(0); // State to store total clients for percentage calculation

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

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    // Fetch total number of clients to calculate percentages
    const { count: totalClientsCount } = await supabase
      .from('clients')
      .select('*', { count: 'exact', head: true });
    setTotalClients(totalClientsCount || 0);

    const { count: active } = await supabase
      .from('clients')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active');
    setActiveCount(active || 0);

    // Dummy code for recent payments - keeping it as 23 as requested for now.
    // In a real scenario, this would involve fetching payments and potentially counting them.
    setRecentPayments(23); // Keeping as dummy data

    const now = new Date().toISOString();
    const next7Days = new Date();
    next7Days.setDate(new Date().getDate() + 7);
    const { count: expiring } = await supabase
      .from('clients')
      .select('*', { count: 'exact', head: true })
      .gte('subscription_end_date', now)
      .lte('subscription_end_date', next7Days.toISOString());
    setExpiringCount(expiring || 0);
  };

  // Calculate percentages based on total clients
  const activePercentage = totalClients > 0 ? (activeCount / totalClients) * 100 : 0;
  const paymentsPercentage = totalClients > 0 ? (recentPayments / totalClients) * 100 : 0; // Dummy percentage
  const expiringPercentage = totalClients > 0 ? (expiringCount / totalClients) * 100 : 0;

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

        <View style={globalStyles.header}>
          <Pressable
            onPress={() => setMenuOpen(!menuOpen)}
            {...(Platform.OS === 'web'
              ? {
                onHoverIn: () => setMenuHovered(true),
                onHoverOut: () => setMenuHovered(false),
              }
              : {})}
          >
            <Ionicons
              name="menu"
              size={26}
              color={menuHovered ? '#cd7f32' : '#fff'}
            />
          </Pressable>
          <Text style={globalStyles.headerText}>Home</Text>
          <Ionicons name="settings-outline" size={26} color="#fff" />
        </View>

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

        <ScrollView contentContainerStyle={globalStyles.cardContainer}>
          <ActionCard
            label="Active Members"
            icon={<Ionicons name="person" size={26} color="#b87333" />}
            count={activeCount}
            textInfo={`${activeCount} Members`}
            onPress={() => router.push('/active-members' as any)}
            percentage={activePercentage}
          />
          <ActionCard
            label="Recent Payments"
            icon={<FontAwesome5 name="file-invoice-dollar" size={26} color="#b87333" />}
            count={recentPayments} // This is the dummy data
            textInfo={`${recentPayments} Payments`}
            onPress={() => router.push('/recent-payments' as any)}
            percentage={paymentsPercentage} // Percentage based on dummy data or totalClients
          />
          <ActionCard
            label="Expiring Membership"
            icon={<MaterialCommunityIcons name="alert-circle-outline" size={26} color="#b87333" />}
            count={expiringCount}
            textInfo={`${expiringCount} Expiring`}
            onPress={() => router.push('/expiring-memberships' as any)}
            percentage={expiringPercentage}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const ActionCard: React.FC<ActionCardProps> = ({
  label,
  icon,
  count,
  textInfo,
  percentage,
  onPress,
}) => {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const formattedCount = String(count).padStart(4, '0'); // Format count to be four digits

  const radius = 16;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  // Ensure percentage is between 0 and 100
  const clampedPercentage = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference - (clampedPercentage / 100) * circumference;


  return (
    <Pressable
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      {...(Platform.OS === 'web'
        ? {
          onHoverIn: () => setHovered(true),
          onHoverOut: () => setHovered(false),
        }
        : {})}
      onPress={onPress}
      style={[globalStyles.cardWrapper, hovered && globalStyles.cardHovered, pressed && globalStyles.cardPressed]}
    >
      <BlurView intensity={30} tint="dark" style={globalStyles.cardContent}>
        <View style={globalStyles.cardLeft}>
          <Text style={globalStyles.cardTop}>{formattedCount}</Text>
          <View style={globalStyles.cardInfo}>
            {icon}
            <View>
              <Text style={globalStyles.cardLabel}>{label}</Text>
              <Text style={globalStyles.cardEmail}>{textInfo}</Text>
            </View>
          </View>
        </View>
        <View style={globalStyles.cardRight}>
          <Ionicons name="chevron-forward" size={25} color="#fff" />
          <Svg height="36" width="36" style={{ marginTop: 8 }}>
            <Circle
              cx="18"
              cy="18"
              r={radius}
              stroke="#444"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx="18"
              cy="18"
              r={radius}
              stroke="#b87333"
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference}, ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
              rotation="-90"
              origin="18,18"
            />
          </Svg>
        </View>
      </BlurView>
    </Pressable>
  );
};

const localStyles = StyleSheet.create({
  rightShadowOverride: {
    top: ANDROID_HEIGHT * 0.15,
    width: 380,
    height: ANDROID_HEIGHT * 0.7,
    opacity: 3.5,
  },
});