import { HabitRepository } from '../domain/HabitRepository.ts';
import { Habit } from '../domain/Habit.ts';

export class HabitsDatabase implements HabitRepository {
  getAllHabits(): Promise<Habit[]> {
    return Promise.resolve([]);
  }

  getHabits(): Promise<Habit[]> {
    return Promise.resolve([]);
  }

  saveHabit(habit: Habit): Promise<void> {
    return Promise.resolve(undefined);
  }

}