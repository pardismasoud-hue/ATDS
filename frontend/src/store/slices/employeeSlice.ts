import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { EmployeeDto, CreateEmployeeDto, UpdateEmployeeDto } from '../../types/api';
import { employeeApi } from '../../services/api';

interface EmployeeState {
  employees: EmployeeDto[];
  selectedEmployee: EmployeeDto | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  employees: [],
  selectedEmployee: null,
  isLoading: false,
  error: null,
};

export const getEmployeesAsync = createAsyncThunk(
  'employee/getEmployees',
  async (search?: string, { rejectWithValue }) => {
    try {
      const response = await employeeApi.getEmployees(search);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get employees');
    }
  }
);

export const getEmployeeAsync = createAsyncThunk(
  'employee/getEmployee',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await employeeApi.getEmployee(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get employee');
    }
  }
);

export const searchEmployeesAsync = createAsyncThunk(
  'employee/searchEmployees',
  async (query: string, { rejectWithValue }) => {
    try {
      const response = await employeeApi.searchEmployees(query);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to search employees');
    }
  }
);

export const createEmployeeAsync = createAsyncThunk(
  'employee/createEmployee',
  async (employee: CreateEmployeeDto, { rejectWithValue }) => {
    try {
      const response = await employeeApi.createEmployee(employee);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create employee');
    }
  }
);

export const updateEmployeeAsync = createAsyncThunk(
  'employee/updateEmployee',
  async ({ id, employee }: { id: number; employee: UpdateEmployeeDto }, { rejectWithValue }) => {
    try {
      const response = await employeeApi.updateEmployee(id, employee);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update employee');
    }
  }
);

export const deleteEmployeeAsync = createAsyncThunk(
  'employee/deleteEmployee',
  async (id: number, { rejectWithValue }) => {
    try {
      await employeeApi.deleteEmployee(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete employee');
    }
  }
);

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setSelectedEmployee: (state, action: PayloadAction<EmployeeDto | null>) => {
      state.selectedEmployee = action.payload;
    },
    clearEmployees: (state) => {
      state.employees = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Employees
      .addCase(getEmployeesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getEmployeesAsync.fulfilled, (state, action: PayloadAction<EmployeeDto[]>) => {
        state.isLoading = false;
        state.employees = action.payload;
        state.error = null;
      })
      .addCase(getEmployeesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Get Employee
      .addCase(getEmployeeAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getEmployeeAsync.fulfilled, (state, action: PayloadAction<EmployeeDto>) => {
        state.isLoading = false;
        state.selectedEmployee = action.payload;
        state.error = null;
      })
      .addCase(getEmployeeAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Search Employees
      .addCase(searchEmployeesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchEmployeesAsync.fulfilled, (state, action: PayloadAction<EmployeeDto[]>) => {
        state.isLoading = false;
        state.employees = action.payload;
        state.error = null;
      })
      .addCase(searchEmployeesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Employee
      .addCase(createEmployeeAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createEmployeeAsync.fulfilled, (state, action: PayloadAction<EmployeeDto>) => {
        state.isLoading = false;
        state.employees.unshift(action.payload);
        state.error = null;
      })
      .addCase(createEmployeeAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Employee
      .addCase(updateEmployeeAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateEmployeeAsync.fulfilled, (state, action: PayloadAction<EmployeeDto>) => {
        state.isLoading = false;
        const index = state.employees.findIndex(emp => emp.id === action.payload.id);
        if (index !== -1) {
          state.employees[index] = action.payload;
        }
        if (state.selectedEmployee?.id === action.payload.id) {
          state.selectedEmployee = action.payload;
        }
        state.error = null;
      })
      .addCase(updateEmployeeAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Delete Employee
      .addCase(deleteEmployeeAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteEmployeeAsync.fulfilled, (state, action: PayloadAction<number>) => {
        state.isLoading = false;
        state.employees = state.employees.filter(emp => emp.id !== action.payload);
        if (state.selectedEmployee?.id === action.payload) {
          state.selectedEmployee = null;
        }
        state.error = null;
      })
      .addCase(deleteEmployeeAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setSelectedEmployee, clearEmployees } = employeeSlice.actions;
export default employeeSlice.reducer;
