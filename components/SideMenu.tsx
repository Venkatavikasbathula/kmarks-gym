import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type SideMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

type RoutePath = '/home' | '/client' | '/trainer' | '/login';

const routeMap: { [key: string]: RoutePath } = {
  Home: '/home',
  'Client Management': '/client',
  'Trainer Management': '/trainer',
  Logout: '/login',
};

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose }) => {
  const router = useRouter();

  const menuItems = Object.keys(routeMap);

  if (!isOpen) return null;

  return (
    <View style={styles.menuContainer}>
      {menuItems.map((label) => (
        <Pressable
          key={label}
          onPress={() => {
            router.push(routeMap[label]);
            onClose();
          }}
        >
          <Text style={styles.menuItem}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
};

export default SideMenu;

const styles = StyleSheet.create({
  menuContainer: {
    position: 'absolute',
    left: 0,
    top: 80,
    backgroundColor: 'rgba(0,0,0,0.95)',
    padding: 20,
    width: 260,
    zIndex: 100,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  menuItem: {
    color: '#FFD700',
    fontSize: 18,
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#555',
  },
});
