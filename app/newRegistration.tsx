// NewRegistration.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  KeyboardTypeOptions,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { supabase } from '../lib/supabase';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const { height } = Dimensions.get('window');

interface FloatingInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
}

const FloatingInput: React.FC<FloatingInputProps> = ({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const showLabel = isFocused || value !== '';

  return (
    <View style={globalStyles.inputContainer}>
      {showLabel && <Text style={globalStyles.floatingLabel}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder={showLabel ? '' : label}
        placeholderTextColor="#aaa"
        style={[globalStyles.input, isFocused && globalStyles.inputFocused, multiline && { height: 100 }]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        multiline={multiline}
      />
    </View>
  );
};

interface DropdownProps {
  label: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, options, onSelect }) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={globalStyles.inputContainer}>
      {value !== '' && <Text style={globalStyles.floatingLabel}>{label}</Text>}
      <TouchableOpacity onPress={() => setVisible(true)} style={globalStyles.dropdownField} activeOpacity={0.8}>
        <Text style={value ? globalStyles.dropdownText : globalStyles.dropdownPlaceholder}>
          {value || label}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#aaa" />
      </TouchableOpacity>

      <Modal transparent animationType="fade" visible={visible} onRequestClose={() => setVisible(false)}>
        <TouchableOpacity style={globalStyles.modalOverlay} onPress={() => setVisible(false)}>
          <View style={[globalStyles.modalContent, localStyles.modalContentOverride]}> {/* Added local override */}
            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable
                  style={globalStyles.modalItem}
                  onPress={() => {
                    onSelect(item);
                    setVisible(false);
                  }}
                >
                  <Text style={globalStyles.modalText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

interface FormData {
  name: string;
  phone: string;
  dob: string;
  diet: string;
  lactose: boolean;
  height: string;
  weight: string;
  health: string;
  paymentMethod: string;
  pack: string;
  trainer: string;
}

export default function NewRegistration() {
  const router = useRouter();

  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    dob: '',
    diet: '',
    lactose: false,
    height: '',
    weight: '',
    health: '',
    paymentMethod: '',
    pack: '',
    trainer: '',
  });

  const [trainerList, setTrainerList] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    const fetchTrainers = async () => {
      const { data, error } = await supabase.from('trainers').select('id, name');
      if (error) {
        console.error('Error fetching trainers:', error.message);
      } else if (data) {
        setTrainerList(data);
      }
    };
    fetchTrainers();
  }, []);

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValidDate = (dateStr: string) => {
    return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
  };

  const validateForm = () => {
    if (!form.name.trim()) return 'Name is required.';
    if (form.name.trim().length < 3) return 'Name must be at least 3 characters.';
    if (!/^[0-9]{10}$/.test(form.phone)) return 'Mobile number must be 10 digits.';
    if (!form.dob.trim()) return 'Date of Birth is required.';
    if (!isValidDate(form.dob.trim())) return 'DOB must be in YYYY-MM-DD format.';
    if (!form.diet) return 'Please select a diet type.';
    if (!form.height || isNaN(Number(form.height))) return 'Height must be a number.';
    if (!form.weight || isNaN(Number(form.weight))) return 'Weight must be a number.';
    if (!form.paymentMethod) return 'Please select a payment method.';
    if (!form.pack) return 'Please select a subscription pack.';
    return null;
  };

  const handleSubmit = async () => {
    const errorMsg = validateForm();
    if (errorMsg) {
      alert(errorMsg);
      return;
    }

    const startDate = new Date();
    const endDate = new Date(startDate);

    switch (form.pack) {
      case '1 Month':
        endDate.setMonth(endDate.getMonth() + 1);
        break;
      case '3 Months':
        endDate.setMonth(endDate.getMonth() + 3);
        break;
      case '6 Months':
        endDate.setMonth(endDate.getMonth() + 6);
        break;
      case '1 Year':
        endDate.setFullYear(endDate.getFullYear() + 1);
        break;
    }

    try {
      const { error } = await supabase.from('clients').insert([
        {
          name: form.name.trim(),
          mobile_number: form.phone.trim(),
          date_of_birth: form.dob.trim(),
          subscription_start_date: startDate.toISOString(),
          subscription_end_date: endDate.toISOString(),
          subscription_type: form.pack,
          payment_mode: form.paymentMethod.toLowerCase(),
          diet_type: form.diet,
          height: Number(form.height),
          weight: Number(form.weight),
          lactose_tolerance: form.lactose,
          health_conditions: form.health || null,
          personal_trainer_id: form.trainer || null,
          status: 'active',
        },
      ]);

      if (error) throw error;

      alert('Registration Successful!');
      router.back();
    } catch (error: any) {
      console.error('Registration error:', error.message);
      alert('Registration failed: ' + error.message);
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <View style={globalStyles.androidWrapper}>
        <LinearGradient
          colors={['rgba(255, 0, 0, 0.15)', 'transparent']}
          style={[globalStyles.rightShadow, localStyles.rightShadowOverride]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
        />

        <View style={globalStyles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={globalStyles.headerText}>New Registration</Text>
          <View style={{ width: 26 }} />
        </View>

        <ScrollView contentContainerStyle={localStyles.form} showsVerticalScrollIndicator={false}>
          <FloatingInput label="Full Name" value={form.name} onChangeText={(t) => handleChange('name', t)} />
          <FloatingInput label="Mobile Number" value={form.phone} keyboardType="phone-pad" onChangeText={(t) => handleChange('phone', t)} />
          <FloatingInput label="Date of Birth (YYYY-MM-DD)" value={form.dob} keyboardType="numbers-and-punctuation" onChangeText={(t) => handleChange('dob', t)} />

          <Dropdown label="Diet Type" value={form.diet} options={['Vegan', 'Non-Vegan']} onSelect={(val) => handleChange('diet', val)} />

          <View style={globalStyles.switchWrapper}>
            <Text style={globalStyles.switchLabel}>Lactose Tolerant</Text>
            <Switch
              value={form.lactose}
              onValueChange={(v) => handleChange('lactose', v)}
              trackColor={{ false: '#333', true: '#ffcc00' }}
              thumbColor={form.lactose ? '#ffcc00' : '#ccc'}
            />
          </View>

          <FloatingInput label="Height (cm)" value={form.height} keyboardType="numeric" onChangeText={(t) => handleChange('height', t)} />
          <FloatingInput label="Weight (kg)" value={form.weight} keyboardType="numeric" onChangeText={(t) => handleChange('weight', t)} />
          <FloatingInput label="Health Conditions (Optional)" value={form.health} onChangeText={(t) => handleChange('health', t)} multiline />

          <Dropdown label="Payment Method" value={form.paymentMethod} options={['Offline', 'Online']} onSelect={(val) => handleChange('paymentMethod', val)} />
          <Dropdown label="Subscription Pack" value={form.pack} options={['1 Month', '3 Months', '6 Months', '1 Year']} onSelect={(val) => handleChange('pack', val)} />

          <Dropdown
            label="Personal Trainer (Optional)"
            value={trainerList.find((t) => t.id === form.trainer)?.name || ''}
            options={trainerList.map((t) => t.name)}
            onSelect={(selectedName) => {
              const selectedTrainer = trainerList.find((t) => t.name === selectedName);
              if (selectedTrainer) {
                handleChange('trainer', selectedTrainer.id);
              }
            }}
          />

          <Pressable onPress={handleSubmit} style={({ pressed }) => [globalStyles.button, pressed && globalStyles.buttonPressed]}>
            <Text style={globalStyles.buttonText}>Register</Text>
          </Pressable>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  rightShadowOverride: {
    top: height * 0.17,
    width: 200,
    height: height * 0.7,
    borderTopLeftRadius: 900, // Specific radius
    borderBottomLeftRadius: 900, // Specific radius
    overflow: 'hidden', // Specific overflow
  },
  form: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 60,
    alignItems: 'center',
  },
  modalContentOverride: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)', // Specific background opacity
    padding: 10, // Specific padding
  },
});