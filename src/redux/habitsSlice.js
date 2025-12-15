// src/redux/habitsSlice.js

import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  // Core State
  habits: [],                // Array of habit objects
  disciplineScore: 0,        // The total DS that grows the Discipline Branch
  restDayTokens: 3,          // Monetization Hook
  
  // History is simplified for the MVP
  completions: [],           // [{ habitId, date, dsGained }]
};

// --- REDUCERS (State Changes) ---
const habitsSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    // 1. Core Logic: Completing a Habit
    completeHabit: (state, action) => {
      const { habitId, date, bonusDS = 0 } = action.payload;
      const habit = state.habits.find(h => h.id === habitId);
      if (!habit) return;

      const dsGain = habit.dailyDS + bonusDS;
      state.disciplineScore += dsGain;

      // Ensure a habit isn't completed twice today in the history
      const TODAY = new Date().toISOString().slice(0, 10);
      if (!state.completions.some(c => c.habitId === habitId && c.date === TODAY)) {
          state.completions.push({ habitId, date, dsGained: dsGain });
      }
    },

    // 2. Core Logic: Apply Decay (Needs to be called once per day by the app)
    applyDailyDecay: (state) => {
      const MISSED_HABIT_PENALTY = 15; // -15 DS for each missed habit
      
      // In a real app, complex logic here determines which habits were missed yesterday.
      // For MVP simplicity, this function should be refined later.
      
      // Assume a fixed decay penalty for all current habits for now (placeholder):
      const totalDecay = state.habits.length * MISSED_HABIT_PENALTY; 
      state.disciplineScore = Math.max(0, state.disciplineScore - totalDecay);
    },

    // 3. Core Logic: Rest Day Token Usage
    useRestDayToken: (state) => {
      if (state.restDayTokens > 0) {
        state.restDayTokens -= 1;
        // No DS change, successfully maintained Momentum without penalty
      }
    },
    
    // 4. Habit Management (for CreateHabitScreen)
    addHabit: (state, action) => {
      // Add habit with a unique ID and a default DS value
      state.habits.push({ 
        id: Date.now().toString(), // Simple unique ID for MVP
        dailyDS: 10,
        ...action.payload 
      });
    },

    // ... other reducers (for loading from storage, editing, etc.)
  },
});

export const { 
    completeHabit, 
    applyDailyDecay, 
    useRestDayToken, 
    addHabit 
} = habitsSlice.actions;

// --- SELECTORS (Data Retrieval) ---

export const selectHabitsForToday = createSelector(
  [(state) => state.habits.habits, (state) => state.habits.completions],
  (allHabits, allCompletions) => {
    // This needs to be robust, but for MVP, we check today's date
    const TODAY = new Date().toISOString().slice(0, 10);
    const completedIds = allCompletions
      .filter(c => c.date === TODAY)
      .map(c => c.habitId);
    
    // Return all habits with a flag indicating if they are done today
    return allHabits.map(habit => ({
      ...habit,
      isCompleted: completedIds.includes(habit.id),
    }));
  }
);

export default habitsSlice.reducer;