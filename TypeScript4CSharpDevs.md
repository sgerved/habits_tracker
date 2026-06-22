### TypeScript Naming Conventions for C# Developers

A quick reference for common naming differences between C# and TypeScript.

---

#### Interfaces

| C# | TypeScript |
|---|---|
| `IHabitRepository` | `HabitRepository` |
| `IDisposable` | `Disposable` |

**No `I` prefix** in TypeScript. See the [official TypeScript guidelines](https://github.com/microsoft/TypeScript/wiki/Coding-guidelines#names).

---

#### Classes

Both languages use **PascalCase** — no change needed.

```ts
// ✅ Same in both
class HabitService { }
class HabitsDatabase { }
```

---

#### Interfaces & Types

Use **PascalCase**, no prefix:

```ts
// ✅ TypeScript
interface Habit { id: string; name: string; }
type HabitId = string;

// ❌ Avoid
interface IHabit { }
```

---

#### Enums

**PascalCase** for the enum name. For members, TypeScript community prefers **PascalCase** (same as C#), though `SCREAMING_SNAKE_CASE` is also seen:

```ts
// ✅ Common in TypeScript
enum HabitFrequency {
  Daily,
  Weekly,
}
```

---

#### Functions & Methods

C# uses **PascalCase** for methods. TypeScript uses **camelCase**:

```ts
// ✅ TypeScript
function getHabits() { }
const saveHabit = (habit: Habit) => { }

// ❌ C# style
function GetHabits() { }
```

---

#### Variables & Parameters

Both use **camelCase** — no change needed:

```ts
const habitName = "Exercise";
function findHabit(habitId: string) { }
```

---

#### Constants

C# often uses `SCREAMING_SNAKE_CASE` or PascalCase. TypeScript prefers **camelCase** for `const`, or `SCREAMING_SNAKE_CASE` for true module-level constants:

```ts
// ✅ Both are acceptable in TypeScript
const maxHabits = 10;
const MAX_HABITS = 10;
```

---

#### React Components (bonus — relevant to your project)

Components are **PascalCase** (like C# classes), which you're already doing correctly in `HabitScreen.tsx`:

```ts
// ✅ Correct
const HabitScreen = () => { ... }
```

---

### Quick Summary Table

| Construct | C# | TypeScript |
|---|---|---|
| Interface | `IHabit` | `Habit` |
| Class | `HabitService` | `HabitService` |
| Method/Function | `GetHabits()` | `getHabits()` |
| Variable | `habitName` | `habitName` |
| Constant | `MAX_HABITS` | `MAX_HABITS` or `maxHabits` |
| Enum | `HabitFrequency` | `HabitFrequency` |
| React Component | N/A | `HabitScreen` |

The biggest adjustments coming from C# are: **drop the `I` prefix** on interfaces, and **use camelCase for methods/functions** instead of PascalCase.