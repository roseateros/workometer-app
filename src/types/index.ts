export interface DayRecord {
  id: string;
  date: string; // YYYY-MM-DD
  hours: number;
  earnings: number;
  note: string;
  isPaid: boolean;
}

export interface Settings {
  hourlyRate: number;
  currency: string;
  isDarkMode: boolean;
}

export interface WeekData {
  startDate: string;
  endDate: string;
  days: DayRecord[];
  totalHours: number;
  totalEarnings: number;
  paidHours: number;
  paidEarnings: number;
  pendingHours: number;
  pendingEarnings: number;
}

export interface TotalStats {
  totalHours: number;
  totalEarnings: number;
  paidHours: number;
  paidEarnings: number;
  pendingHours: number;
  pendingEarnings: number;
}
