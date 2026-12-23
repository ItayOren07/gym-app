import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { Text, View, ScrollView, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { newExecrise, readYamlStorage, resetExecrise} from "./yaml";
import type { ExerciseMap } from "./yaml";

export default function Index() {
    const router = useRouter();
    // this variable holds the progress yaml
  const [progressYaml, setProgressYaml] = useState<ExerciseMap | null>(null);
  // this variable is to reset the pane when switching it.
  const [ change, setChange ] = useState<boolean>(false)
  
  // the hook for yaml query when returning to this page
  useFocusEffect(
      useCallback(() => {readYamlStorage().then((data) => {
      setProgressYaml(data ?? null);
  });
  },[ ]));
  
  // the hook to query the progress yaml in initialisation and change
  useEffect(
      () => {readYamlStorage().then((data) => {
      setProgressYaml(data ?? null);
  });
  },[ change ]);

  return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
    <ScrollView contentContainerStyle={styles.container}> 
    <View style={styles.actionsRow}>
    <Pressable onPress={() => {newExecrise(); setChange((prev) => !prev)}} 
    style={({ pressed }) => [styles.newButton, pressed && styles.pressed]}>
    <Text style={styles.newButtonText}>New</Text>
    </Pressable>
    <Pressable onPress={() => {resetExecrise(); setChange((prev) => !prev)} } 
    style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}>
        <Text style={styles.resetButtonText}>Reset</Text>
   </Pressable
   >
    </View>
    <View style={styles.list}>
      {Object.entries(progressYaml ?? {}).map(([name, entry]) => {
        const isDone = entry.sets === 0;
          return (
         <Pressable key={name}
           disabled={isDone}
    accessibilityState={{ disabled: isDone }}
    onPress={() => {
      if (isDone) return;
      router.push({
        pathname: "/id",
        params: {
          id: name,
          name,
          reps: entry.reps,
          weight: entry.weight,
          sets: entry.sets,
          comments: entry.comments,
          time: entry.time,
        },
      });
    }}
    style={({ pressed }) => [
      styles.linkItem,
      isDone && styles.linkItemDone,
      pressed && !isDone && styles.pressed,
    ]}
  > 

          <Text style={[styles.itemText, isDone && styles.zeroSetsText]}>{name}</Text>
          <Text style={[styles.setsBadge, isDone && styles.setsBadgeDone]}>
                    {entry.sets} sets </Text>
          </Pressable>
      )}
)}
      </View>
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
    paddingTop: 16,
    paddingHorizontal: 18,
    paddingBottom: 32,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  title: {
    color: "#f8fafc",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  },
  newButton: {
    flex: 1,
    height: 48,
    backgroundColor: "#3b82f6",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  newButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  resetButton: {
    height: 48,
    backgroundColor: "#1e293b",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  resetButtonText: {
    color: "#fda4af",
    fontSize: 14,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.78,
  },
  list: {
    gap: 10,
  },
  linkItem: {
    width: "100%",
    backgroundColor: "#111827",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1f2937",
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  linkItemDone: {
    backgroundColor: "#0f172a",
    borderColor: "#1e293b",
    opacity: 0.65,
  },
  itemText: {
    color: "#f1f5f9",
    fontSize: 17,
    fontWeight: "600",
    flex: 1,
    marginRight: 12,
  },
  setsBadge: {
    backgroundColor: "#1d4ed8",
    color: "#eff6ff",
    fontSize: 13,
    fontWeight: "700",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: "hidden",
  },
  setsBadgeDone: {
    backgroundColor: "#1e293b",
    color: "#94a3b8",
  },
  zeroSetsText: {
    color: "#64748b",
    textDecorationLine: "line-through",
  },
});
