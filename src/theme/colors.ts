export const lightTheme = {
  // Backgrounds
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceSecondary: "#F1F5F9",
  surfaceTertiary: "#E2E8F0",

  // Text
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textTertiary: "#94A3B8",
  textInverse: "#FFFFFF",

  // Accent colors
  primary: "#6366F1",
  primaryLight: "#818CF8",
  primaryDark: "#4F46E5",

  // Status colors
  success: "#10B981",
  successLight: "#D1FAE5",
  successDark: "#059669",

  warning: "#F59E0B",
  warningLight: "#FEF3C7",

  danger: "#EF4444",
  dangerLight: "#FEE2E2",

  // Special
  paid: "#10B981",
  paidLight: "#D1FAE5",
  pending: "#F59E0B",
  pendingLight: "#FEF3C7",

  // Borders
  border: "#E2E8F0",
  borderLight: "#F1F5F9",

  // Shadows
  shadow: "rgba(0, 0, 0, 0.08)",
  shadowDark: "rgba(0, 0, 0, 0.15)",
};

export const darkTheme = {
  // Backgrounds
  background: "#0F172A",
  surface: "#1E293B",
  surfaceSecondary: "#334155",
  surfaceTertiary: "#475569",

  // Text
  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textTertiary: "#64748B",
  textInverse: "#0F172A",

  // Accent colors
  primary: "#818CF8",
  primaryLight: "#A5B4FC",
  primaryDark: "#6366F1",

  // Status colors
  success: "#34D399",
  successLight: "#064E3B",
  successDark: "#10B981",

  warning: "#FBBF24",
  warningLight: "#78350F",

  danger: "#F87171",
  dangerLight: "#7F1D1D",

  // Special
  paid: "#34D399",
  paidLight: "#064E3B",
  pending: "#FBBF24",
  pendingLight: "#78350F",

  // Borders
  border: "#334155",
  borderLight: "#1E293B",

  // Shadows
  shadow: "rgba(0, 0, 0, 0.3)",
  shadowDark: "rgba(0, 0, 0, 0.5)",
};

export type Theme = typeof lightTheme;
