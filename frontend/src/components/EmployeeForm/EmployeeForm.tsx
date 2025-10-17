import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Alert,
  CircularProgress,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { createEmployeeAsync, updateEmployeeAsync, clearError } from '../../store/slices/employeeSlice';
import { EmployeeDto, CreateEmployeeDto, UpdateEmployeeDto } from '../../types/api';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { faIR } from 'date-fns/locale';

interface EmployeeFormProps {
  employee?: EmployeeDto | null;
  onClose: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onClose }) => {
  const [formData, setFormData] = useState({
    employeeCode: '',
    firstName: '',
    lastName: '',
    ssn: '',
    hireDate: new Date(),
    storeId: 1,
    baseSalary: 0,
    transportationAllowance: 0,
    lunchAllowance: 0,
    childAllowance: 0,
    bonusPercent: 0,
    otherPercent: 0,
    isActive: true,
  });

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error } = useSelector((state: RootState) => state.employee);

  useEffect(() => {
    if (employee) {
      setFormData({
        employeeCode: employee.employeeCode,
        firstName: employee.firstName,
        lastName: employee.lastName,
        ssn: employee.ssn || '',
        hireDate: new Date(employee.hireDate),
        storeId: employee.storeId,
        baseSalary: employee.baseSalary,
        transportationAllowance: employee.transportationAllowance,
        lunchAllowance: employee.lunchAllowance,
        childAllowance: employee.childAllowance,
        bonusPercent: employee.bonusPercent,
        otherPercent: employee.otherPercent,
        isActive: employee.isActive,
      });
    }
  }, [employee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(clearError());

    const employeeData = {
      ...formData,
      hireDate: formData.hireDate.toISOString(),
    };

    if (employee) {
      const updateData: UpdateEmployeeDto = {
        ...employeeData,
        id: employee.id,
      };
      dispatch(updateEmployeeAsync({ id: employee.id, employee: updateData }));
    } else {
      const createData: CreateEmployeeDto = employeeData;
      dispatch(createEmployeeAsync(createData));
    }

    // Close form after successful submission
    setTimeout(() => {
      if (!error) {
        onClose();
      }
    }, 1000);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={faIR}>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="کد کارمند"
              name="employeeCode"
              value={formData.employeeCode}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="نام"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="نام خانوادگی"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="کد ملی"
              name="ssn"
              value={formData.ssn}
              onChange={handleChange}
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DatePicker
              label="تاریخ استخدام"
              value={formData.hireDate}
              onChange={(date) => setFormData({ ...formData, hireDate: date || new Date() })}
              disabled={isLoading}
              renderInput={(params) => <TextField {...params} fullWidth />}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>فروشگاه</InputLabel>
              <Select
                name="storeId"
                value={formData.storeId}
                onChange={(e) => setFormData({ ...formData, storeId: e.target.value as number })}
                disabled={isLoading}
              >
                <MenuItem value={1}>شعبه مرکزی</MenuItem>
                <MenuItem value={2}>شعبه شمال</MenuItem>
                <MenuItem value={3}>شعبه جنوب</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="حقوق پایه"
              name="baseSalary"
              type="number"
              value={formData.baseSalary}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="حق ایاب و ذهاب"
              name="transportationAllowance"
              type="number"
              value={formData.transportationAllowance}
              onChange={handleChange}
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="حق ناهار"
              name="lunchAllowance"
              type="number"
              value={formData.lunchAllowance}
              onChange={handleChange}
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="حق اولاد"
              name="childAllowance"
              type="number"
              value={formData.childAllowance}
              onChange={handleChange}
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="درصد پاداش فروش"
              name="bonusPercent"
              type="number"
              value={formData.bonusPercent}
              onChange={handleChange}
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="درصد سایر مزایا"
              name="otherPercent"
              type="number"
              value={formData.otherPercent}
              onChange={handleChange}
              disabled={isLoading}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  disabled={isLoading}
                />
              }
              label="فعال"
            />
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            onClick={onClose}
            disabled={isLoading}
          >
            انصراف
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
          >
            {isLoading ? (
              <CircularProgress size={24} />
            ) : (
              employee ? 'ویرایش' : 'افزودن'
            )}
          </Button>
        </Box>
      </Box>
    </LocalizationProvider>
  );
};

export default EmployeeForm;
