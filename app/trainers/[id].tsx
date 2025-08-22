import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const { height } = Dimensions.get('window');

export default function EditTrainerForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: 'John Doe',
    contact: '9876543210',
    qualification: 'Certified Personal Trainer',
    specialization: 'Weight Training',
    joinDate: '2023-05-01',
  });

  const [errors, setErrors] = useState({
    name: '',
    contact: '',
    qualification: '',
    joinDate: '',
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validatePhoneNumber = (num: string): boolean => {
    const pattern = /^(?!.*(\d)\1{9})([6-9]\d{9})$/;
    return pattern.test(num);
  };

  const validateDate = (dateStr: string) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateStr)) return false;
    const date = new Date(dateStr);
    return !isNaN(date.getTime());
  };

  const handleSubmit = () => {
    let valid = true;
    const newErrors = { name: '', contact: '', qualification: '', joinDate: '' };

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }

    if (!form.contact.trim()) {
      newErrors.contact = 'Contact number is required';
      valid = false;
    } else if (!validatePhoneNumber(form.contact)) {
      newErrors.contact = 'Enter a valid 10-digit Indian mobile number';
      valid = false;
    }

    if (!form.qualification.trim()) {
      newErrors.qualification = 'Qualification is required';
      valid = false;
    }

    if (!form.joinDate.trim()) {
      newErrors.joinDate = 'Join Date is required';
      valid = false;
    } else if (!validateDate(form.joinDate)) {
      newErrors.joinDate = 'Date format must be YYYY-MM-DD';
      valid = false;
    }

    setErrors(newErrors);
    if (!valid) return;

    alert('Trainer Information Updated Successfully!');
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.androidWrapper}>
        <LinearGradient
          colors={[
            'rgba(232, 6, 6, 0.15)',
            'rgba(169, 27, 27, 0.1)',
            'rgba(255, 0, 0, 0.05)',
            'transparent',
          ]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={styles.rightShadow}
        />

        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={styles.headerText}>Edit Trainer Info</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={styles.form}>
          <TextInput
            value={form.name}
            onChangeText={(t) => handleChange('name', t)}
            placeholder="Name"
            placeholderTextColor="#aaa"
            style={[styles.input, errors.name ? styles.errorBorder : null]}
          />
          {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}

          <TextInput
            value={form.contact}
            onChangeText={(t) => handleChange('contact', t)}
            placeholder="Contact"
            keyboardType="phone-pad"
            placeholderTextColor="#aaa"
            style={[styles.input, errors.contact ? styles.errorBorder : null]}
          />
          {errors.contact ? <Text style={styles.errorText}>{errors.contact}</Text> : null}

          <TextInput
            value={form.qualification}
            onChangeText={(t) => handleChange('qualification', t)}
            placeholder="Qualification"
            placeholderTextColor="#aaa"
            style={[styles.input, errors.qualification ? styles.errorBorder : null]}
          />
          {errors.qualification ? <Text style={styles.errorText}>{errors.qualification}</Text> : null}

          <TextInput
            value={form.specialization}
            onChangeText={(t) => handleChange('specialization', t)}
            placeholder="Specialization"
            placeholderTextColor="#aaa"
            style={styles.input}
          />

          <TextInput
            value={form.joinDate}
            onChangeText={(t) => handleChange('joinDate', t)}
            placeholder="Join Date (YYYY-MM-DD)"
            placeholderTextColor="#aaa"
            style={[styles.input, errors.joinDate ? styles.errorBorder : null]}
          />
          {errors.joinDate ? <Text style={styles.errorText}>{errors.joinDate}</Text> : null}

          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Update Trainer</Text>
          </Pressable>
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
    opacity: 3.55,
    zIndex: 0,
  },
  header: {
    height: height * 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    zIndex: 1,
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  form: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 60,
    alignItems: 'center',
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
    marginBottom: 10,
  },
  errorBorder: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  button: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.03)',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff',
    marginTop: 10,
  },
  buttonPressed: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    transform: [{ scale: 0.97 }],
    borderColor: '#ffcc00',
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
