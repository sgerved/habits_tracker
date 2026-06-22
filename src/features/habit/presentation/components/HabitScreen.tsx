import { Habit } from "../../domain/Habit.ts";
import { View, Text, StyleSheet } from "react-native";

const HabitScreen = () => {
  return(
    <View style={styles.container}>
      <Text>HabitHome</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default HabitScreen;