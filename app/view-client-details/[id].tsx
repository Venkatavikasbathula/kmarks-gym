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

interface DisplayFieldProps {
  label: string;
  value: string;
}

const DisplayField: React.FC<DisplayFieldProps> = ({ label, value }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.fieldBox}>
      <Text style={styles.value}>{value || '—'}</Text>
    </View>
  </View>
);

export default function ViewClientDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [client, setClient] = useState<any>(null);

  useEffect(() => {
    const fetchClientDetails = async () => {
      const { data, error } = await supabase
        .from('clients')
        .select(`
          id,
          name,
          mobile_number,
          subscription_start_date,
          subscription_end_date,
          payment_mode,
          subscription_type,
          personal_trainer_id,
          trainers (
            name,
            contact,
            qualification
          )
        `)
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching client details:', error.message);
        alert('Failed to load client details');
      } else {
        setClient(data);
      }
    };

    if (id) fetchClientDetails();
  }, [id]);

  if (!client) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: '#fff', textAlign: 'center', marginTop: 20 }}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 0, 0, 0.2)', 'transparent']}
        style={styles.gradientBg}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>View Details</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Avatar & Name */}
      <View style={styles.avatarSection}>
        <Ionicons name="person" size={64} color="#ffb300" />
        <Text style={styles.name}>{client.name}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
        <DisplayField label="Full Name" value={client.name} />
        <DisplayField label="Mobile Number" value={client.mobile_number} />
        <DisplayField label="Membership Start Date" value={client.subscription_start_date} />
        <DisplayField label="Membership End Date" value={client.subscription_end_date || '—'} />
        <DisplayField label="Payment Method" value={client.payment_mode} />
        <DisplayField label="Subscription Pack" value={client.subscription_type} />
        <DisplayField label="Trainer Name" value={client.trainers?.name || '—'} />
        <DisplayField label="Trainer Contact" value={client.trainers?.contact || '—'} />
        <DisplayField label="Trainer Qualification" value={client.trainers?.qualification || '—'} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  gradientBg: {
    position: 'absolute',
    right: 0,
    top: height * 0.15,
    width: 250,
    height: height * 0.7,
    borderTopLeftRadius: 1000,
    borderBottomLeftRadius: 1000,
    zIndex: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  avatarSection: {
    alignItems: 'center',
    marginVertical: 16,
  },
  name: { color: '#fff', fontSize: 18, fontWeight: '600', marginTop: 6 },
  form: {
    paddingHorizontal: 24,
    paddingBottom: 80,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    color: '#ffcc00',
    fontSize: 13,
    marginBottom: 4,
    marginLeft: 8,
  },
  fieldBox: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 12,
    borderColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
  },
  value: {
    color: '#fff',
    fontSize: 15,
  },
});
