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
import { supabase } from '../lib/supabase';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const { height } = Dimensions.get('window');

export default function TrainerRegistration() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: '',
    contact: '',
    qualification: '',
    specialization: '',
    joinDate: '',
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

  const handleSubmit = async () => {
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

    try {
      const insertData: any = {
        name: form.name,
        contact: form.contact,
        qualification: form.qualification,
        joining_date: form.joinDate,
      };

      const { data, error } = await supabase.from('trainers').insert([insertData]);
      if (error) throw error;

      alert('Trainer Registered Successfully!');
      router.back();
    } catch (err: any) {
      console.error('Registration failed:', err.message);
      alert('Failed to register trainer: ' + err.message);
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <View style={globalStyles.androidWrapper}>
        <LinearGradient
          colors={[
            'rgba(232, 6, 6, 0.15)',
            'rgba(169, 27, 27, 0.1)',
            'rgba(255, 0, 0, 0.05)',
            'transparent',
          ]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={[globalStyles.rightShadow, localStyles.rightShadowOverride]}
        />

        <View style={globalStyles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={globalStyles.headerText}>Trainer Registration</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={localStyles.form}>
          <TextInput
            value={form.name}
            onChangeText={(t) => handleChange('name', t)}
            placeholder="Name"
            placeholderTextColor="#aaa"
            style={[globalStyles.input, errors.name ? globalStyles.errorBorder : null]}
          />
          {errors.name ? <Text style={globalStyles.errorText}>{errors.name}</Text> : null}

          <TextInput
            value={form.contact}
            onChangeText={(t) => handleChange('contact', t)}
            placeholder="Contact"
            keyboardType="phone-pad"
            placeholderTextColor="#aaa"
            style={[globalStyles.input, errors.contact ? globalStyles.errorBorder : null]}
          />
          {errors.contact ? <Text style={globalStyles.errorText}>{errors.contact}</Text> : null}

          <TextInput
            value={form.qualification}
            onChangeText={(t) => handleChange('qualification', t)}
            placeholder="Qualification"
            placeholderTextColor="#aaa"
            style={[globalStyles.input, errors.qualification ? globalStyles.errorBorder : null]}
          />
          {errors.qualification ? (
            <Text style={globalStyles.errorText}>{errors.qualification}</Text>
          ) : null}

          <TextInput
            value={form.specialization}
            onChangeText={(t) => handleChange('specialization', t)}
            placeholder="Specialization"
            placeholderTextColor="#aaa"
            style={globalStyles.input}
          />

          <TextInput
            value={form.joinDate}
            onChangeText={(t) => handleChange('joinDate', t)}
            placeholder="Join Date (YYYY-MM-DD)"
            placeholderTextColor="#aaa"
            style={[globalStyles.input, errors.joinDate ? globalStyles.errorBorder : null]}
          />
          {errors.joinDate ? <Text style={globalStyles.errorText}>{errors.joinDate}</Text> : null}

          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              globalStyles.button,
              pressed && globalStyles.buttonPressed,
            ]}
          >
            <Text style={globalStyles.buttonText}>Register Trainer</Text>
          </Pressable>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  rightShadowOverride: {
    top: height * 0.15,
    width: 220,
    height: height * 0.7,
    opacity: 3.55,
  },
  form: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 60,
    alignItems: 'center',
  },
});