import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AttendanceRecordDto, RecordAttendanceDto, AttendanceFilterDto } from '../../types/api';
import { attendanceApi } from '../../services/api';

interface AttendanceState {
  records: AttendanceRecordDto[];
  todayAttendance: AttendanceRecordDto[];
  isLoading: boolean;
  error: string | null;
}

const initialState: AttendanceState = {
  records: [],
  todayAttendance: [],
  isLoading: false,
  error: null,
};

export const recordAttendanceAsync = createAsyncThunk(
  'attendance/record',
  async (attendance: RecordAttendanceDto, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.recordAttendance(attendance);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to record attendance');
    }
  }
);

export const getAttendanceRecordsAsync = createAsyncThunk(
  'attendance/getRecords',
  async (filter: AttendanceFilterDto, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.getAttendanceRecords(filter);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get attendance records');
    }
  }
);

export const getTodayAttendanceAsync = createAsyncThunk(
  'attendance/getToday',
  async (_, { rejectWithValue }) => {
    try {
      const response = await attendanceApi.getTodayAttendance();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get today attendance');
    }
  }
);

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearRecords: (state) => {
      state.records = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Record Attendance
      .addCase(recordAttendanceAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(recordAttendanceAsync.fulfilled, (state, action: PayloadAction<AttendanceRecordDto>) => {
        state.isLoading = false;
        state.todayAttendance.unshift(action.payload);
        state.error = null;
      })
      .addCase(recordAttendanceAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Get Attendance Records
      .addCase(getAttendanceRecordsAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAttendanceRecordsAsync.fulfilled, (state, action: PayloadAction<AttendanceRecordDto[]>) => {
        state.isLoading = false;
        state.records = action.payload;
        state.error = null;
      })
      .addCase(getAttendanceRecordsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Get Today Attendance
      .addCase(getTodayAttendanceAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getTodayAttendanceAsync.fulfilled, (state, action: PayloadAction<AttendanceRecordDto[]>) => {
        state.isLoading = false;
        state.todayAttendance = action.payload;
        state.error = null;
      })
      .addCase(getTodayAttendanceAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearRecords } = attendanceSlice.actions;
export default attendanceSlice.reducer;
