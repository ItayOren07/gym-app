import AsyncStorage from '@react-native-async-storage/async-storage';
import yaml from 'js-yaml';
import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

const YAML_KEY = 'progress_yaml';
const DEFAULT_PROGRAM_YAML = `pecs:
  weight: 15
  reps: 10
  sets: 3
  time: 120
  comments: ""
back:
  weight: 10
  reps: 10
  sets: 3
  time: 120
  comments: ""
legs:
  weight: 27.5
  reps: 12
  sets: 3
  time: 120
  comments: ""
sholders:
  weight: 6
  reps: 10
  sets: 3
  time: 60
  comments: ""
biceps:
  weight: 4
  reps: 10
  sets: 3
  time: 60
  comments: ""
triceps:
  weight: 6.25
  reps: 10
  sets: 3
  time: 60
  comments: ""
`;
  // abs:
  // weight: .25
  // reps: 10
  // sets: 3
  // time: 60
  // comments: ""

type ExerciseMap = Record<string, { reps: number, time: number, weight: number, sets: number, comments: string }>;

async function writeYamlStorage<T>(data: T): Promise<void> {
  const yamlString = yaml.dump(data);
  await AsyncStorage.setItem(YAML_KEY, yamlString);
}

export async function readYamlStorage(): Promise<ExerciseMap | null> {
  const yamlString = await AsyncStorage.getItem(YAML_KEY);
  if (!yamlString) return null;
  return yaml.load(yamlString) as ExerciseMap;
}

export async function compleatedSet(exName: string) {
    let data: ExerciseMap | null = await readYamlStorage();
    if (data === null) {
        return;
    }
    data[exName].sets = Math.max(0,data[exName].sets - 1);
    await writeYamlStorage(data);
}

export async function newExecrise() {
    const parsed = yaml.load(DEFAULT_PROGRAM_YAML) as ExerciseMap;
    await writeYamlStorage(parsed);
}

export async function resetExecrise() {
    const yamlText = {};
    writeYamlStorage(yamlText);
}

export default { newExecrise, resetExecrise, compleatedSet, readYamlStorage };
export type {ExerciseMap};
