import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Settings } from "../types";

interface SettingsModalProps {
  visible: boolean;
  settings: Settings;
  onClose: () => void;
  onSave: (settings: Settings) => void;
}

const CURRENCIES = ["€", "$", "£", "¥", "₹", "CHF", "kr"];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  settings,
  onClose,
  onSave,
}) => {
  const { theme } = useTheme();
  const [hourlyRate, setHourlyRate] = useState(settings.hourlyRate.toString());
  const [currency, setCurrency] = useState(settings.currency);

  const handleSave = () => {
    const rate = parseFloat(hourlyRate);
    if (isNaN(rate) || rate < 0) return;
    onSave({ ...settings, hourlyRate: rate, currency });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { backgroundColor: theme.surface }]}>
          <TouchableOpacity onPress={onClose}>
            <Text style={[styles.cancelText, { color: theme.textTertiary }]}>
              Cancelar
            </Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.textPrimary }]}>
            Configuración
          </Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={[styles.saveText, { color: theme.primary }]}>
              Guardar
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          {/* Hourly Rate */}
          <View style={[styles.section, { backgroundColor: theme.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>
              Tarifa por hora
            </Text>
            <View
              style={[
                styles.rateInput,
                { backgroundColor: theme.surfaceSecondary },
              ]}
            >
              <Text style={[styles.currencyPrefix, { color: theme.success }]}>
                {currency}
              </Text>
              <TextInput
                style={[styles.input, { color: theme.textPrimary }]}
                value={hourlyRate}
                onChangeText={setHourlyRate}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor={theme.textTertiary}
              />
              <Text style={[styles.perHour, { color: theme.textTertiary }]}>
                / hora
              </Text>
            </View>
          </View>

          {/* Currency */}
          <View style={[styles.section, { backgroundColor: theme.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>
              Moneda
            </Text>
            <View style={styles.currencyGrid}>
              {CURRENCIES.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.currencyBtn,
                    { backgroundColor: theme.surfaceSecondary },
                    currency === c && { backgroundColor: theme.primary },
                  ]}
                  onPress={() => setCurrency(c)}
                >
                  <Text
                    style={[
                      styles.currencyText,
                      { color: theme.textSecondary },
                      currency === c && { color: "#FFF" },
                    ]}
                  >
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Info */}
          <View style={styles.info}>
            <Text style={[styles.infoText, { color: theme.textTertiary }]}>
              {settings.hourlyRate}
              {settings.currency}/hora · Sin DB · 100% local
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  cancelText: {
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  saveText: {
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingTop: 20,
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 16,
  },
  rateInput: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    paddingHorizontal: 20,
  },
  currencyPrefix: {
    fontSize: 32,
    fontWeight: "700",
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 40,
    fontWeight: "700",
    paddingVertical: 16,
  },
  perHour: {
    fontSize: 16,
    fontWeight: "500",
  },
  currencyGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  currencyBtn: {
    width: 56,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  currencyText: {
    fontSize: 20,
    fontWeight: "600",
  },
  info: {
    alignItems: "center",
    paddingVertical: 40,
  },
  infoText: {
    fontSize: 13,
  },
});
