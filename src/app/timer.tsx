import { useEffect, useState, Dispatch, SetStateAction } from "react";
import { View, StyleSheet, Pressable, Vibration, Platform, Text } from "react-native";
import { useAudioPlayer, setAudioModeAsync } from "expo-audio";
import { compleatedSet } from "./yaml";

const almostDoneSound = require("../../assets/mixkit-positive-notification-951.wav");
const finishSound = require("../../assets/mixkit-software-interface-back-2575.wav");

export default function TimerScreen(props: {time: number,  setRemainingSets: Dispatch<SetStateAction<number>>,
name: string}) {
  const [secondsLeft, setSecondsLeft] = useState(props.time);
  const [isRunning, setIsRunning] = useState(false);
  const almostDonePlayer = useAudioPlayer(almostDoneSound);
  const finishPlayer = useAudioPlayer(finishSound);
  const [endTime, setEndTime] = useState<number>(0);

  // this is for the player to work
  useEffect(() => {
      setAudioModeAsync({playsInSilentMode : true}).catch(() => {});
  }), []

  // 1. Wait 1000ms per tick, and only restart when isRunning changes
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft(Math.max(0, Math.floor((endTime - Date.now())/1000)));
    }, 50);

    return () => clearInterval(interval);
  }, [isRunning]);

  // 2. Check for finish only when secondsLeft or isRunning changes
  useEffect(() => {
    if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      if (Platform.OS !== "web") {
        Vibration.vibrate([0, 500, 200, 500]);
      }
      // add sound here
        try {
            finishPlayer.seekTo(0);
            finishPlayer.play();
        } catch {
            
        }
    }
      else if (secondsLeft === 10 && isRunning) {
      if (Platform.OS !== "web") {
        Vibration.vibrate([0, 500]);
      }
      // add sound here
        try {
            almostDonePlayer.seekTo(0);
            almostDonePlayer.play();
        } catch {
            
        }
    }
  }, [secondsLeft, isRunning]);

  // 3. Actually update state with setIsRunning
  const toggleTimer = () => {
    if (!isRunning) {
        // set the remaining set to less then one
        props.setRemainingSets((sets) => Math.max(0, sets - 1));
        // drops one set from the sets count
        compleatedSet(props.name);
        // sets the end time to now plus the time
        setEndTime(Date.now() + props.time * 1000);
    }
    else {
        setSecondsLeft(props.time);
    }
    setIsRunning((prev) => !prev);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

return (
    <View style={styles.container}>
      <Text style={styles.statusText}>{isRunning ? "RESTING" : "READY"}</Text>

      <View style={styles.timerRing}>
        <Text style={styles.timerText}>
          {minutes}:{seconds}
        </Text>
      </View>

      <View style={styles.controlsRow}>
        <Pressable
          onPress={toggleTimer}
          style={({ pressed }) => [
            styles.mainBtn,
            isRunning ? styles.pauseBtn : styles.startBtn,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.btnText}>{isRunning ? "Skip" : "Start Rest"}</Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#111827",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#1f2937",
    paddingVertical: 28,
    paddingHorizontal: 20,
    gap: 20,
  },
  statusText: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
  timerRing: {
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: "#0b1120",
    borderWidth: 3,
    borderColor: "#334155",
    alignItems: "center",
    justifyContent: "center",
  },
  timerText: {
    fontSize: 52,
    fontWeight: "800",
    color: "#f8fafc",
    fontVariant: ["tabular-nums"],
  },
  controlsRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
  },
  mainBtn: {
    minWidth: 180,
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: "center",
  },
  startBtn: {
    backgroundColor: "#10b981",
  },
  pauseBtn: {
    backgroundColor: "#f59e0b",
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  btnText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "700",
  },
});

