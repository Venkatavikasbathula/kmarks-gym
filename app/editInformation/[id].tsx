import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { supabase } from '../../lib/supabase';

const { height } = Dimensions.get('window');

const FloatingInput = ({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const showLabel = isFocused || value !== '';

  return (
    <View style={styles.inputContainer}>
      {showLabel && <Text style={styles.floatingLabel}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholder={showLabel ? '' : label}
        placeholderTextColor="#aaa"
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          multiline && { height: 100 },
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        multiline={multiline}
      />
    </View>
  );
};

const Dropdown = ({ label, value, options, onSelect }) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.inputContainer}>
      {value !== '' && <Text style={styles.floatingLabel}>{label}</Text>}
      <TouchableOpacity
        onPress={() => setVisible(true)}
        style={styles.dropdownField}
        activeOpacity={0.8}
      >
        <Text style={value ? styles.dropdownText : styles.dropdownPlaceholder}>
          {value || label}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#aaa" />
      </TouchableOpacity>

      <Modal
        transparent
        animationType="fade"
        visible={visible}
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.modalItem}
                  onPress={() => {
                    onSelect(item);
                    setVisible(false);
                  }}
                >
                  <Text style={styles.modalText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default function EditClientForm() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [form, setForm] = useState({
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

  const [trainerList, setTrainerList] = useState([]);

  useEffect(() => {
    const fetchClient = async () => {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching client:', error);
        return;
      }

      setForm({
        name: data.name || '',
        phone: data.mobile_number || '',
        dob: data.date_of_birth || '', // ✅ Date of Birth
        diet: data.diet_type || '',
        lactose: data.lactose_tolerance || false,
        height: data.height?.toString() || '',
        weight: data.weight?.toString() || '',
        health: data.health_conditions || '',
        paymentMethod: data.payment_mode || '',
        pack: data.subscription_type || '',
        trainer: data.personal_trainer_id || '',
      });
    };

    const fetchTrainers = async () => {
      const { data, error } = await supabase.from('trainers').select('id, name');
      if (!error && data) {
        setTrainerList(data);
      }
    };

    if (id) {
      fetchClient();
      fetchTrainers();
    }
  }, [id]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isValidDate = (dateStr) => {
    return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
  };

  const handleUpdate = async () => {
    if (!form.dob.trim()) {
      alert('Date of Birth is required.');
      return;
    }
    if (!isValidDate(form.dob.trim())) {
      alert('DOB must be in YYYY-MM-DD format.');
      return;
    }

    try {
      const updates = {
        name: form.name.trim(),
        mobile_number: form.phone.trim(),
        date_of_birth: form.dob.trim(), // ✅ Save DOB
        diet_type: form.diet,
        lactose_tolerance: form.lactose,
        height: Number(form.height),
        weight: Number(form.weight),
        health_conditions: form.health || null,
        payment_mode: form.paymentMethod.toLowerCase(),
        subscription_type: form.pack,
        personal_trainer_id: form.trainer || null,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('clients')
        .update(updates)
        .eq('id', id);

      if (error) throw error;

      alert('Information Updated Successfully!');
      router.back();
    } catch (error) {
      console.error('Update failed:', error);
      alert('Update failed: ' + error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.form}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </Pressable>
          <Text style={styles.headerText}>Edit Client Info</Text>
          <View style={{ width: 26 }} />
        </View>

        <FloatingInput label="Full Name" value={form.name} onChangeText={(t) => handleChange('name', t)} />
        <FloatingInput label="Mobile Number" value={form.phone} keyboardType="phone-pad" onChangeText={(t) => handleChange('phone', t)} />
        <FloatingInput label="Date of Birth (YYYY-MM-DD)" value={form.dob} keyboardType="default" onChangeText={(t) => handleChange('dob', t)} />

        <Dropdown label="Diet Type" value={form.diet} options={['Vegan', 'Non-Vegan']} onSelect={(val) => handleChange('diet', val)} />

        <View style={styles.switchWrapper}>
          <Text style={styles.switchLabel}>Lactose Tolerant</Text>
          <TouchableOpacity onPress={() => handleChange('lactose', !form.lactose)}>
            <Text style={{ color: '#fff' }}>{form.lactose ? 'Yes' : 'No'}</Text>
          </TouchableOpacity>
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
          onSelect={(name) => {
            const found = trainerList.find((t) => t.name === name);
            if (found) handleChange('trainer', found.id);
          }}
        />

        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  form: { padding: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '600' },
  inputContainer: { marginBottom: 20 },
  floatingLabel: { position: 'absolute', top: -10, left: 14, backgroundColor: '#000', color: '#ffcc00', paddingHorizontal: 4, fontSize: 13, zIndex: 10 },
  input: { backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: 14, padding: 14, fontSize: 16, color: '#fff', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  inputFocused: { borderColor: '#ffcc00' },
  dropdownField: { backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dropdownText: { color: '#fff', fontSize: 16 },
  dropdownPlaceholder: { color: '#aaa', fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#111', borderRadius: 12, padding: 10, width: '60%', maxHeight: '40%' },
  modalItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  modalText: { color: '#fff', fontSize: 16 },
  switchWrapper: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  switchLabel: { color: '#aaa', fontSize: 16 },
  button: { backgroundColor: '#ffcc00', padding: 14, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#000', fontSize: 17, fontWeight: '600' },
});


