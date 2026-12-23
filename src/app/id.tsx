import { Text, View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import TimerScreen from "./timer";
import { useState } from "react";

export default function Test() {
    const {name, reps, weight, sets, comments, time} = useLocalSearchParams();
    const [remainingSets, setRemainingSets] = useState<number>(Number(sets));
    return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.exerciseTitle}>{name ?? "none"}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>SETS LEFT</Text>
              <Text style={styles.statValue}>{remainingSets}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>REPS</Text>
              <Text style={styles.statValue}>{reps ?? "none"}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>WEIGHT</Text>
              <Text style={styles.statValue}>{weight ?? "none"} kg</Text>
            </View>
          </View>
        </View>

        <View style={styles.notesCard}>
          <Text style={styles.notesLabel}>COMMENTS</Text>
          <Text style={styles.notesText}>{comments || "none"}</Text>
        </View>

        <TimerScreen
          time={Number(time)}
          setRemainingSets={setRemainingSets}
          name={String(name)}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0b1120",
  },
  container: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: 18,
    gap: 14,
  },
  headerCard: {
    backgroundColor: "#111827",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1f2937",
    padding: 20,
    gap: 16,
  },
  exerciseTitle: {
    color: "#f8fafc",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#0b1120",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#1e293b",
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: "center",
    gap: 4,
  },
  statLabel: {
    color: "#94a3b8",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  statValue: {
    color: "#f8fafc",
    fontSize: 20,
    fontWeight: "800",
  },
  notesCard: {
    backgroundColor: "#111827",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1f2937",
    padding: 16,
    gap: 6,
  },
  notesLabel: {
    color: "#94a3b8",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  notesText: {
    color: "#e2e8f0",
    fontSize: 15,
    lineHeight: 22,
  },
});
//TODO: have the state thing and the skip thing and the done thing and the disabled thing and then let it do the frontend
