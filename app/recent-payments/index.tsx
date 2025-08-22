import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

const recentPayments = [
  { id: '1', name: 'Alex', amountPaid: 2000, paymentMethod: 'Online' },
  { id: '2', name: 'Jordan', amountPaid: 1500, paymentMethod: 'Offline' },
  { id: '3', name: 'Neha', amountPaid: 2200, paymentMethod: 'Online' },
  { id: '4', name: 'Ashwin', amountPaid: 2500, paymentMethod: 'Offline' },
];

const RecentPayments = () => {
  const router = useRouter();
  const [downloadModalVisible, setDownloadModalVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { width, height } = useWindowDimensions();
  const cardWidth = width > 500 ? 460 : width * 0.9;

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
        <Text style={styles.headerText}>Recent Payments</Text>
        <Pressable onPress={() => setDownloadModalVisible(true)}>
          <Ionicons name="download-outline" size={24} color="#fff" />
        </Pressable>
      </View>

      {/* List */}
      <FlatList
        contentContainerStyle={styles.list}
        data={recentPayments}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() => router.push(`/recently-paid-clients/${item.id}`)}
            onHoverIn={Platform.OS === 'web' ? () => setHoveredIndex(index) : undefined}
            onHoverOut={Platform.OS === 'web' ? () => setHoveredIndex(null) : undefined}
            style={({ pressed }) => [
              styles.card,
              hoveredIndex === index && styles.cardHovered,
              pressed && styles.cardPressed,
              { width: cardWidth },
            ]}
          >
            <Ionicons name="person-outline" size={24} color="#ff9800" style={styles.icon} />
            <View style={{ flex: 1 }}>
              <Text style={styles.clientName}>{item.name}</Text>
              <Text style={styles.paymentInfo}>
                ₹{item.amountPaid} via {item.paymentMethod}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color="#fff" />
          </Pressable>
        )}
      />

      {/* Download Modal */}
      <Modal
        transparent
        animationType="fade"
        visible={downloadModalVisible}
        onRequestClose={() => setDownloadModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setDownloadModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Pressable style={styles.modalItem} onPress={() => alert('Download Excel')}>
              <Text style={styles.modalText}>Download as Excel</Text>
            </Pressable>
            <Pressable style={styles.modalItem} onPress={() => alert('Download PDF')}>
              <Text style={styles.modalText}>Download as PDF</Text>
            </Pressable>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

export default RecentPayments;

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
    shadowColor: '#ff9800',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 12,
  },
  cardPressed: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    transform: [{ scale: 0.97 }],
    borderColor: '#ff9800',
    borderWidth: 1,
  },
  icon: { marginRight: 12 },
  clientName: { color: '#fff', fontSize: 16 },
  paymentInfo: { color: '#ccc', fontSize: 14, marginTop: 4 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#222',
    borderRadius: 12,
    padding: 20,
    width: '70%',
    maxWidth: 300,
  },
  modalItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  modalText: {
    color: '#fff',
    fontSize: 16,
  },
});
