import { Habit } from './Habit.ts';

export interface HabitRepository {
  getHabits: () => Promise<Habit[]>;
  getAllHabits: () => Promise<Habit[]>;
  saveHabit: (habit: Habit) => Promise<void>;
}