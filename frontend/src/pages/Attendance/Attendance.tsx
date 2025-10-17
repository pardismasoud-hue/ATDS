import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Avatar,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  alpha,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  AccessTime as TimeIcon,
  CheckCircle as CheckInIcon,
  Cancel as CheckOutIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';

interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  totalHours: number;
  status: 'present' | 'late' | 'absent' | 'partial';
  notes?: string;
}

interface TodayAttendance {
  employeeId: string;
  employeeName: string;
  position: string;
  checkIn?: string;
  checkOut?: string;
  status: 'checked_in' | 'checked_out' | 'not_checked_in';
  avatar?: string;
}

const Attendance: React.FC = () => {
  const theme = useTheme();
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [todayAttendance, setTodayAttendance] = useState<TodayAttendance[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockRecords: AttendanceRecord[] = [
        {
          id: '1',
          employeeId: '1',
          employeeName: 'احمد محمدی',
          date: '2024-01-15',
          checkIn: '08:30',
          checkOut: '17:30',
          totalHours: 9,
          status: 'present',
        },
        {
          id: '2',
          employeeId: '2',
          employeeName: 'فاطمه احمدی',
          date: '2024-01-15',
          checkIn: '09:15',
          checkOut: '18:00',
          totalHours: 8.75,
          status: 'late',
        },
        {
          id: '3',
          employeeId: '3',
          employeeName: 'علی رضایی',
          date: '2024-01-15',
          checkIn: '',
          checkOut: '',
          totalHours: 0,
          status: 'absent',
        },
        {
          id: '4',
          employeeId: '4',
          employeeName: 'مریم حسینی',
          date: '2024-01-15',
          checkIn: '08:45',
          checkOut: '16:30',
          totalHours: 7.75,
          status: 'partial',
        },
      ];

      const mockTodayAttendance: TodayAttendance[] = [
        {
          employeeId: '1',
          employeeName: 'احمد محمدی',
          position: 'مدیر پروژه',
          checkIn: '08:30',
          status: 'checked_in',
        },
        {
          employeeId: '2',
          employeeName: 'فاطمه احمدی',
          position: 'طراح UI/UX',
          checkIn: '09:15',
          status: 'checked_in',
        },
        {
          employeeId: '3',
          employeeName: 'علی رضایی',
          position: 'توسعه‌دهنده',
          status: 'not_checked_in',
        },
        {
          employeeId: '4',
          employeeName: 'مریم حسینی',
          position: 'مدیر منابع انسانی',
          checkIn: '08:45',
          checkOut: '16:30',
          status: 'checked_out',
        },
      ];

      setAttendanceRecords(mockRecords);
      setTodayAttendance(mockTodayAttendance);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
      case 'checked_in':
        return 'success';
      case 'late':
        return 'warning';
      case 'absent':
      case 'not_checked_in':
        return 'error';
      case 'partial':
      case 'checked_out':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'present':
        return 'حاضر';
      case 'late':
        return 'تأخیر';
      case 'absent':
        return 'غایب';
      case 'partial':
        return 'نیمه‌روز';
      case 'checked_in':
        return 'ورود';
      case 'checked_out':
        return 'خروج';
      case 'not_checked_in':
        return 'ورود نکرده';
      default:
        return status;
    }
  };

  const handleCheckIn = (employeeId: string) => {
    // Simulate check-in
    setTodayAttendance(prev =>
      prev.map(emp =>
        emp.employeeId === employeeId
          ? { ...emp, checkIn: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }), status: 'checked_in' as const }
          : emp
      )
    );
  };

  const handleCheckOut = (employeeId: string) => {
    // Simulate check-out
    setTodayAttendance(prev =>
      prev.map(emp =>
        emp.employeeId === employeeId
          ? { ...emp, checkOut: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }), status: 'checked_out' as const }
          : emp
      )
    );
  };

  const filteredRecords = attendanceRecords.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Typography>در حال بارگذاری...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Paper
        elevation={2}
        sx={{
          p: 3,
          mb: 3,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
          borderRadius: 3,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
              مدیریت حضور و غیاب
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {new Date().toLocaleDateString('fa-IR')} - {new Date().toLocaleDateString('fa-IR', { weekday: 'long' })}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              sx={{ borderRadius: 2 }}
            >
              بروزرسانی
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              }}
            >
              ثبت دستی
            </Button>
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Today's Quick Check-in/out */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center' }}>
                <TimeIcon sx={{ mr: 1 }} />
                ورود/خروج امروز
              </Typography>
              <List sx={{ mt: 2 }}>
                {todayAttendance.map((employee, index) => (
                  <React.Fragment key={employee.employeeId}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                          {employee.employeeName.charAt(0)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={employee.employeeName}
                        secondary={employee.position}
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 'medium' }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                        {employee.checkIn && (
                          <Chip
                            label={`ورود: ${employee.checkIn}`}
                            size="small"
                            color="success"
                            variant="outlined"
                          />
                        )}
                        {employee.checkOut && (
                          <Chip
                            label={`خروج: ${employee.checkOut}`}
                            size="small"
                            color="info"
                            variant="outlined"
                          />
                        )}
                        {employee.status === 'not_checked_in' && (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            onClick={() => handleCheckIn(employee.employeeId)}
                            sx={{ minWidth: 'auto', px: 2 }}
                          >
                            ورود
                          </Button>
                        )}
                        {employee.status === 'checked_in' && (
                          <Button
                            size="small"
                            variant="contained"
                            color="warning"
                            onClick={() => handleCheckOut(employee.employeeId)}
                            sx={{ minWidth: 'auto', px: 2 }}
                          >
                            خروج
                          </Button>
                        )}
                      </Box>
                    </ListItem>
                    {index < todayAttendance.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Attendance Summary */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                خلاصه حضور امروز
              </Typography>
              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={6} sm={3}>
                  <Paper
                    elevation={1}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      bgcolor: alpha(theme.palette.success.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                    }}
                  >
                    <CheckInIcon color="success" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h4" color="success.main" fontWeight="bold">
                      {todayAttendance.filter(emp => emp.status === 'checked_in' || emp.status === 'checked_out').length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      حاضر
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Paper
                    elevation={1}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      bgcolor: alpha(theme.palette.warning.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                    }}
                  >
                    <WarningIcon color="warning" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h4" color="warning.main" fontWeight="bold">
                      {todayAttendance.filter(emp => emp.status === 'not_checked_in').length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      غایب
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Paper
                    elevation={1}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      bgcolor: alpha(theme.palette.info.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                    }}
                  >
                    <ScheduleIcon color="info" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h4" color="info.main" fontWeight="bold">
                      {todayAttendance.filter(emp => emp.checkIn && emp.checkIn > '09:00').length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      تأخیر
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Paper
                    elevation={1}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                    }}
                  >
                    <TrendingUpIcon color="primary" sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="h4" color="primary.main" fontWeight="bold">
                      92%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      نرخ حضور
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Attendance Records */}
      <Card sx={{ mt: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" fontWeight="bold">
              سوابق حضور و غیاب
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                placeholder="جستجو..."
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 200 }}
              />
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>وضعیت</InputLabel>
                <Select
                  value={filterStatus}
                  label="وضعیت"
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <MenuItem value="all">همه</MenuItem>
                  <MenuItem value="present">حاضر</MenuItem>
                  <MenuItem value="late">تأخیر</MenuItem>
                  <MenuItem value="absent">غایب</MenuItem>
                  <MenuItem value="partial">نیمه‌روز</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>کارمند</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>تاریخ</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>ورود</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>خروج</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>ساعات کار</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>وضعیت</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRecords.map((record) => (
                  <TableRow key={record.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar
                          sx={{
                            mr: 2,
                            bgcolor: theme.palette.primary.main,
                            width: 32,
                            height: 32,
                          }}
                        >
                          {record.employeeName.charAt(0)}
                        </Avatar>
                        <Typography variant="body2" fontWeight="medium">
                          {record.employeeName}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(record.date).toLocaleDateString('fa-IR')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color={record.checkIn ? 'text.primary' : 'text.secondary'}>
                        {record.checkIn || '-'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color={record.checkOut ? 'text.primary' : 'text.secondary'}>
                        {record.checkOut || '-'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {record.totalHours} ساعت
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusText(record.status)}
                        size="small"
                        color={getStatusColor(record.status) as any}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Attendance;