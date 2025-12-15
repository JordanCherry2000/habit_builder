// app/index.jsx (Habit Today Screen - Functionality Check)

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';
// ⚠️ Ensure this path is correct:
import { useSelector, useDispatch } from 'react-redux'; 
import { router } from 'expo-router'; 
import { selectHabitsForToday, completeHabit } from '../src/redux/habitsSlice';


// Placeholder components are fine, but let's simplify the main logic
export default function HabitTodayScreen() {
    const dispatch = useDispatch();
    
    // Check 1: Does Redux work? If this line throws an error, the screen goes blank.
    const dsScore = useSelector(state => state.habits.disciplineScore); 
    
    // Check 2: Does the custom selector work?
    const habits = useSelector(selectHabitsForToday);

    const navigateToCreateHabit = () => {
        router.push('/create'); 
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Discipline Tracker MVP</Text>
            
            {/* If this displays '0', Redux is connected! */}
            <Text style={styles.scoreText}>DS Score: {dsScore}</Text>

            <Button title="Go to Create Habit" onPress={navigateToCreateHabit} />
            
            {/* Simple list view */}
            <FlatList
                data={habits}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <View style={styles.habitItem}>
                        <Text>{item.name} ({item.dailyDS} DS)</Text>
                        <Button 
                            title="Complete" 
                            onPress={() => dispatch(completeHabit({ habitId: item.id, date: new Date().toISOString().slice(0, 10) }))}
                        />
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.emptyText}>No habits found. Add one!</Text>}
            />
            
            {/* Check 3: The Floating Action Button (FAB) from before */}
            <TouchableOpacity style={styles.addButton} onPress={navigateToCreateHabit}>
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    scoreText: { fontSize: 20, color: '#4CAF50', marginBottom: 20 },
    habitItem: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: 10, 
        backgroundColor: 'white', 
        marginBottom: 8, 
        borderRadius: 5 
    },
    emptyText: { textAlign: 'center', color: '#777', padding: 20 },
    addButton: {
        position: 'absolute',
        bottom: 40,
        right: 30,
        backgroundColor: '#00bcd4',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    addButtonText: {
        color: 'white',
        fontSize: 30,
        lineHeight: 32,
    },
});