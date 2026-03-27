// 'export' shares this type. 
// 'type AttendanceMode =' creates an alias. 
// The '|' (union) restricts values strictly to these specific strings.
export type AttendanceMode = 'office' | 'field';

// This union type restricts the status to three specific string options to prevent typos in our code.
export type AttendanceStatus = 'present' | 'absent' | 'half_day';

// 'export interface Attendance' declares a blueprint for how an attendance record must be structured.
export interface Attendance {
  // Enforce typical string IDs
  id: string;
  // Enforce string referencing a user
  userId: string;
  // Ensures 'date' must be a native JavaScript Date object.
  date: Date;
  // 'mode: AttendanceMode;' enforces the mode to strictly match one of the options defined in AttendanceMode.
  mode: AttendanceMode;
  // 'status: AttendanceStatus;' enforces the status to strictly match the AttendanceStatus options.
  status: AttendanceStatus;
  // The '?' denotes that 'checkInTime' is optional (may be undefined). If provided, it must be a Date object.
  checkInTime?: Date;
  // Optional Date object for check out time.
  checkOutTime?: Date;
  // Optional string for arbitrary notes.
  notes?: string;
}
