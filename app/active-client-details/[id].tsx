import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { supabase } from '../../lib/supabase';

const { height } = Dimensions.get('window');

interface DisplayFieldProps {
  label: string;
  value: string;
}

const DisplayField: React.FC<DisplayFieldProps> = ({ label, value }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.floatingLabel}>{label}</Text>
    <View style={styles.input}>
      <Text style={styles.inputValue}>{value || '—'}</Text>
    </View>
  </View>
);

export default function ClientDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const clientId = params.id as string;

  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClient = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('clients')
        .select(
          `
            id,
            name,
            mobile_number,
            subscription_start_date,
            subscription_end_date,
            payment_mode,
            subscription_type,
            personal_trainer_id,
            trainers(name)
          `
        )
        .eq('id', clientId)
        .single();

      if (error) {
        console.error('Error fetching client:', error.message);
      } else {
        setClient(data);
      }
      setLoading(false);
    };

    if (clientId) {
      fetchClient();
    }
  }, [clientId]);

  if (loading || !client) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#ffcc00" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.androidWrapper}>
        <LinearGradient
          colors={['rgba(255, 0, 0, 0.15)', 'rgba(255, 0, 0, 0.1)', 'transparent']}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={styles.rightShadow}
        />

        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonHover]}
          >
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={styles.headerText}>Client Details</Text>
          <View style={{ width: 26 }} />
        </View>

        <View style={styles.avatarSection}>
          <Ionicons name="person-circle-outline" size={72} color="#ffb300" />
          <Text style={styles.personName}>{client.name}</Text>
        </View>

        <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
          <DisplayField label="Full Name" value={client.name} />
          <DisplayField label="Mobile Number" value={client.mobile_number} />
          <DisplayField label="Membership Start Date" value={client.subscription_start_date?.split('T')[0]} />
          <DisplayField label="Membership End Date" value={client.subscription_end_date?.split('T')[0]} />
          <DisplayField label="Payment Method" value={client.payment_mode} />
          <DisplayField label="Subscription Pack" value={client.subscription_type} />
          <DisplayField label="Personal Trainer (optional)" value={client.trainers?.name || '—'} />
        </ScrollView>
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
  avatarSection: { alignItems: 'center', marginBottom: 10 },
  personName: { color: '#fff', fontSize: 18, fontWeight: '500' },
  backButton: { padding: 5 },
  backButtonHover: { backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 20 },
  form: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 60, alignItems: 'center', zIndex: 1 },
  inputContainer: { width: '100%', position: 'relative', marginBottom: 24 },
  floatingLabel: {
    position: 'absolute',
    top: -10,
    left: 14,
    backgroundColor: '#000',
    color: '#ffcc00',
    paddingHorizontal: 4,
    fontSize: 13,
    zIndex: 10,
  },
  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  inputValue: { color: '#fff', fontSize: 16 },
});







