import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import { supabase } from '../../lib/supabase';

const ActiveMembers = () => {
  const router = useRouter();
  const [downloadModalVisible, setDownloadModalVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { width, height } = useWindowDimensions();
  const cardWidth = width > 500 ? 460 : width * 0.9;

  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchClients = async () => {
      setLoading(true);
      let query = supabase
        .from('clients')
        .select('id, name, mobile_number, subscription_type, status')
        .eq('status', 'active');

      if (searchTerm.trim() !== '') {
        query = query.ilike('name', `%${searchTerm.trim()}%`);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching clients:', error.message);
        alert('Failed to load clients');
      } else {
        setClients(data || []);
      }

      setLoading(false);
    };

    fetchClients();
  }, [searchTerm]);

  const handleClientPress = (client: any) => {
    router.push(`/active-client-details/${client.id}` as any);
  };

  const handleDownloadExcel = async () => {
    if (clients.length === 0) return alert('No data to download');

    if (Platform.OS === 'web') {
      alert('Download is only supported on mobile devices.');
      return;
    }

    const csvContent = [
      'Name,Mobile Number,Subscription Type',
      ...clients.map(c =>
        `"${c.name}","${c.mobile_number}","${c.subscription_type}"`
      ),
    ].join('\n');

    const fileUri = FileSystem.documentDirectory + 'active_clients.csv';

    try {
      await FileSystem.writeAsStringAsync(fileUri, csvContent, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Share Active Clients',
      });

      setDownloadModalVisible(false);
    } catch (error: any) {
      console.error('File share failed:', error.message);
      alert('Failed to generate Excel file.');
    }
  };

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
        <Text style={styles.headerText}>Active Members</Text>
        <Pressable onPress={() => setDownloadModalVisible(true)}>
          <Ionicons name="download-outline" size={24} color="#fff" />
        </Pressable>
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

      {loading ? (
        <Text style={{ color: '#fff', textAlign: 'center', marginTop: 20 }}>Loading...</Text>
      ) : (
        <FlatList
          contentContainerStyle={styles.list}
          data={clients}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Pressable
              onPress={() => handleClientPress(item)}
              onHoverIn={Platform.OS === 'web' ? () => setHoveredIndex(index) : undefined}
              onHoverOut={Platform.OS === 'web' ? () => setHoveredIndex(null) : undefined}
              style={({ pressed }) => [
                styles.card,
                hoveredIndex === index && styles.cardHovered,
                pressed && styles.cardPressed,
                { width: cardWidth },
              ]}
            >
              <Ionicons name="person-outline" size={24} color="#b87333" style={styles.icon} />
              <View style={{ flex: 1 }}>
                <Text style={styles.clientName}>{item.name}</Text>
                <Text style={styles.subText}>{item.mobile_number}</Text>
                <Text style={styles.subText}>{item.subscription_type}</Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color="#fff" />
            </Pressable>
          )}
        />
      )}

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
            <Pressable style={styles.modalItem} onPress={handleDownloadExcel}>
              <Text style={styles.modalText}>Download as Excel</Text>
            </Pressable>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

export default ActiveMembers;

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
  clientName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  subText: { color: '#aaa', fontSize: 13 },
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
