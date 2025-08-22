import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

interface FloatingInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'numeric' | 'phone-pad' | 'email-address';
}

export const FloatingInput: React.FC<FloatingInputProps> = ({ label, value, onChangeText, keyboardType = 'default' }) => {
  const [isFocused, setIsFocused] = useState(false);
  const showLabel = isFocused || value !== '';

  return (
    <View style={styles.inputContainer}>
      {showLabel && <Text style={styles.floatingLabel}>{label}</Text>}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={showLabel ? '' : label}
        placeholderTextColor="#aaa"
        style={[styles.input, isFocused && styles.inputFocused]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        keyboardType={keyboardType}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: { marginBottom: 24 },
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
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  inputFocused: { borderColor: '#ffcc00' },
});
