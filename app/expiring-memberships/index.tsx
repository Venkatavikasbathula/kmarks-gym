import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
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

interface ExpiringClient {
  id: string;
  name: string;
  subscription_end_date: string;
}

const ExpiringMemberships = () => {
  const router = useRouter();
  const [downloadModalVisible, setDownloadModalVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expiringClients, setExpiringClients] = useState<ExpiringClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { width, height } = useWindowDimensions();
  const cardWidth = width > 500 ? 460 : width * 0.9;

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchClients(searchQuery);
    }, 500); // debounce

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  useEffect(() => {
    fetchClients('');
  }, []);

  const fetchClients = async (query: string) => {
    setLoading(true);

    const today = new Date();
    const next7 = new Date();
    next7.setDate(today.getDate() + 7);

    let request = supabase
      .from('clients')
      .select('id, name, subscription_end_date')
      .gte('subscription_end_date', today.toISOString())
      .lte('subscription_end_date', next7.toISOString())
      .order('subscription_end_date', { ascending: true });

    if (query.trim() !== '') {
      request = request.ilike('name', `%${query}%`);
    }

    const { data, error } = await request;

    if (error) {
      console.error('Error fetching expiring clients:', error.message);
    } else {
      setExpiringClients(data ?? []);
    }

    setLoading(false);
  };

  const handleDownloadExcel = async () => {
    if (expiringClients.length === 0) {
      alert('No data to download');
      return;
    }

    if (Platform.OS === 'web') {
      alert('Download is only supported on mobile devices.');
      return;
    }

    const csvContent = [
      'Name,Subscription End Date',
      ...expiringClients.map(c =>
        `"${c.name}","${c.subscription_end_date?.slice(0, 10)}"`
      ),
    ].join('\n');

    const fileUri = FileSystem.documentDirectory + 'expiring_clients.csv';

    try {
      await FileSystem.writeAsStringAsync(fileUri, csvContent, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Share Expiring Memberships',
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
        <Text style={styles.headerText}>Expiring Memberships</Text>
        <Pressable onPress={() => setDownloadModalVisible(true)}>
          <Ionicons name="download-outline" size={24} color="#fff" />
        </Pressable>
      </View>

      {/* Floating Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#999" style={{ marginRight: 6 }} />
        <TextInput
          placeholder="Search by name"
          placeholderTextColor="#aaa"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      {/* Loader or List */}
      {loading ? (
        <ActivityIndicator color="#ffcc00" size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          contentContainerStyle={styles.list}
          data={expiringClients}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Pressable
              onPress={() => router.push(`/expiring-member-details/${item.id}` as any)}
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
                  Expires on {item.subscription_end_date?.slice(0, 10)}
                </Text>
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

export default ExpiringMemberships;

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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginRight: 24,
    marginTop: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    width: '60%',
    maxWidth: 300,
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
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
