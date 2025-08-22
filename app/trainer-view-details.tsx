import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { saveAs } from 'file-saver';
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
import * as XLSX from 'xlsx';
import { supabase } from '../lib/supabase';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const TrainerViewDetails = () => {
  const router = useRouter();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { width, height } = useWindowDimensions();
  const cardWidth = width > 500 ? 460 : width * 0.9;

  const [trainers, setTrainers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [downloadModalVisible, setDownloadModalVisible] = useState(false);

  useEffect(() => {
    const fetchTrainers = async () => {
      const { data, error: trainersError } = await supabase // Renamed data to avoid confusion with trainersData below
        .from('trainers')
        .select('id, name, qualification')
        .order('name', { ascending: true });

      if (trainersError) {
        console.error('Error fetching trainers:', trainersError.message);
        alert('Failed to load trainers');
        return; // Exit if there's an error
      }

      // FIX: Ensure trainersData is an array, even if 'data' from supabase is null
      let trainersData = data || []; 

      if (searchTerm.trim() !== '') {
        trainersData = trainersData.filter((t) =>
          t.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
        );
      }
      setTrainers(trainersData); // Set the filtered (or original) data
    };

    fetchTrainers();
  }, [searchTerm]);

  const handleTrainerPress = (trainer: any) => {
    router.push({
      pathname: `/trainer-details/${trainer.id}` as any,
      params: { trainer: JSON.stringify(trainer) },
    });
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(trainers);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Trainers');
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const file = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(file, 'trainer_list.xlsx');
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
        <Text style={globalStyles.headerText}>Trainer List</Text>
        <Pressable onPress={() => setDownloadModalVisible(true)}>
          <Ionicons name="download-outline" size={24} color="#fff" />
        </Pressable>
      </View>

      {/* Search Bar */}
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
              <Text style={globalStyles.subText}>{item.qualification}</Text>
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

export default TrainerViewDetails;

const localStyles = StyleSheet.create({
  cardPressedOverride: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderColor: '#b87333',
    borderWidth: 1,
  },
});