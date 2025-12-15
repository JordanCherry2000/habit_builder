// app/create.jsx 

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { router } from 'expo-router';
import { addHabit } from '../src/redux/habitsSlice.js'; // Import the action

export default function CreateHabitScreen() {
  const dispatch = useDispatch();
  
  // State to hold the form data
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [type, setType] = useState('ACTION'); // Default to ACTION
  const [category, setCategory] = useState('HEALTH'); 
  
  const handleSaveHabit = () => {
    if (!name || !goal) {
        alert("Please enter a name and goal.");
        return;
    }

    const newHabit = {
        name,
        goal: parseInt(goal),
        type,
        category,
        dailyDS: type === 'RESTRAINT' ? 25 : 10, // Higher DS for restraint
    };

    dispatch(addHabit(newHabit));
    router.back(); // Go back to the main HabitTodayScreen (index.jsx)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Define Your New Discipline</Text>

      {/* 1. Habit Name */}
      <TextInput
        style={styles.input}
        placeholder="Habit Name (e.g., Meditate, No Sugar)"
        value={name}
        onChangeText={setName}
      />

      {/* 2. Goal / Duration */}
      <TextInput
        style={styles.input}
        placeholder="Goal (e.g., 20 minutes, 1 session)"
        keyboardType="numeric"
        value={goal}
        onChangeText={setGoal}
      />

      {/* 3. Habit Type: ACTION vs. RESTRAINT (The core logic driver) */}
      <Text style={styles.label}>Habit Type:</Text>
      <View style={styles.typeSelector}>
        <TouchableOpacity 
          style={[styles.typeButton, type === 'ACTION' && styles.selectedType]} 
          onPress={() => setType('ACTION')}>
          <Text>Action (Do)</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.typeButton, type === 'RESTRAINT' && styles.selectedType]} 
          onPress={() => setType('RESTRAINT')}>
          <Text>Restraint (Don't Do)</Text>
        </TouchableOpacity>
      </View>
      
      {/* 4. Category Selector (Simplified for MVP) */}
      <Text style={styles.label}>Category (Affects Branch):</Text>
      <TextInput
        style={styles.input}
        placeholder="Category (e.g., HEALTH, FINANCE)"
        value={category}
        onChangeText={setCategory}
      />

      <Button title="Establish Habit" onPress={handleSaveHabit} />
    </View>
  );
}

const styles = StyleSheet.create({
    container: { padding: 20, flex: 1, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    label: { fontSize: 16, marginTop: 15, marginBottom: 5 },
    input: { height: 40, borderColor: '#ccc', borderWidth: 1, padding: 10, marginBottom: 10 },
    typeSelector: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
    typeButton: { padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, flex: 1, marginHorizontal: 5, alignItems: 'center' },
    selectedType: { backgroundColor: '#e0f7fa', borderColor: '#00bcd4' }
});