import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  LoginDto, 
  AuthResultDto, 
  EmployeeDto, 
  CreateEmployeeDto, 
  UpdateEmployeeDto,
  AttendanceRecordDto,
  RecordAttendanceDto,
  AttendanceFilterDto,
  AttendanceSummaryDto,
  PayrollCycleDto,
  ReportFilterDto
} from '../types/api.ts';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.REACT_APP_API_URL || '/api',
      timeout: 10000,
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle token refresh
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          
          try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
              const response = await this.api.post('/auth/refresh', { refreshToken });
              const { token, refreshToken: newRefreshToken } = response.data;
              
              localStorage.setItem('token', token);
              localStorage.setItem('refreshToken', newRefreshToken);
              
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return this.api(originalRequest);
            }
          } catch (refreshError) {
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            window.location.href = '/login';
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  // Auth API
  async login(loginData: LoginDto): Promise<AuthResultDto> {
    const response: AxiosResponse<AuthResultDto> = await this.api.post('/auth/login', loginData);
    return response.data;
  }

  async refreshToken(refreshToken: string): Promise<AuthResultDto> {
    const response: AxiosResponse<AuthResultDto> = await this.api.post('/auth/refresh', { refreshToken });
    return response.data;
  }

  async logout(): Promise<void> {
    await this.api.post('/auth/logout');
  }

  async getCurrentUser(): Promise<any> {
    const response = await this.api.get('/auth/me');
    return response.data;
  }

  // Employee API
  async getEmployees(search?: string): Promise<EmployeeDto[]> {
    const response: AxiosResponse<EmployeeDto[]> = await this.api.get('/employees', {
      params: { search }
    });
    return response.data;
  }

  async getEmployee(id: number): Promise<EmployeeDto> {
    const response: AxiosResponse<EmployeeDto> = await this.api.get(`/employees/${id}`);
    return response.data;
  }

  async searchEmployees(query: string): Promise<EmployeeDto[]> {
    const response: AxiosResponse<EmployeeDto[]> = await this.api.get('/employees/search', {
      params: { query }
    });
    return response.data;
  }

  async createEmployee(employee: CreateEmployeeDto): Promise<EmployeeDto> {
    const response: AxiosResponse<EmployeeDto> = await this.api.post('/employees', employee);
    return response.data;
  }

  async updateEmployee(id: number, employee: UpdateEmployeeDto): Promise<EmployeeDto> {
    const response: AxiosResponse<EmployeeDto> = await this.api.put(`/employees/${id}`, employee);
    return response.data;
  }

  async deleteEmployee(id: number): Promise<void> {
    await this.api.delete(`/employees/${id}`);
  }

  // Attendance API
  async recordAttendance(attendance: RecordAttendanceDto): Promise<AttendanceRecordDto> {
    const response: AxiosResponse<AttendanceRecordDto> = await this.api.post('/attendance/record', attendance);
    return response.data;
  }

  async getAttendanceRecords(filter: AttendanceFilterDto): Promise<AttendanceRecordDto[]> {
    const response: AxiosResponse<AttendanceRecordDto[]> = await this.api.get('/attendance', {
      params: filter
    });
    return response.data;
  }

  async getTodayAttendance(): Promise<AttendanceRecordDto[]> {
    const response: AxiosResponse<AttendanceRecordDto[]> = await this.api.get('/attendance/today');
    return response.data;
  }

  async getAttendanceSummary(employeeId: number, startDate?: string, endDate?: string): Promise<AttendanceSummaryDto> {
    const response: AxiosResponse<AttendanceSummaryDto> = await this.api.get(`/attendance/summary/${employeeId}`, {
      params: { startDate, endDate }
    });
    return response.data;
  }

  // Payroll API
  async calculatePayroll(employeeId: number, startDate: string, endDate: string): Promise<PayrollCycleDto> {
    const response: AxiosResponse<PayrollCycleDto> = await this.api.post('/payroll/calculate', {
      employeeId,
      startDate,
      endDate
    });
    return response.data;
  }

  async processPayroll(employeeId: number, startDate: string, endDate: string): Promise<PayrollCycleDto> {
    const response: AxiosResponse<PayrollCycleDto> = await this.api.post('/payroll/process', {
      employeeId,
      startDate,
      endDate
    });
    return response.data;
  }

  async getPayrollHistory(employeeId: number): Promise<PayrollCycleDto[]> {
    const response: AxiosResponse<PayrollCycleDto[]> = await this.api.get(`/payroll/history/${employeeId}`);
    return response.data;
  }

  // Reports API
  async generateAttendanceReport(filter: ReportFilterDto): Promise<Blob> {
    const response = await this.api.get('/reports/attendance', {
      params: filter,
      responseType: 'blob'
    });
    return response.data;
  }

  async generatePayrollReport(filter: ReportFilterDto): Promise<Blob> {
    const response = await this.api.get('/reports/payroll', {
      params: filter,
      responseType: 'blob'
    });
    return response.data;
  }

  async generateEmployeeReport(filter: ReportFilterDto): Promise<Blob> {
    const response = await this.api.get('/reports/employees', {
      params: filter,
      responseType: 'blob'
    });
    return response.data;
  }
}

export const apiService = new ApiService();

// Separate API objects for different modules
export const authApi = {
  login: (data: LoginDto) => apiService.login(data),
  refreshToken: (token: string) => apiService.refreshToken(token),
  logout: () => apiService.logout(),
  getCurrentUser: () => apiService.getCurrentUser(),
};

export const employeeApi = {
  getEmployees: (search?: string) => apiService.getEmployees(search),
  getEmployee: (id: number) => apiService.getEmployee(id),
  searchEmployees: (query: string) => apiService.searchEmployees(query),
  createEmployee: (employee: CreateEmployeeDto) => apiService.createEmployee(employee),
  updateEmployee: (id: number, employee: UpdateEmployeeDto) => apiService.updateEmployee(id, employee),
  deleteEmployee: (id: number) => apiService.deleteEmployee(id),
};

export const attendanceApi = {
  recordAttendance: (attendance: RecordAttendanceDto) => apiService.recordAttendance(attendance),
  getAttendanceRecords: (filter: AttendanceFilterDto) => apiService.getAttendanceRecords(filter),
  getTodayAttendance: () => apiService.getTodayAttendance(),
  getAttendanceSummary: (employeeId: number, startDate?: string, endDate?: string) => 
    apiService.getAttendanceSummary(employeeId, startDate, endDate),
};

export const payrollApi = {
  calculatePayroll: (employeeId: number, startDate: string, endDate: string) => 
    apiService.calculatePayroll(employeeId, startDate, endDate),
  processPayroll: (employeeId: number, startDate: string, endDate: string) => 
    apiService.processPayroll(employeeId, startDate, endDate),
  getPayrollHistory: (employeeId: number) => apiService.getPayrollHistory(employeeId),
};

export const reportApi = {
  generateAttendanceReport: (filter: ReportFilterDto) => apiService.generateAttendanceReport(filter),
  generatePayrollReport: (filter: ReportFilterDto) => apiService.generatePayrollReport(filter),
  generateEmployeeReport: (filter: ReportFilterDto) => apiService.generateEmployeeReport(filter),
};
