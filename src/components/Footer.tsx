import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Settings } from "../types";

interface FooterProps {
  settings: Settings;
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenSettings }) => {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: theme.surface, borderTopColor: theme.border },
      ]}
      onPress={onOpenSettings}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, { color: theme.textTertiary }]}>
        {settings.hourlyRate}
        {settings.currency}/hora · Sin DB · 100% local
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    alignItems: "center",
    borderTopWidth: 1,
  },
  text: {
    fontSize: 13,
    fontWeight: "500",
  },
});
