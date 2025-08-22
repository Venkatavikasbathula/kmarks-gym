import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { height} = Dimensions.get('window');

export default function ViewClientInfo() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const client = params.client ? JSON.parse(params.client as string) : {};

  const form = {
    name: client?.name || 'John Doe',
    phone: client?.phone || '9876543210',
    paymentPaid: client?.paymentPaid || '₹2000',
    paymentPending: client?.paymentPending || '₹1000',
    paymentDate: client?.paymentDate || '2025-06-25',
    paymentMethod: client?.paymentMethod || 'Online',
    pack: client?.pack || '3 Months',
    trainer: client?.trainer || 'Trainer A',
  };

  const renderField = (label: string, value: string, color?: string) => (
    <View style={styles.inputContainer}>
      <Text style={styles.floatingLabel}>{label}</Text>
      <View style={styles.input}>
        <Text style={[styles.inputText, color ? { color } : {}]}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.androidWrapper}>
        <LinearGradient
          colors={[
            'rgba(255, 0, 0, 0.15)',
            'rgba(255, 0, 0, 0.1)',
            'rgba(255, 0, 0, 0.05)',
            'rgba(255, 0, 0, 0.02)',
            'transparent']}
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
          <Text style={styles.headerText}>Get Information!</Text>
          <View style={{ width: 26 }} />
        </View>

        <View style={styles.avatarSection}>
          <Ionicons name="person-circle-outline" size={72} color="#ffb300" />
          <Text style={styles.personName}>{form.name}</Text>
        </View>

        <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
          {renderField("Full Name", form.name)}
          {renderField("Mobile Number", form.phone)}
          {renderField("Payment Paid", form.paymentPaid, "green")}
          {renderField("Payment Pending", form.paymentPending, "red")}
          {renderField("Payment Date", form.paymentDate)}
          {renderField("Payment Method", form.paymentMethod)}
          {renderField("Subscription Pack", form.pack)}
          {renderField("Personal Trainer", form.trainer)}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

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
  backButton: {
    padding: 5,
  },
  backButtonHover: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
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
  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  inputText: {
    fontSize: 16,
    color: '#fff',
  },
});