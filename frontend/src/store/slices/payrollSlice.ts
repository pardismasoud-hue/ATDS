import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { PayrollCycleDto } from '../../types/api';
import { payrollApi } from '../../services/api';

interface PayrollState {
  cycles: PayrollCycleDto[];
  selectedCycle: PayrollCycleDto | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: PayrollState = {
  cycles: [],
  selectedCycle: null,
  isLoading: false,
  error: null,
};

export const calculatePayrollAsync = createAsyncThunk(
  'payroll/calculate',
  async ({ employeeId, startDate, endDate }: { employeeId: number; startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const response = await payrollApi.calculatePayroll(employeeId, startDate, endDate);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to calculate payroll');
    }
  }
);

export const processPayrollAsync = createAsyncThunk(
  'payroll/process',
  async ({ employeeId, startDate, endDate }: { employeeId: number; startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const response = await payrollApi.processPayroll(employeeId, startDate, endDate);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to process payroll');
    }
  }
);

export const getPayrollHistoryAsync = createAsyncThunk(
  'payroll/getHistory',
  async (employeeId: number, { rejectWithValue }) => {
    try {
      const response = await payrollApi.getPayrollHistory(employeeId);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get payroll history');
    }
  }
);

const payrollSlice = createSlice({
  name: 'payroll',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setSelectedCycle: (state, action: PayloadAction<PayrollCycleDto | null>) => {
      state.selectedCycle = action.payload;
    },
    clearCycles: (state) => {
      state.cycles = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Calculate Payroll
      .addCase(calculatePayrollAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(calculatePayrollAsync.fulfilled, (state, action: PayloadAction<PayrollCycleDto>) => {
        state.isLoading = false;
        state.selectedCycle = action.payload;
        state.error = null;
      })
      .addCase(calculatePayrollAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Process Payroll
      .addCase(processPayrollAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(processPayrollAsync.fulfilled, (state, action: PayloadAction<PayrollCycleDto>) => {
        state.isLoading = false;
        state.cycles.unshift(action.payload);
        state.selectedCycle = action.payload;
        state.error = null;
      })
      .addCase(processPayrollAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Get Payroll History
      .addCase(getPayrollHistoryAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getPayrollHistoryAsync.fulfilled, (state, action: PayloadAction<PayrollCycleDto[]>) => {
        state.isLoading = false;
        state.cycles = action.payload;
        state.error = null;
      })
      .addCase(getPayrollHistoryAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setSelectedCycle, clearCycles } = payrollSlice.actions;
export default payrollSlice.reducer;
