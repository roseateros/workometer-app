import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { DayEntryCard } from "./src/components/DayEntryCard";
import { Footer } from "./src/components/Footer";
import { Header } from "./src/components/Header";
import { SettingsModal } from "./src/components/SettingsModalNew";
import { StatsSummary } from "./src/components/StatsSummary";
import { WeekView } from "./src/components/WeekView";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import { DayRecord, Settings } from "./src/types";
import {
  getDateString,
  getNextWeek,
  getPreviousWeek,
  getTotalStats,
  getWeekData,
  getWeekDays,
  getWeekStart,
} from "./src/utils/helpers";
import {
  defaultSettings,
  loadRecords,
  loadSettings,
  saveRecords,
  saveSettings,
} from "./src/utils/storage";

function MainApp() {
  const { theme, isDark } = useTheme();
  const [records, setRecords] = useState<DayRecord[]>([]);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [selectedDate, setSelectedDate] = useState(getDateString());
  const [weekStart, setWeekStart] = useState(getWeekStart(new Date()));
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [loadedRecords, loadedSettings] = await Promise.all([
          loadRecords(),
          loadSettings(),
        ]);
        setRecords(loadedRecords);
        setSettings(loadedSettings);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Get current record for selected date
  const currentRecord = records.find((r) => r.date === selectedDate) || null;

  // Calculate stats
  const totalStats = getTotalStats(records, settings.hourlyRate);
  const weekData = getWeekData(records, weekStart, settings.hourlyRate);

  // Handlers
  const handleSaveRecord = useCallback(
    async (record: DayRecord) => {
      const existingIndex = records.findIndex((r) => r.date === record.date);
      let updatedRecords: DayRecord[];

      if (record.hours === 0) {
        updatedRecords = records.filter((r) => r.date !== record.date);
      } else if (existingIndex >= 0) {
        updatedRecords = [...records];
        updatedRecords[existingIndex] = record;
      } else {
        updatedRecords = [...records, record];
      }

      setRecords(updatedRecords);
      await saveRecords(updatedRecords);
    },
    [records]
  );

  const handleSaveSettings = useCallback(async (newSettings: Settings) => {
    setSettings(newSettings);
    await saveSettings(newSettings);
  }, []);

  const handleSelectDay = useCallback((date: string) => {
    setSelectedDate(date);
  }, []);

  const handleSelectToday = useCallback(() => {
    const today = getDateString();
    setSelectedDate(today);
    setWeekStart(getWeekStart(new Date()));
  }, []);

  const handlePreviousWeek = useCallback(() => {
    setWeekStart((prev) => getPreviousWeek(prev));
  }, []);

  const handleNextWeek = useCallback(() => {
    setWeekStart((prev) => getNextWeek(prev));
  }, []);

  const handlePayWeek = useCallback(async () => {
    const weekDays = getWeekDays(weekStart);
    const updatedRecords = records.map((r) =>
      weekDays.includes(r.date) && r.hours > 0 ? { ...r, isPaid: true } : r
    );
    setRecords(updatedRecords);
    await saveRecords(updatedRecords);
  }, [records, weekStart]);

  const handleUnpayWeek = useCallback(async () => {
    const weekDays = getWeekDays(weekStart);
    const updatedRecords = records.map((r) =>
      weekDays.includes(r.date) ? { ...r, isPaid: false } : r
    );
    setRecords(updatedRecords);
    await saveRecords(updatedRecords);
  }, [records, weekStart]);

  const handleDataImported = useCallback(async () => {
    const [loadedRecords, loadedSettings] = await Promise.all([
      loadRecords(),
      loadSettings(),
    ]);
    setRecords(loadedRecords);
    setSettings(loadedSettings);
  }, []);

  if (isLoading) {
    return (
      <View
        style={[styles.loadingContainer, { backgroundColor: theme.background }]}
      >
        <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
          Cargando...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      <Header settings={settings} onDataImported={handleDataImported} />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <StatsSummary stats={totalStats} currency={settings.currency} />

        <DayEntryCard
          selectedDate={selectedDate}
          record={currentRecord}
          settings={settings}
          onSave={handleSaveRecord}
          onSelectToday={handleSelectToday}
        />

        <WeekView
          weekData={weekData}
          weekStart={weekStart}
          settings={settings}
          onPreviousWeek={handlePreviousWeek}
          onNextWeek={handleNextWeek}
          onSelectDay={handleSelectDay}
          onPayWeek={handlePayWeek}
          onUnpayWeek={handleUnpayWeek}
          selectedDate={selectedDate}
        />
      </ScrollView>

      <Footer
        settings={settings}
        onOpenSettings={() => setShowSettings(true)}
      />

      <SettingsModal
        visible={showSettings}
        settings={settings}
        onClose={() => setShowSettings(false)}
        onSave={handleSaveSettings}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MainApp />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "500",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 8,
    paddingBottom: 20,
  },
});
