import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { TotalStats } from "../types";
import { formatHours, formatMoney } from "../utils/helpers";

interface StatsSummaryProps {
  stats: TotalStats;
  currency: string;
}

export const StatsSummary: React.FC<StatsSummaryProps> = ({
  stats,
  currency,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      {/* Total */}
      <View style={styles.statItem}>
        <Text style={[styles.hours, { color: theme.textPrimary }]}>
          {formatHours(stats.totalHours)}
        </Text>
        <Text style={[styles.money, { color: theme.primary }]}>
          {formatMoney(stats.totalEarnings, currency)}
        </Text>
        <Text style={[styles.label, { color: theme.textTertiary }]}>Total</Text>
      </View>

      {/* Divider */}
      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      {/* Paid */}
      <View style={styles.statItem}>
        <Text style={[styles.hours, { color: theme.textPrimary }]}>
          {formatHours(stats.paidHours)}
        </Text>
        <Text style={[styles.money, { color: theme.success }]}>
          {formatMoney(stats.paidEarnings, currency)}
        </Text>
        <View style={[styles.badge, { backgroundColor: theme.successLight }]}>
          <Text style={[styles.badgeText, { color: theme.success }]}>
            Pagado
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      {/* Pending */}
      <View style={styles.statItem}>
        <Text style={[styles.hours, { color: theme.textPrimary }]}>
          {formatHours(stats.pendingHours)}
        </Text>
        <Text style={[styles.money, { color: theme.warning }]}>
          {formatMoney(stats.pendingEarnings, currency)}
        </Text>
        <View style={[styles.badge, { backgroundColor: theme.warningLight }]}>
          <Text style={[styles.badgeText, { color: theme.warning }]}>
            Pendiente
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  hours: {
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  money: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
    marginTop: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  divider: {
    width: 1,
    marginVertical: 4,
  },
});
