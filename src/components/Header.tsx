import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Settings } from "../types";
import { exportAllData, importAllData } from "../utils/storage";

interface HeaderProps {
  settings: Settings;
  onDataImported: () => void;
}

export const Header: React.FC<HeaderProps> = ({ settings, onDataImported }) => {
  const { theme, isDark, toggleTheme } = useTheme();

  const handleExport = async () => {
    try {
      const data = await exportAllData();
      const fileUri =
        (FileSystem as any).cacheDirectory + "workometer_backup.json";
      await (FileSystem as any).writeAsStringAsync(fileUri, data);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "application/json",
          dialogTitle: "Exportar datos de Workometer",
        });
      } else {
        Alert.alert("Exportado", "Datos guardados correctamente");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo exportar los datos");
    }
  };

  const handleImport = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/json",
      });

      if (result.canceled) return;

      const fileUri = result.assets[0].uri;
      const content = await (FileSystem as any).readAsStringAsync(fileUri);
      const success = await importAllData(content);

      if (success) {
        Alert.alert("Éxito", "Datos importados correctamente");
        onDataImported();
      } else {
        Alert.alert("Error", "Formato de archivo inválido");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo importar los datos");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }]}>
      <View style={styles.left}>
        <Text style={[styles.logo, { color: theme.textPrimary }]}>⏱️</Text>
        <Text style={[styles.title, { color: theme.textPrimary }]}>
          Workometer
        </Text>
      </View>

      <View style={styles.actions}>
        {/* Theme Toggle */}
        <TouchableOpacity
          style={[styles.iconBtn, { backgroundColor: theme.surfaceSecondary }]}
          onPress={toggleTheme}
        >
          <Text style={styles.iconBtnText}>{isDark ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>

        {/* Export */}
        <TouchableOpacity
          style={[
            styles.actionBtn,
            { backgroundColor: theme.surfaceSecondary },
          ]}
          onPress={handleExport}
        >
          <Text style={[styles.actionBtnText, { color: theme.textSecondary }]}>
            Export
          </Text>
        </TouchableOpacity>

        {/* Import */}
        <TouchableOpacity
          style={[
            styles.actionBtn,
            { backgroundColor: theme.surfaceSecondary },
          ]}
          onPress={handleImport}
        >
          <Text style={[styles.actionBtnText, { color: theme.textSecondary }]}>
            Import
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    fontSize: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnText: {
    fontSize: 18,
  },
  actionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
