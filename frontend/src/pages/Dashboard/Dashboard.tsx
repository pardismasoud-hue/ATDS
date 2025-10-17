import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  LinearProgress,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  IconButton,
  useTheme,
  alpha,
} from '@mui/material';
import {
  People as PeopleIcon,
  AccessTime as TimeIcon,
  AccountBalance as PayrollIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

interface DashboardStats {
  totalEmployees: number;
  presentToday: number;
  absentToday: number;
  monthlyPayroll: number;
  attendanceRate: number;
}

interface RecentActivity {
  id: string;
  type: 'checkin' | 'checkout' | 'leave' | 'payroll';
  employee: string;
  time: string;
  status: 'success' | 'warning' | 'info';
}

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const { user } = useSelector((state: RootState) => state.auth);
  
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 0,
    presentToday: 0,
    absentToday: 0,
    monthlyPayroll: 0,
    attendanceRate: 0,
  });

  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalEmployees: 156,
        presentToday: 142,
        absentToday: 14,
        monthlyPayroll: 125000000,
        attendanceRate: 91,
      });

      setRecentActivities([
        {
          id: '1',
          type: 'checkin',
          employee: 'احمد محمدی',
          time: '08:30',
          status: 'success',
        },
        {
          id: '2',
          type: 'checkout',
          employee: 'فاطمه احمدی',
          time: '17:45',
          status: 'success',
        },
        {
          id: '3',
          type: 'leave',
          employee: 'علی رضایی',
          time: '14:20',
          status: 'warning',
        },
        {
          id: '4',
          type: 'payroll',
          employee: 'مریم حسینی',
          time: '09:15',
          status: 'info',
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    subtitle?: string;
    progress?: number;
  }> = ({ title, value, icon, color, subtitle, progress }) => (
    <Card
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(color, 0.1)} 0%, ${alpha(color, 0.05)} 100%)`,
        border: `1px solid ${alpha(color, 0.2)}`,
        borderRadius: 3,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8],
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: color,
              mr: 2,
              width: 56,
              height: 56,
            }}
          >
            {icon}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" component="div" fontWeight="bold" color={color}>
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
        {progress !== undefined && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                نرخ حضور
              </Typography>
              <Typography variant="body2" fontWeight="bold">
                {progress}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: alpha(color, 0.1),
                '& .MuiLinearProgress-bar': {
                  bgcolor: color,
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        )}
      </CardContent>
    </Card>
  );

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'checkin':
        return <CheckCircleIcon color="success" />;
      case 'checkout':
        return <ScheduleIcon color="info" />;
      case 'leave':
        return <WarningIcon color="warning" />;
      case 'payroll':
        return <PayrollIcon color="primary" />;
      default:
        return <TimeIcon />;
    }
  };

  const getActivityText = (activity: RecentActivity) => {
    switch (activity.type) {
      case 'checkin':
        return `ورود: ${activity.employee}`;
      case 'checkout':
        return `خروج: ${activity.employee}`;
      case 'leave':
        return `مرخصی: ${activity.employee}`;
      case 'payroll':
        return `پرداخت حقوق: ${activity.employee}`;
      default:
        return activity.employee;
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <LinearProgress sx={{ width: '50%' }} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Welcome Section */}
      <Paper
        elevation={2}
        sx={{
          p: 3,
          mb: 4,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
          borderRadius: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
              خوش آمدید، {user?.firstName || user?.username}!
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              امروز {new Date().toLocaleDateString('fa-IR')} است. وضعیت سیستم را بررسی کنید.
            </Typography>
          </Box>
          <IconButton
            size="large"
            sx={{
              bgcolor: theme.palette.primary.main,
              color: 'white',
              '&:hover': {
                bgcolor: theme.palette.primary.dark,
              },
            }}
          >
            <RefreshIcon />
          </IconButton>
        </Box>
      </Paper>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="کل کارمندان"
            value={stats.totalEmployees}
            icon={<PeopleIcon />}
            color={theme.palette.primary.main}
            subtitle="فعال در سیستم"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="حاضر امروز"
            value={stats.presentToday}
            icon={<CheckCircleIcon />}
            color={theme.palette.success.main}
            subtitle={`از ${stats.totalEmployees} نفر`}
            progress={Math.round((stats.presentToday / stats.totalEmployees) * 100)}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="غایب امروز"
            value={stats.absentToday}
            icon={<WarningIcon />}
            color={theme.palette.warning.main}
            subtitle="نیاز به بررسی"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="حقوق ماهانه"
            value={`${(stats.monthlyPayroll / 1000000).toFixed(1)}M`}
            icon={<PayrollIcon />}
            color={theme.palette.info.main}
            subtitle="تومان"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Attendance Rate Chart */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                نرخ حضور هفتگی
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <TrendingUpIcon color="success" sx={{ mr: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  روند مثبت در این هفته
                </Typography>
              </Box>
              <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h3" color="primary" fontWeight="bold">
                  {stats.attendanceRate}%
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                {['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه'].map((day, index) => (
                  <Box key={day} sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">
                      {day}
                    </Typography>
                    <Box
                      sx={{
                        width: 8,
                        height: Math.random() * 60 + 20,
                        bgcolor: theme.palette.primary.main,
                        borderRadius: 1,
                        mt: 1,
                        mx: 'auto',
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activities */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                فعالیت‌های اخیر
              </Typography>
              <List sx={{ mt: 2 }}>
                {recentActivities.map((activity, index) => (
                  <React.Fragment key={activity.id}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                          {getActivityIcon(activity.type)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={getActivityText(activity)}
                        secondary={activity.time}
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 'medium' }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    {index < recentActivities.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;