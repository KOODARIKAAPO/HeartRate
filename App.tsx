import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [ageInput, setAgeInput] = useState('');

  const age = useMemo(() => {
    const trimmed = ageInput.trim();
    if (!/^\d+$/.test(trimmed)) {
      return null;
    }

    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }, [ageInput]);

  const lowerLimit = age === null ? 0 : (220 - age) * 0.65;
  const upperLimit = age === null ? 0 : (220 - age) * 0.85;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits</Text>
      <TextInput
        style={styles.input}
        value={ageInput}
        onChangeText={setAgeInput}
        keyboardType="number-pad"
        placeholder="Enter age"
        placeholderTextColor="#cccccc"
      />
      <Text style={styles.result}>Lower: {lowerLimit.toFixed(1)}</Text>
      <Text style={styles.result}>Upper: {upperLimit.toFixed(1)}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#330000',
  },
  title: {
    fontSize: 32,
    marginBottom: 16,
    color: '#ffffff',
  },
  input: {
    width: '70%',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
    color: '#ffffff',
  },
  result: {
    fontSize: 32,
    marginTop: 6,
    color: '#ffffff',
  },
});
