import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput, useWindowDimensions, View
} from 'react-native';
import { supabase } from '../../lib/supabase';

const { height } = Dimensions.get('window');

interface Client {
  id: string;
  name: string;
}

export default function TrainerAssignmentDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [clients, setClients] = useState<Client[]>([]);
  const [trainerName, setTrainerName] = useState('');
  const [loading, setLoading] = useState(true);
  const [clientCount, setClientCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const { width } = useWindowDimensions();

  useEffect(() => {
    if (!id) return;

    const fetchAssignedClients = async () => {
      setLoading(true);
      try {
        const { data: trainerData, error: trainerError } = await supabase
          .from('trainers')
          .select('name')
          .eq('id', id)
          .single();

        if (trainerError) throw trainerError;
        setTrainerName(trainerData?.name);

        const { count, error: countError } = await supabase
          .from('clients')
          .select('*', { count: 'exact', head: true })
          .eq('personal_trainer_id', id);

        if (countError) throw countError;
        setClientCount(count ?? 0);

        let query = supabase
          .from('clients')
          .select('id, name')
          .eq('personal_trainer_id', id);

        if (searchTerm.trim() !== '') {
          query = query.ilike('name', `%${searchTerm.trim()}%`);
        }

        const { data: clientData, error: clientError } = await query;
        if (clientError) throw clientError;
        setClients(clientData ?? []);
      } catch (error: any) {
        console.error('Error fetching trainer details:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignedClients();
  }, [id, searchTerm]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.androidWrapper}>
        <LinearGradient
          colors={['rgba(255, 0, 0, 0.15)', 'rgba(255, 0, 0, 0.1)', 'transparent']}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={styles.rightShadow}
        />

        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={styles.headerText}>Assigned Clients</Text>
          <View style={{ width: 26 }} />
        </View>

        {/* Floating Search Bar */}
        <View style={styles.searchBarFloating}>
          <TextInput
            placeholder="Search"
            placeholderTextColor="#ccc"
            value={searchTerm}
            onChangeText={setSearchTerm}
            style={styles.searchInput}
          />
        </View>

        {/* Loading Spinner */}
        {loading ? (
          <ActivityIndicator size="large" color="#ffcc00" style={{ marginTop: 40 }} />
        ) : (
          <>
            {/* Trainer Info */}
            <View style={styles.avatarSection}>
              <Ionicons name="person-circle-outline" size={72} color="#ffb300" />
              <Text style={styles.personName}>{trainerName}</Text>
              <Text style={styles.clientsCount}>
                Assigned Clients: {clientCount}
              </Text>
            </View>

            {/* Client List */}
            <FlatList
              contentContainerStyle={styles.list}
              data={clients}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.clientCard}>
                  <Ionicons name="person-outline" size={22} color="#b87333" />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.clientName}>{item.name}</Text>
                  </View>
                </View>
              )}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center' },
  androidWrapper: { width: 390, maxWidth: '100%', height, position: 'relative' },
  rightShadow: {
    position: 'absolute',
    right: 0,
    top: height * 0.15,
    width: 220,
    height: height * 0.7,
    borderTopLeftRadius: 1000,
    borderBottomLeftRadius: 1000,
    opacity: 3.45,
    zIndex: 0,
  },
  header: {
    height: height * 0.1,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  headerText: { color: '#fff', fontSize: 22, fontWeight: '600' },
  backButton: { padding: 5 },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 12,
  },
  personName: { color: '#fff', fontSize: 18, fontWeight: '500' },
  clientsCount: { color: '#ffcc00', marginTop: 6 },
  list: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 60,
  },
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
  },
  clientName: { color: '#fff', fontSize: 16 },
  searchBarFloating: {
    position: 'absolute',
    top: 66,
    right: 100,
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
});
