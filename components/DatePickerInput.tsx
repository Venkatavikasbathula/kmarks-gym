import React, { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

interface DatePickerInputProps {
  label: string;
  value: Date | null;
  onChange: (date: Date) => void;
}

export const DatePickerInput: React.FC<DatePickerInputProps> = ({ label, value, onChange }) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Pressable style={styles.field} onPress={() => setVisible(true)}>
        <Text style={value ? styles.text : styles.placeholder}>
          {value ? value.toDateString() : label}
        </Text>
      </Pressable>
      <DateTimePickerModal
        isVisible={visible}
        mode="date"
        onConfirm={(date) => {
          onChange(date);
          setVisible(false);
        }}
        onCancel={() => setVisible(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  field: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: 24,
  },
  text: { color: '#fff', fontSize: 16 },
  placeholder: { color: '#aaa', fontSize: 16 },
});
