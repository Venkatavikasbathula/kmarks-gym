import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { saveAs } from 'file-saver';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal, Platform, Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import * as XLSX from 'xlsx';
import { supabase } from '../lib/supabase';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

interface TrainerWithCount {
  id: string;
  name: string;
  assignedClients: number;
}

const TrainerAssignmentList = () => {
  const router = useRouter();
  const [trainers, setTrainers] = useState<TrainerWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [downloadModalVisible, setDownloadModalVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const { width, height } = useWindowDimensions();
  const cardWidth = width > 500 ? 460 : width * 0.9;

  useEffect(() => {
    const fetchTrainersWithCounts = async () => {
      setLoading(true);
      try {
        const { data, error: trainersError } = await supabase // Renamed data to avoid confusion with trainersData below
          .from('trainers')
          .select('id, name')
          .order('name', { ascending: true });

        if (trainersError) throw trainersError;

        // FIX: Ensure trainersData is an array, even if 'data' from supabase is null
        let trainersData = data || []; 

        if (searchTerm.trim() !== '') {
          trainersData = trainersData.filter((t) =>
            t.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
          );
        }

        const promises = trainersData.map(async (trainer) => {
          const { count, error: countError } = await supabase
            .from('clients')
            .select('*', { count: 'exact', head: true })
            .eq('personal_trainer_id', trainer.id);

          if (countError) throw countError;

          return {
            id: trainer.id,
            name: trainer.name,
            assignedClients: count ?? 0,
          };
        });

        const results = await Promise.all(promises);
        setTrainers(results);
      } catch (error: any) {
        console.error('Failed to fetch trainer data:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrainersWithCounts();
  }, [searchTerm]);

  const handleTrainerPress = (trainer: TrainerWithCount) => {
    router.push(`/trainer-assignment-details/${trainer.id}`);
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(trainers);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'TrainerAssignments');
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const file = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(file, 'trainer_assignments.xlsx');
    setDownloadModalVisible(false);
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <LinearGradient
        colors={['rgba(255, 0, 0, 0.15)', 'transparent']}
        style={[
          globalStyles.rightShadow,
          {
            top: height * 0.17,
            height: height * 0.7,
            width: 200,
          }
        ]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
      />

      {/* Header */}
      <View style={globalStyles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text style={globalStyles.headerText}>Trainer Assignments</Text>
        <Pressable onPress={() => setDownloadModalVisible(true)}>
          <Ionicons name="download-outline" size={24} color="#fff" />
        </Pressable>
      </View>

      {/* Floating Search Bar */}
      <View style={globalStyles.searchBarFloating}>
        <TextInput
          placeholder="Search"
          placeholderTextColor="#ccc"
          value={searchTerm}
          onChangeText={setSearchTerm}
          style={globalStyles.searchInput}
        />
      </View>

      {/* Trainer List */}
      {loading ? (
        <ActivityIndicator size="large" color="#ffcc00" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          contentContainerStyle={globalStyles.list}
          data={trainers}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Pressable
              onPress={() => handleTrainerPress(item)}
              onHoverIn={Platform.OS === 'web' ? () => setHoveredIndex(index) : undefined}
              onHoverOut={Platform.OS === 'web' ? () => setHoveredIndex(null) : undefined}
              style={({ pressed }) => [
                globalStyles.card,
                hoveredIndex === index && globalStyles.cardHovered,
                pressed && [globalStyles.cardPressed, localStyles.cardPressedOverride],
                { width: cardWidth },
              ]}
            >
              <Ionicons name="person-circle-outline" size={24} color="#b87333" style={globalStyles.icon} />
              <View style={{ flex: 1 }}>
                <Text style={globalStyles.clientName}>{item.name}</Text>
                <Text style={globalStyles.subText}>
                  Assigned Clients: {item.assignedClients}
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
          style={globalStyles.modalOverlay}
          onPress={() => setDownloadModalVisible(false)}
        >
          <View style={globalStyles.modalContent}>
            <Pressable style={globalStyles.modalItem} onPress={downloadExcel}>
              <Text style={globalStyles.modalText}>Download as Excel</Text>
            </Pressable>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

export default TrainerAssignmentList;

const localStyles = StyleSheet.create({
  cardPressedOverride: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: '#b87333',
    borderWidth: 1,
  },
});