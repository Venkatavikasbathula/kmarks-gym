import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    Linking,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { height } = Dimensions.get('window');

export default function ExpiringMemberDetails() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const client = params.client ? JSON.parse(params.client as string) : {};

  const [form] = useState({
    name: client?.name || 'John Doe',
    phone: client?.phone || '9876543210',
    paymentMethod: client?.paymentMethod || 'Online',
    pack: client?.pack || '3 Months',
    trainer: client?.trainer || 'Trainer A',
    membershipStart: client?.membershipStart || '2024-01-01',
    membershipEnd: client?.membershipEnd || '2024-04-01',
  });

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

        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonHover]}
          >
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={styles.headerText}>Expiring Member Info</Text>
          <View style={{ width: 26 }} />
        </View>

        <View style={styles.avatarSection}>
          <Ionicons name="person-circle-outline" size={72} color="#ffb300" />
          <Text style={styles.personName}>{form.name}</Text>
        </View>

        <View style={styles.form}>
          <InfoRow label="Full Name" value={form.name} />
          <View style={styles.inputContainer}>
            <Text style={styles.floatingLabel}>Mobile Number</Text>
            <View style={styles.fieldWrapper}>
              <Text style={styles.inputText}>{form.phone}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(`tel:${form.phone}`)}>
                <Ionicons name="call" size={24} color="#4caf50" style={styles.iconSpacing} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Linking.openURL(`sms:${form.phone}`)}>
                <Ionicons name="chatbubble-ellipses" size={24} color="#2196f3" style={styles.iconSpacing} />
              </TouchableOpacity>
            </View>
          </View>
          <InfoRow label="Membership Start" value={form.membershipStart} />
          <InfoRow label="Membership End" value={form.membershipEnd} />
          <InfoRow label="Payment Method" value={form.paymentMethod} />
          <InfoRow label="Subscription Pack" value={form.pack} />
          <InfoRow label="Personal Trainer" value={form.trainer} />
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
