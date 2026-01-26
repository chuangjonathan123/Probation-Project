import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface LogEntry {
  id: string;
  plantName: string;
  date: string;
  notes: string;
}

export default function PlantLogScreen() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [plantName, setPlantName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const data = await AsyncStorage.getItem('plantLogs');
      if (data) setLogs(JSON.parse(data));
    } catch (error) {
      console.error('Error loading logs:', error);
    }
  };

  const saveLogs = async (newLogs: LogEntry[]) => {
    try {
      await AsyncStorage.setItem('plantLogs', JSON.stringify(newLogs));
      setLogs(newLogs);
    } catch (error) {
      console.error('Error saving logs:', error);
    }
  };

  const addLog = () => {
    if (!plantName.trim()) return;
    const newLog: LogEntry = {
      id: Date.now().toString(),
      plantName,
      date: new Date().toLocaleDateString(),
      notes,
    };
    saveLogs([newLog, ...logs]);
    setPlantName('');
    setNotes('');
  };

  const deleteLog = (id: string) => {
    saveLogs(logs.filter((log) => log.id !== id));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ThemedText type="title" style={styles.title}>Plant Log</ThemedText>

      <ThemedView style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Plant name"
          value={plantName}
          onChangeText={setPlantName}
          placeholderTextColor="#999"
        />
        <TextInput
          style={[styles.input, styles.notesInput]}
          placeholder="Notes (watering, care, etc)"
          value={notes}
          onChangeText={setNotes}
          placeholderTextColor="#999"
          multiline
        />
        <TouchableOpacity style={styles.button} onPress={addLog}>
          <ThemedText style={styles.buttonText}>Log Entry</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {logs.length === 0 ? (
        <ThemedText style={styles.empty}>No logs yet. Start tracking!</ThemedText>
      ) : (
        <FlatList
          scrollEnabled={false}
          data={logs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ThemedView style={styles.logCard}>
              <ThemedText type="subtitle">{item.plantName}</ThemedText>
              <ThemedText style={styles.date}>{item.date}</ThemedText>
              {item.notes ? <ThemedText style={styles.notes}>{item.notes}</ThemedText> : null}
              <TouchableOpacity onPress={() => deleteLog(item.id)}>
                <ThemedText style={styles.deleteText}>Delete</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          )}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 16 },
  title: { textAlign: 'center', fontSize: 28, marginTop: 16 },
  form: { gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    color: '#000',
  },
  notesInput: { height: 80, textAlignVertical: 'top' },
  button: { backgroundColor: '#2196F3', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 32, color: '#999' },
  logCard: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#e0e0e0', marginBottom: 8 },
  date: { color: '#666', fontSize: 12, marginTop: 4 },
  notes: { color: '#555', fontSize: 13, marginTop: 6 },
  deleteText: { color: '#ff6b6b', marginTop: 8, fontWeight: 'bold' },
});
