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
  LinearProgress,
} from '@mui/material';
import {
  AccountBalance as PayrollIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Add as AddIcon,
  Person as PersonIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  AttachMoney as MoneyIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
} from '@mui/icons-material';

interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  position: string;
  baseSalary: number;
  overtime: number;
  bonus: number;
  deductions: number;
  netSalary: number;
  period: string;
  status: 'pending' | 'approved' | 'paid' | 'rejected';
  payDate?: string;
}

interface PayrollSummary {
  totalEmployees: number;
  totalGrossSalary: number;
  totalDeductions: number;
  totalNetSalary: number;
  pendingPayments: number;
  paidThisMonth: number;
}

const Payroll: React.FC = () => {
  const theme = useTheme();
  const [payrollRecords, setPayrollRecords] = useState<PayrollRecord[]>([]);
  const [summary, setSummary] = useState<PayrollSummary>({
    totalEmployees: 0,
    totalGrossSalary: 0,
    totalDeductions: 0,
    totalNetSalary: 0,
    pendingPayments: 0,
    paidThisMonth: 0,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockRecords: PayrollRecord[] = [
        {
          id: '1',
          employeeId: '1',
          employeeName: 'احمد محمدی',
          position: 'مدیر پروژه',
          baseSalary: 15000000,
          overtime: 2000000,
          bonus: 1000000,
          deductions: 500000,
          netSalary: 17500000,
          period: '2024-01',
          status: 'paid',
          payDate: '2024-01-31',
        },
        {
          id: '2',
          employeeId: '2',
          employeeName: 'فاطمه احمدی',
          position: 'طراح UI/UX',
          baseSalary: 12000000,
          overtime: 0,
          bonus: 500000,
          deductions: 300000,
          netSalary: 12200000,
          period: '2024-01',
          status: 'approved',
        },
        {
          id: '3',
          employeeId: '3',
          employeeName: 'علی رضایی',
          position: 'توسعه‌دهنده',
          baseSalary: 18000000,
          overtime: 3000000,
          bonus: 2000000,
          deductions: 800000,
          netSalary: 22200000,
          period: '2024-01',
          status: 'pending',
        },
        {
          id: '4',
          employeeId: '4',
          employeeName: 'مریم حسینی',
          position: 'مدیر منابع انسانی',
          baseSalary: 20000000,
          overtime: 0,
          bonus: 0,
          deductions: 1000000,
          netSalary: 19000000,
          period: '2024-01',
          status: 'paid',
          payDate: '2024-01-31',
        },
        {
          id: '5',
          employeeId: '5',
          employeeName: 'حسن کریمی',
          position: 'حسابدار',
          baseSalary: 10000000,
          overtime: 500000,
          bonus: 0,
          deductions: 200000,
          netSalary: 10300000,
          period: '2024-01',
          status: 'rejected',
        },
      ];

      const mockSummary: PayrollSummary = {
        totalEmployees: 5,
        totalGrossSalary: 75000000,
        totalDeductions: 2800000,
        totalNetSalary: 72200000,
        pendingPayments: 2,
        paidThisMonth: 3,
      };

      setPayrollRecords(mockRecords);
      setSummary(mockSummary);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'approved':
        return 'info';
      case 'pending':
        return 'warning';
      case 'rejected':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid':
        return 'پرداخت شده';
      case 'approved':
        return 'تأیید شده';
      case 'pending':
        return 'در انتظار';
      case 'rejected':
        return 'رد شده';
      default:
        return status;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR');
  };

  const filteredRecords = payrollRecords.filter(record => {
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
              مدیریت حقوق و دستمزد
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              دوره: {selectedPeriod} - {summary.totalEmployees} کارمند
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              sx={{ borderRadius: 2 }}
            >
              گزارش
            </Button>
            <Button
              variant="outlined"
              startIcon={<PrintIcon />}
              sx={{ borderRadius: 2 }}
            >
              چاپ
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              }}
            >
              محاسبه حقوق
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2, textAlign: 'center' }}>
              <PersonIcon color="primary" sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold" color="primary.main">
                {summary.totalEmployees}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                کل کارمندان
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2, textAlign: 'center' }}>
              <MoneyIcon color="success" sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold" color="success.main">
                {formatCurrency(summary.totalGrossSalary)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                حقوق ناخالص
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2, textAlign: 'center' }}>
              <TrendingDownIcon color="error" sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold" color="error.main">
                {formatCurrency(summary.totalDeductions)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                کسورات
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2, textAlign: 'center' }}>
              <TrendingUpIcon color="info" sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold" color="info.main">
                {formatCurrency(summary.totalNetSalary)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                حقوق خالص
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2, textAlign: 'center' }}>
              <ScheduleIcon color="warning" sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold" color="warning.main">
                {summary.pendingPayments}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                در انتظار
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 2, textAlign: 'center' }}>
              <CheckCircleIcon color="success" sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="h5" fontWeight="bold" color="success.main">
                {summary.paidThisMonth}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                پرداخت شده
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Payroll Progress */}
      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            پیشرفت پرداخت حقوق این ماه
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                {summary.paidThisMonth} از {summary.totalEmployees} کارمند
              </Typography>
              <Typography variant="body2" fontWeight="bold">
                {Math.round((summary.paidThisMonth / summary.totalEmployees) * 100)}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={(summary.paidThisMonth / summary.totalEmployees) * 100}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                '& .MuiLinearProgress-bar': {
                  bgcolor: theme.palette.primary.main,
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Payroll Records */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" fontWeight="bold">
              لیست حقوق و دستمزد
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
                  <MenuItem value="paid">پرداخت شده</MenuItem>
                  <MenuItem value="approved">تأیید شده</MenuItem>
                  <MenuItem value="pending">در انتظار</MenuItem>
                  <MenuItem value="rejected">رد شده</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>کارمند</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>حقوق پایه</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>اضافه‌کار</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>پاداش</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>کسورات</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>حقوق خالص</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>وضعیت</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>تاریخ پرداخت</TableCell>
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
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {record.employeeName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {record.position}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {formatCurrency(record.baseSalary)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color={record.overtime > 0 ? 'success.main' : 'text.secondary'}>
                        {formatCurrency(record.overtime)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color={record.bonus > 0 ? 'success.main' : 'text.secondary'}>
                        {formatCurrency(record.bonus)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color={record.deductions > 0 ? 'error.main' : 'text.secondary'}>
                        {formatCurrency(record.deductions)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold" color="primary.main">
                        {formatCurrency(record.netSalary)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusText(record.status)}
                        size="small"
                        color={getStatusColor(record.status) as any}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {record.payDate ? formatDate(record.payDate) : '-'}
                      </Typography>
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

export default Payroll;