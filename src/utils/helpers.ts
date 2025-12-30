import { DayRecord, TotalStats, WeekData } from "../types";

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const getDateString = (date: Date = new Date()): string => {
  return date.toISOString().split("T")[0];
};

export const formatDateDisplay = (
  dateString: string,
  format: "short" | "long" | "day" | "dayNum" = "short"
): string => {
  const date = new Date(dateString + "T12:00:00");

  if (format === "day") {
    return date.toLocaleDateString("es-ES", { weekday: "short" }).slice(0, 3);
  }

  if (format === "dayNum") {
    return date.getDate().toString();
  }

  if (format === "long") {
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return date.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

export const formatMoney = (amount: number, currency: string): string => {
  return `${amount.toFixed(0)}${currency}`;
};

export const formatHours = (hours: number): string => {
  return `${hours}h`;
};

// Get Monday of the week for a given date
export const getWeekStart = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

// Get Sunday of the week
export const getWeekEnd = (date: Date): Date => {
  const start = getWeekStart(date);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return end;
};

// Get all days of a week
export const getWeekDays = (weekStart: Date): string[] => {
  const days: string[] = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + i);
    days.push(getDateString(day));
  }
  return days;
};

// Format week range
export const formatWeekRange = (start: Date, end: Date): string => {
  const startStr = start.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
  });
  const endStr = end.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
  });
  return `${startStr} – ${endStr}`;
};

// Check if date is today
export const isToday = (dateString: string): boolean => {
  return dateString === getDateString();
};

// Get week data
export const getWeekData = (
  records: DayRecord[],
  weekStart: Date,
  hourlyRate: number
): WeekData => {
  const weekDays = getWeekDays(weekStart);
  const weekEnd = getWeekEnd(weekStart);

  const days: DayRecord[] = weekDays.map((date) => {
    const existing = records.find((r) => r.date === date);
    return (
      existing || {
        id: "",
        date,
        hours: 0,
        earnings: 0,
        note: "",
        isPaid: false,
      }
    );
  });

  const recordsInWeek = records.filter((r) => weekDays.includes(r.date));

  const totalHours = recordsInWeek.reduce((sum, r) => sum + r.hours, 0);
  const totalEarnings = totalHours * hourlyRate;
  const paidRecords = recordsInWeek.filter((r) => r.isPaid);
  const paidHours = paidRecords.reduce((sum, r) => sum + r.hours, 0);
  const paidEarnings = paidHours * hourlyRate;

  return {
    startDate: getDateString(weekStart),
    endDate: getDateString(weekEnd),
    days,
    totalHours,
    totalEarnings,
    paidHours,
    paidEarnings,
    pendingHours: totalHours - paidHours,
    pendingEarnings: totalEarnings - paidEarnings,
  };
};

// Get total stats
export const getTotalStats = (
  records: DayRecord[],
  hourlyRate: number
): TotalStats => {
  const totalHours = records.reduce((sum, r) => sum + r.hours, 0);
  const paidRecords = records.filter((r) => r.isPaid);
  const paidHours = paidRecords.reduce((sum, r) => sum + r.hours, 0);

  return {
    totalHours,
    totalEarnings: totalHours * hourlyRate,
    paidHours,
    paidEarnings: paidHours * hourlyRate,
    pendingHours: totalHours - paidHours,
    pendingEarnings: (totalHours - paidHours) * hourlyRate,
  };
};

// Navigate weeks
export const getPreviousWeek = (currentWeekStart: Date): Date => {
  const prev = new Date(currentWeekStart);
  prev.setDate(prev.getDate() - 7);
  return prev;
};

export const getNextWeek = (currentWeekStart: Date): Date => {
  const next = new Date(currentWeekStart);
  next.setDate(next.getDate() + 7);
  return next;
};
