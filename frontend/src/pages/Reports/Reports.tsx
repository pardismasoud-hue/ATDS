import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Paper,
  useTheme,
  alpha,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Assessment as ReportsIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  CalendarToday as CalendarIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  AccessTime as TimeIcon,
  AccountBalance as PayrollIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';

interface ReportData {
  id: string;
  title: string;
  type: 'attendance' | 'payroll' | 'employee' | 'summary';
  period: string;
  generatedDate: string;
  status: 'ready' | 'generating' | 'error';
  size: string;
}

const Reports: React.FC = () => {
  const theme = useTheme();
  const [reports, setReports] = useState<ReportData[]>([]);
  const [selectedReportType, setSelectedReportType] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('2024-01');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockReports: ReportData[] = [
        {
          id: '1',
          title: 'گزارش حضور و غیاب ماهانه',
          type: 'attendance',
          period: '2024-01',
          generatedDate: '2024-01-31',
          status: 'ready',
          size: '2.3 MB',
        },
        {
          id: '2',
          title: 'گزارش حقوق و دستمزد',
          type: 'payroll',
          period: '2024-01',
          generatedDate: '2024-01-31',
          status: 'ready',
          size: '1.8 MB',
        },
        {
          id: '3',
          title: 'گزارش کارمندان',
          type: 'employee',
          period: '2024-01',
          generatedDate: '2024-01-30',
          status: 'ready',
          size: '1.2 MB',
        },
        {
          id: '4',
          title: 'گزارش خلاصه عملکرد',
          type: 'summary',
          period: '2024-01',
          generatedDate: '2024-01-29',
          status: 'ready',
          size: '3.1 MB',
        },
        {
          id: '5',
          title: 'گزارش حضور و غیاب هفتگی',
          type: 'attendance',
          period: '2024-W04',
          generatedDate: '2024-01-28',
          status: 'generating',
          size: '0.5 MB',
        },
      ];
      setReports(mockReports);
      setLoading(false);
    }, 1000);
  }, []);

  const getReportIcon = (type: string) => {
    switch (type) {
      case 'attendance':
        return <TimeIcon />;
      case 'payroll':
        return <PayrollIcon />;
      case 'employee':
        return <PeopleIcon />;
      case 'summary':
        return <TrendingUpIcon />;
      default:
        return <ReportsIcon />;
    }
  };

  const getReportTypeText = (type: string) => {
    switch (type) {
      case 'attendance':
        return 'حضور و غیاب';
      case 'payroll':
        return 'حقوق و دستمزد';
      case 'employee':
        return 'کارمندان';
      case 'summary':
        return 'خلاصه عملکرد';
      default:
        return type;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'success';
      case 'generating':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready':
        return 'آماده';
      case 'generating':
        return 'در حال تولید';
      case 'error':
        return 'خطا';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fa-IR');
  };

  const filteredReports = reports.filter(report => {
    return selectedReportType === 'all' || report.type === selectedReportType;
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
              گزارش‌ها و آمار
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              تولید و مدیریت گزارش‌های سیستم
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<EmailIcon />}
              sx={{ borderRadius: 2 }}
            >
              ارسال ایمیل
            </Button>
            <Button
              variant="contained"
              startIcon={<ReportsIcon />}
              sx={{
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              }}
            >
              تولید گزارش جدید
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <ReportsIcon color="primary" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h4" fontWeight="bold" color="primary.main">
                {reports.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                کل گزارش‌ها
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <TimeIcon color="success" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h4" fontWeight="bold" color="success.main">
                {reports.filter(r => r.type === 'attendance').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                گزارش حضور و غیاب
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <PayrollIcon color="info" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h4" fontWeight="bold" color="info.main">
                {reports.filter(r => r.type === 'payroll').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                گزارش حقوق
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent sx={{ p: 3, textAlign: 'center' }}>
              <TrendingUpIcon color="warning" sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h4" fontWeight="bold" color="warning.main">
                {reports.filter(r => r.status === 'ready').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                آماده دانلود
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Report Generation */}
      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            تولید گزارش جدید
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>نوع گزارش</InputLabel>
                <Select
                  value={selectedReportType}
                  label="نوع گزارش"
                  onChange={(e) => setSelectedReportType(e.target.value)}
                >
                  <MenuItem value="all">همه</MenuItem>
                  <MenuItem value="attendance">حضور و غیاب</MenuItem>
                  <MenuItem value="payroll">حقوق و دستمزد</MenuItem>
                  <MenuItem value="employee">کارمندان</MenuItem>
                  <MenuItem value="summary">خلاصه عملکرد</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="دوره زمانی"
                type="month"
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Button
                variant="contained"
                fullWidth
                startIcon={<ReportsIcon />}
                sx={{
                  height: '56px',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                }}
              >
                تولید گزارش
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Reports List */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" fontWeight="bold">
              لیست گزارش‌ها
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                placeholder="جستجو در گزارش‌ها..."
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 250 }}
              />
              <Button
                variant="outlined"
                startIcon={<FilterIcon />}
                sx={{ borderRadius: 2 }}
              >
                فیلتر
              </Button>
            </Box>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>نوع گزارش</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>عنوان</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>دوره</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>تاریخ تولید</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>حجم</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>وضعیت</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>عملیات</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredReports.map((report) => (
                  <TableRow key={report.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Box
                          sx={{
                            p: 1,
                            borderRadius: 2,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            mr: 2,
                          }}
                        >
                          {getReportIcon(report.type)}
                        </Box>
                        <Typography variant="body2" fontWeight="medium">
                          {getReportTypeText(report.type)}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {report.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {report.period}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {formatDate(report.generatedDate)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {report.size}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusText(report.status)}
                        size="small"
                        color={getStatusColor(report.status) as any}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        {report.status === 'ready' && (
                          <>
                            <IconButton size="small" color="primary">
                              <DownloadIcon />
                            </IconButton>
                            <IconButton size="small" color="default">
                              <PrintIcon />
                            </IconButton>
                          </>
                        )}
                        {report.status === 'generating' && (
                          <Typography variant="caption" color="text.secondary">
                            در حال تولید...
                          </Typography>
                        )}
                      </Box>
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

export default Reports;