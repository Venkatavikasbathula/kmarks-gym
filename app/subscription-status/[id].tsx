import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Linking,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { supabase } from '../../lib/supabase';

const { height } = Dimensions.get('window');

const formatDate = (dateString: string | null) =>
  dateString
    ? new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'N/A';

export default function SubscriptionStatusDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [client, setClient] = useState<any>(null);

  useEffect(() => {
    const fetchClient = async () => {
      const { data, error } = await supabase
        .from('clients')
        .select(
          `
          *,
          personal_trainer_id:trainers ( name )
        `
        )
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching client:', error.message);
      } else {
        setClient(data);
      }
    };

    if (id) fetchClient();
  }, [id]);

  if (!client) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: '#fff', marginTop: 40 }}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.androidWrapper}>
        <LinearGradient
          colors={[
            'rgba(255, 0, 0, 0.15)',
            'rgba(255, 0, 0, 0.1)',
            'rgba(255, 0, 0, 0.05)',
            'rgba(255, 0, 0, 0.02)',
            'transparent',
          ]}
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
          <Text style={styles.headerText}>Subscription Details</Text>
          <View style={{ width: 26 }} />
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Ionicons name="person-circle-outline" size={72} color="#ffb300" />
          <Text style={styles.personName}>{client.name}</Text>
          <Text style={styles.statusText}>Status: {client.status}</Text>
        </View>

        {/* Info Section */}
        <View style={styles.form}>
          <InfoRow label="Full Name" value={client.name} />
          <View style={styles.inputContainer}>
            <Text style={styles.floatingLabel}>Mobile Number</Text>
            <View style={styles.fieldWrapper}>
              <Text style={styles.inputText}>{client.phone}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(`tel:${client.phone}`)}>
                <Ionicons name="call" size={24} color="#4caf50" style={styles.iconSpacing} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Linking.openURL(`sms:${client.phone}`)}>
                <Ionicons name="chatbubble-ellipses" size={24} color="#2196f3" style={styles.iconSpacing} />
              </TouchableOpacity>
            </View>
          </View>
          <InfoRow label="Membership Start" value={formatDate(client.subscription_start_date)} />
          <InfoRow label="Membership End" value={formatDate(client.subscription_end_date)} />
          <InfoRow label="Payment Method" value={client.payment_method || 'N/A'} />
          <InfoRow label="Subscription Type" value={client.subscription_type || 'N/A'} />
          <InfoRow label="Personal Trainer" value={client.personal_trainer_id?.name || 'N/A'} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.floatingLabel}>{label}</Text>
    <View style={styles.fieldWrapper}>
      <Text style={styles.inputText}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
  },
  androidWrapper: {
    width: 390,
    maxWidth: '100%',
    height,
    position: 'relative',
  },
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
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 10,
  },
  personName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  },
  statusText: {
    color: '#ffb300',
    fontSize: 16,
    marginTop: 4,
  },
  backButton: {
    padding: 5,
  },
  backButtonHover: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
  },
  form: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 60,
    alignItems: 'center',
    zIndex: 1,
  },
  inputContainer: {
    width: '100%',
    position: 'relative',
    marginBottom: 24,
  },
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
  fieldWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  inputText: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
  },
  iconSpacing: {
    marginLeft: 12,
  },
});
