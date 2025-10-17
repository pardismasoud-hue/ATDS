// Auth Types
export interface LoginDto {
  username: string;
  password: string;
}

export interface AuthResultDto {
  token: string;
  refreshToken: string;
  expiresAt: string;
  user: UserDto;
}

export interface UserDto {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  permissions?: string;
  storeId?: number;
  storeName?: string;
  isActive: boolean;
}

// Employee Types
export interface EmployeeDto {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  ssn?: string;
  hireDate: string;
  storeId: number;
  storeName: string;
  baseSalary: number;
  transportationAllowance: number;
  lunchAllowance: number;
  childAllowance: number;
  bonusPercent: number;
  otherPercent: number;
  isActive: boolean;
  createdAt: string;
}

export interface CreateEmployeeDto {
  employeeCode: string;
  firstName: string;
  lastName: string;
  ssn?: string;
  hireDate: string;
  storeId: number;
  baseSalary: number;
  transportationAllowance: number;
  lunchAllowance: number;
  childAllowance: number;
  bonusPercent: number;
  otherPercent: number;
}

export interface UpdateEmployeeDto extends CreateEmployeeDto {
  id: number;
  isActive: boolean;
}

// Attendance Types
export interface AttendanceRecordDto {
  id: number;
  employeeId: number;
  employeeName: string;
  employeeCode: string;
  timestamp: string;
  type: string;
  source: string;
  note?: string;
  isManualEntry: boolean;
  createdAt: string;
}

export interface RecordAttendanceDto {
  employeeId: number;
  type: string;
  timestamp?: string;
  note?: string;
  isManualEntry: boolean;
}

export interface AttendanceFilterDto {
  employeeId?: number;
  storeId?: number;
  startDate?: string;
  endDate?: string;
  type?: string;
  source?: string;
  page: number;
  pageSize: number;
}

export interface AttendanceSummaryDto {
  employeeId: number;
  employeeName: string;
  startDate: string;
  endDate: string;
  totalWorkedHours: number;
  totalLeaveHours: number;
  overtimeHours: number;
  lateCount: number;
  earlyLeaveCount: number;
  absentDays: number;
  records: AttendanceRecordDto[];
}

// Payroll Types
export interface PayrollCycleDto {
  id: number;
  employeeId: number;
  employeeName: string;
  cycleStartDate: string;
  cycleEndDate: string;
  scheduledPayDate: string;
  actualPayDate?: string;
  baseSalary: number;
  transportationAllowance: number;
  lunchAllowance: number;
  childAllowance: number;
  bonusAmount: number;
  otherAllowances: number;
  totalEarnings: number;
  totalDeductions: number;
  netPay: number;
  workedHours: number;
  leaveHours: number;
  overtimeHours: number;
  status: string;
  isPaymentDelayed: boolean;
  delayReason?: string;
  createdAt: string;
}

// Leave Types
export interface LeavePermitDto {
  id: number;
  employeeId: number;
  employeeName: string;
  type: string;
  startDateTime: string;
  endDateTime: string;
  description?: string;
  status: string;
  approvedBy?: number;
  approvedByName?: string;
  approvedAt?: string;
  approvalNote?: string;
  createdAt: string;
}

export interface CreateLeavePermitDto {
  employeeId: number;
  type: string;
  startDateTime: string;
  endDateTime: string;
  description?: string;
}

// Report Types
export interface ReportFilterDto {
  employeeId?: number;
  storeId?: number;
  startDate?: string;
  endDate?: string;
  employeeCode?: string;
  employeeName?: string;
  status?: string;
  type?: string;
  format: string;
}

// Store Types
export interface StoreDto {
  id: number;
  name: string;
  address?: string;
  contact?: string;
  headerInfo?: string;
  isActive: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
