import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View
} from 'react-native';

const TrainerListScreen = () => {
  const router = useRouter();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { width, height } = useWindowDimensions();
  const cardWidth = width > 500 ? 460 : width * 0.9;

  // 👇 Static trainer list
  const trainers = [
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Priya Patel' },
    { id: '3', name: 'Aarav Sharma' },
    { id: '4', name: 'Meera Iyer' },
    { id: '5', name: 'David Kim' },
  ];

  // 👇 Filtered list based on search input
  const filteredTrainers = trainers.filter(trainer =>
    trainer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 0, 0, 0.15)', 'transparent']}
        style={[styles.rightShadow, { top: height * 0.17, height: height * 0.7 }]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.headerText}>Trainer List</Text>
        <View style={{ width: 24 }} /> {/* Empty space for symmetry */}
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarFloating}>
        <TextInput
          placeholder="Search"
          placeholderTextColor="#ccc"
          value={searchTerm}
          onChangeText={setSearchTerm}
          style={styles.searchInput}
        />
      </View>

      {/* Trainer List */}
      <FlatList
        contentContainerStyle={styles.list}
        data={filteredTrainers}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() => router.push(`/trainers/${item.id}` as any)}

            onHoverIn={Platform.OS === 'web' ? () => setHoveredIndex(index) : undefined}
            onHoverOut={Platform.OS === 'web' ? () => setHoveredIndex(null) : undefined}
            style={({ pressed }) => [
              styles.card,
              hoveredIndex === index && styles.cardHovered,
              pressed && styles.cardPressed,
              { width: cardWidth },
            ]}
          >
            <Ionicons name="person-circle-outline" size={24} color="#b87333" style={styles.icon} />
            <Text style={styles.clientName}>{item.name}</Text>
            <Ionicons name="chevron-forward" size={22} color="#fff" />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
};

export default TrainerListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  rightShadow: {
    position: 'absolute',
    right: 0,
    width: 200,
    borderTopLeftRadius: 1000,
    borderBottomLeftRadius: 1000,
    zIndex: 0,
  },
  header: {
    height: 70,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1,
    width: '100%',
  },
  headerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  searchBarFloating: {
    position: 'absolute',
    top: 66,
    right: 120,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    paddingHorizontal: 10,
    width: 200,
    height: 38,
    backgroundColor: '#111',
    zIndex: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    paddingVertical: 0,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  list: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingBottom: 80,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
  },
  cardHovered: {
    transform: [{ scale: 1.03 }],
    shadowColor: '#b87333',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 12,
  },
  cardPressed: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    transform: [{ scale: 0.97 }],
    borderColor: '#b87333',
    borderWidth: 1,
  },
  icon: { marginRight: 12 },
  clientName: { color: '#fff', fontSize: 16, flex: 1 },
});
