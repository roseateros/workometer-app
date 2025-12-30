import React, { useEffect, useState } from "react";
import {
  Animated,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { DayRecord, Settings } from "../types";
import {
  formatDateDisplay,
  formatMoney,
  generateId,
  isToday,
} from "../utils/helpers";

interface DayEntryCardProps {
  selectedDate: string;
  record: DayRecord | null;
  settings: Settings;
  onSave: (record: DayRecord) => void;
  onSelectToday: () => void;
}

export const DayEntryCard: React.FC<DayEntryCardProps> = ({
  selectedDate,
  record,
  settings,
  onSave,
  onSelectToday,
}) => {
  const { theme } = useTheme();
  const [hours, setHours] = useState(0);
  const [note, setNote] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (record) {
      setHours(record.hours);
      setNote(record.note);
      setIsPaid(record.isPaid);
    } else {
      setHours(0);
      setNote("");
      setIsPaid(false);
    }
  }, [record, selectedDate]);

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleIncrement = () => {
    animateButton();
    setHours((h) => h + 1);
  };

  const handleDecrement = () => {
    animateButton();
    setHours((h) => Math.max(0, h - 1));
  };

  const handleSave = () => {
    const newRecord: DayRecord = {
      id: record?.id || generateId(),
      date: selectedDate,
      hours,
      earnings: hours * settings.hourlyRate,
      note,
      isPaid,
    };
    onSave(newRecord);
  };

  const earnings = hours * settings.hourlyRate;
  const todayDate = isToday(selectedDate);

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.label, { color: theme.textTertiary }]}>
            Fecha
          </Text>
          <Text style={[styles.dateText, { color: theme.textPrimary }]}>
            {formatDateDisplay(selectedDate, "long")}
          </Text>
        </View>
        {!todayDate && (
          <TouchableOpacity
            style={[
              styles.todayBtn,
              { backgroundColor: theme.primaryLight + "20" },
            ]}
            onPress={onSelectToday}
          >
            <Text style={[styles.todayBtnText, { color: theme.primary }]}>
              Hoy
            </Text>
          </TouchableOpacity>
        )}
        {todayDate && (
          <View style={[styles.todayBadge, { backgroundColor: theme.primary }]}>
            <Text style={styles.todayBadgeText}>HOY</Text>
          </View>
        )}
      </View>

      {/* Hours Input */}
      <View style={styles.hoursSection}>
        <Text style={[styles.sectionLabel, { color: theme.textTertiary }]}>
          Horas
        </Text>
        <View style={styles.hoursControl}>
          <TouchableOpacity
            style={[
              styles.controlBtn,
              { backgroundColor: theme.surfaceSecondary },
            ]}
            onPress={handleDecrement}
            activeOpacity={0.7}
          >
            <Text style={[styles.controlBtnText, { color: theme.textPrimary }]}>
              −
            </Text>
          </TouchableOpacity>

          <Animated.View
            style={[styles.hoursDisplay, { transform: [{ scale: scaleAnim }] }]}
          >
            <Text style={[styles.hoursValue, { color: theme.textPrimary }]}>
              {hours}
            </Text>
          </Animated.View>

          <TouchableOpacity
            style={[
              styles.controlBtn,
              styles.controlBtnPlus,
              { backgroundColor: theme.primary },
            ]}
            onPress={handleIncrement}
            activeOpacity={0.7}
          >
            <Text style={[styles.controlBtnText, { color: "#FFF" }]}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Earnings Display */}
        <View
          style={[
            styles.earningsContainer,
            { backgroundColor: theme.successLight },
          ]}
        >
          <Text style={[styles.earningsText, { color: theme.success }]}>
            {formatMoney(earnings, settings.currency)}
          </Text>
        </View>
      </View>

      {/* Note Input */}
      <View style={styles.noteSection}>
        <Text style={[styles.sectionLabel, { color: theme.textTertiary }]}>
          Nota (opcional)
        </Text>
        <TextInput
          style={[
            styles.noteInput,
            {
              backgroundColor: theme.surfaceSecondary,
              color: theme.textPrimary,
              borderColor: theme.border,
            },
          ]}
          placeholder="Añadir nota..."
          placeholderTextColor={theme.textTertiary}
          value={note}
          onChangeText={setNote}
          multiline
        />
      </View>

      {/* Paid Toggle */}
      <View style={styles.paidSection}>
        <View style={styles.paidLeft}>
          <Text style={[styles.paidLabel, { color: theme.textPrimary }]}>
            Marcar como pagado
          </Text>
          {isPaid && (
            <View
              style={[
                styles.paidBadge,
                { backgroundColor: theme.successLight },
              ]}
            >
              <Text style={[styles.paidBadgeText, { color: theme.success }]}>
                ✓ Pagado
              </Text>
            </View>
          )}
        </View>
        <Switch
          value={isPaid}
          onValueChange={setIsPaid}
          trackColor={{
            false: theme.surfaceTertiary,
            true: theme.successLight,
          }}
          thumbColor={isPaid ? theme.success : theme.textTertiary}
        />
      </View>

      {/* Empty State */}
      {!record && hours === 0 && (
        <View
          style={[
            styles.emptyState,
            { backgroundColor: theme.surfaceSecondary },
          ]}
        >
          <Text style={[styles.emptyText, { color: theme.textTertiary }]}>
            Sin registro
          </Text>
        </View>
      )}

      {/* Save Button */}
      <TouchableOpacity
        style={[
          styles.saveBtn,
          {
            backgroundColor: hours > 0 ? theme.primary : theme.surfaceTertiary,
          },
        ]}
        onPress={handleSave}
        activeOpacity={0.8}
        disabled={hours === 0}
      >
        <Text
          style={[
            styles.saveBtnText,
            { color: hours > 0 ? "#FFF" : theme.textTertiary },
          ]}
        >
          Guardar
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 18,
    fontWeight: "600",
  },
  todayBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  todayBtnText: {
    fontSize: 14,
    fontWeight: "600",
  },
  todayBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  todayBadgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  hoursSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  hoursControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },
  controlBtn: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  controlBtnPlus: {},
  controlBtnText: {
    fontSize: 28,
    fontWeight: "500",
  },
  hoursDisplay: {
    width: 80,
    alignItems: "center",
  },
  hoursValue: {
    fontSize: 64,
    fontWeight: "700",
    letterSpacing: -2,
  },
  earningsContainer: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  earningsText: {
    fontSize: 24,
    fontWeight: "700",
  },
  noteSection: {
    marginBottom: 20,
  },
  noteInput: {
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    minHeight: 56,
    borderWidth: 1,
  },
  paidSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    paddingVertical: 8,
  },
  paidLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  paidLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  paidBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  paidBadgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "500",
  },
  saveBtn: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: "center",
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
