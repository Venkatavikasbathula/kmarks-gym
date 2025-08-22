import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { supabase } from '../../lib/supabase';

const { height } = Dimensions.get('window');

export default function TrainerDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [trainer, setTrainer] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainer = async () => {
      if (!id) return;

      const { data, error } = await supabase
        .from('trainers')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching trainer:', error.message);
        alert('Failed to load trainer details');
      } else {
        setTrainer(data);
      }

      setLoading(false);
    };

    fetchTrainer();
  }, [id]);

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
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonHover]}
          >
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={styles.headerText}>Trainer Details</Text>
          <View style={{ width: 26 }} />
        </View>

        {loading ? (
          <Text style={styles.loadingText}>Loading trainer details...</Text>
        ) : trainer ? (
          <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
            <View style={styles.avatarSection}>
              <Ionicons name="person-circle-outline" size={72} color="#ffb300" />
              <Text style={styles.personName}>{trainer.name}</Text>
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Contact</Text>
              <Text style={styles.value}>{trainer.contact || '—'}</Text>
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Qualification</Text>
              <Text style={styles.value}>{trainer.qualification || '—'}</Text>
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Joining Date</Text>
              <Text style={styles.value}>{trainer.joining_date || '—'}</Text>
            </View>
          </ScrollView>
        ) : (
          <Text style={styles.loadingText}>Trainer not found</Text>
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
  backButtonHover: { backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 20 },
  loadingText: { color: '#fff', textAlign: 'center', marginTop: 20 },
  avatarSection: { alignItems: 'center', marginBottom: 20 },
  personName: { color: '#fff', fontSize: 18, fontWeight: '500' },
  form: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 60,
  },
  inputContainer: { marginBottom: 20 },
  label: { color: '#ffcc00', fontSize: 13, marginBottom: 4 },
  value: { color: '#fff', fontSize: 16 },
});
