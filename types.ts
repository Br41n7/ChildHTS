
export interface ChildProfile {
  id: string;
  name: string;
  dob: string;
  gender: 'male' | 'female';
  birthWeight: number; // in kg
  birthHeight: number; // in cm
  bloodGroup?: string;
}

export type ScheduleType = 'WHO' | 'CDC' | 'Custom';

export interface NotificationSettings {
  remindDaysBefore: number;
  enablePush: boolean;
  enableEmail: boolean;
}

export interface Appointment {
  id: string;
  title: string;
  date: string;
  time: string;
  location?: string;
  notes?: string;
  completed: boolean;
}

export interface ImmunizationRecord {
  vaccineId: string;
  name: string;
  dueDate: string;
  administeredDate?: string;
  provider?: string;
  batchNumber?: string;
  status: 'pending' | 'completed' | 'overdue';
}

export interface GrowthRecord {
  date: string;
  weight: number; // kg
  height: number; // cm
  headCircumference?: number; // cm
}

export interface Milestone {
  id: string;
  ageMonth: number;
  category: 'physical' | 'cognitive' | 'social' | 'language';
  description: string;
  isAchieved: boolean;
  achievementDate?: string;
}

export interface HealthData {
  profile: ChildProfile | null;
  immunizations: ImmunizationRecord[];
  growthLogs: GrowthRecord[];
  milestones: Milestone[];
  appointments: Appointment[];
  scheduleType: ScheduleType;
  notificationSettings: NotificationSettings;
}
