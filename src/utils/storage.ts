import AsyncStorage from "@react-native-async-storage/async-storage";
import { DayRecord, Settings } from "../types";

const RECORDS_KEY = "workometer_records";
const SETTINGS_KEY = "workometer_settings";

export const defaultSettings: Settings = {
  hourlyRate: 7,
  currency: "€",
  isDarkMode: false,
};

// Records
export const saveRecords = async (records: DayRecord[]): Promise<void> => {
  await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(records));
};

export const loadRecords = async (): Promise<DayRecord[]> => {
  const data = await AsyncStorage.getItem(RECORDS_KEY);
  return data ? JSON.parse(data) : [];
};

// Settings
export const saveSettings = async (settings: Settings): Promise<void> => {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const loadSettings = async (): Promise<Settings> => {
  const data = await AsyncStorage.getItem(SETTINGS_KEY);
  return data ? { ...defaultSettings, ...JSON.parse(data) } : defaultSettings;
};

// Export all data
export const exportAllData = async (): Promise<string> => {
  const records = await loadRecords();
  const settings = await loadSettings();
  return JSON.stringify(
    {
      records,
      settings,
      exportDate: new Date().toISOString(),
      version: "1.0",
    },
    null,
    2
  );
};

// Import data
export const importAllData = async (jsonString: string): Promise<boolean> => {
  try {
    const data = JSON.parse(jsonString);
    if (data.records) await saveRecords(data.records);
    if (data.settings) await saveSettings(data.settings);
    return true;
  } catch {
    return false;
  }
};
