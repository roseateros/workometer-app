import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Settings, WeekData } from "../types";
import {
  formatDateDisplay,
  formatHours,
  formatMoney,
  formatWeekRange,
  getWeekEnd,
  isToday,
} from "../utils/helpers";

interface WeekViewProps {
  weekData: WeekData;
  weekStart: Date;
  settings: Settings;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  onSelectDay: (date: string) => void;
  onPayWeek: () => void;
  onUnpayWeek: () => void;
  selectedDate: string;
}

export const WeekView: React.FC<WeekViewProps> = ({
  weekData,
  weekStart,
  settings,
  onPreviousWeek,
  onNextWeek,
  onSelectDay,
  onPayWeek,
  onUnpayWeek,
  selectedDate,
}) => {
  const { theme } = useTheme();
  const weekEnd = getWeekEnd(weekStart);
  const allPaid = weekData.days.every((d) => d.hours === 0 || d.isPaid);
  const hasHours = weekData.totalHours > 0;

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      {/* Week Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Semana</Text>
        <View style={styles.navigation}>
          <TouchableOpacity
            style={[styles.navBtn, { backgroundColor: theme.surfaceSecondary }]}
            onPress={onPreviousWeek}
          >
            <Text style={[styles.navBtnText, { color: theme.textPrimary }]}>
              ‹
            </Text>
          </TouchableOpacity>
          <Text style={[styles.weekRange, { color: theme.textSecondary }]}>
            {formatWeekRange(weekStart, weekEnd)}
          </Text>
          <TouchableOpacity
            style={[styles.navBtn, { backgroundColor: theme.surfaceSecondary }]}
            onPress={onNextWeek}
          >
            <Text style={[styles.navBtnText, { color: theme.textPrimary }]}>
              ›
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Days Grid */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.daysContainer}
      >
        {weekData.days.map((day) => {
          const today = isToday(day.date);
          const isSelected = day.date === selectedDate;
          const hasData = day.hours > 0;

          return (
            <TouchableOpacity
              key={day.date}
              style={[
                styles.dayCard,
                { backgroundColor: theme.surfaceSecondary },
                today && { borderColor: theme.primary, borderWidth: 2 },
                isSelected && { backgroundColor: theme.primary },
              ]}
              onPress={() => onSelectDay(day.date)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.dayName,
                  { color: isSelected ? "#FFF" : theme.textTertiary },
                ]}
              >
                {formatDateDisplay(day.date, "day")}
              </Text>
              <Text
                style={[
                  styles.dayNum,
                  { color: isSelected ? "#FFF" : theme.textPrimary },
                ]}
              >
                {formatDateDisplay(day.date, "dayNum")}
              </Text>
              {today && !isSelected && (
                <View
                  style={[styles.todayDot, { backgroundColor: theme.primary }]}
                />
              )}
              {hasData ? (
                <>
                  <View
                    style={[
                      styles.dayStatus,
                      {
                        backgroundColor: isSelected
                          ? "rgba(255,255,255,0.2)"
                          : day.isPaid
                          ? theme.successLight
                          : theme.warningLight,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayStatusText,
                        {
                          color: isSelected
                            ? "#FFF"
                            : day.isPaid
                            ? theme.success
                            : theme.warning,
                        },
                      ]}
                    >
                      {day.isPaid ? "✓" : "○"}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.dayHours,
                      { color: isSelected ? "#FFF" : theme.textPrimary },
                    ]}
                  >
                    {formatHours(day.hours)}
                  </Text>
                </>
              ) : (
                <>
                  <Text
                    style={[
                      styles.dayEmpty,
                      {
                        color: isSelected
                          ? "rgba(255,255,255,0.5)"
                          : theme.textTertiary,
                      },
                    ]}
                  >
                    —
                  </Text>
                  <Text
                    style={[
                      styles.dayHours,
                      {
                        color: isSelected
                          ? "rgba(255,255,255,0.5)"
                          : theme.textTertiary,
                      },
                    ]}
                  >
                    0h
                  </Text>
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Week Summary */}
      <View style={[styles.summary, { borderTopColor: theme.border }]}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryHours, { color: theme.textPrimary }]}>
            {formatHours(weekData.totalHours)}
          </Text>
          <Text style={[styles.summaryMoney, { color: theme.primary }]}>
            {formatMoney(weekData.totalEarnings, settings.currency)}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.textTertiary }]}>
            Total
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={[styles.summaryHours, { color: theme.textPrimary }]}>
            {formatHours(weekData.paidHours)}
          </Text>
          <Text style={[styles.summaryMoney, { color: theme.success }]}>
            {formatMoney(weekData.paidEarnings, settings.currency)}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.textTertiary }]}>
            Pagado
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={[styles.summaryHours, { color: theme.textPrimary }]}>
            {formatHours(weekData.pendingHours)}
          </Text>
          <Text style={[styles.summaryMoney, { color: theme.warning }]}>
            {formatMoney(weekData.pendingEarnings, settings.currency)}
          </Text>
          <Text style={[styles.summaryLabel, { color: theme.textTertiary }]}>
            Pendiente
          </Text>
        </View>
      </View>

      {/* Pay/Unpay Week Button */}
      {hasHours && (
        <TouchableOpacity
          style={[
            styles.payBtn,
            {
              backgroundColor: allPaid ? theme.dangerLight : theme.successLight,
            },
          ]}
          onPress={allPaid ? onUnpayWeek : onPayWeek}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.payBtnText,
              { color: allPaid ? theme.danger : theme.success },
            ]}
          >
            {allPaid ? "Desmarcar" : "✓ Pagar semana"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
  },
  navigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  navBtnText: {
    fontSize: 24,
    fontWeight: "300",
  },
  weekRange: {
    fontSize: 16,
    fontWeight: "500",
  },
  daysContainer: {
    paddingVertical: 8,
    gap: 10,
  },
  dayCard: {
    width: 72,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 16,
    alignItems: "center",
    marginRight: 8,
  },
  dayName: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  dayNum: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  todayDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dayStatus: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  dayStatusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  dayEmpty: {
    fontSize: 18,
    marginBottom: 4,
  },
  dayHours: {
    fontSize: 13,
    fontWeight: "600",
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 20,
    marginTop: 16,
    borderTopWidth: 1,
  },
  summaryItem: {
    alignItems: "center",
  },
  summaryHours: {
    fontSize: 20,
    fontWeight: "700",
  },
  summaryMoney: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: 6,
  },
  payBtn: {
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  payBtnText: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
