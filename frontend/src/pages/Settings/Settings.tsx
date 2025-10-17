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
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Chip,
} from '@mui/material';
import {
  Settings as SettingsIcon,
  Person as PersonIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Business as BusinessIcon,
  Language as LanguageIcon,
  Palette as PaletteIcon,
  Save as SaveIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  avatar?: string;
}

interface SystemSettings {
  companyName: string;
  workingHours: {
    start: string;
    end: string;
  };
  overtimeRate: number;
  leaveDays: number;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  language: string;
  theme: 'light' | 'dark' | 'auto';
}

const Settings: React.FC = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    firstName: 'احمد',
    lastName: 'محمدی',
    email: 'ahmad.mohammadi@company.com',
    phone: '09123456789',
    position: 'مدیر سیستم',
    department: 'IT',
  });
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    companyName: 'شرکت نمونه',
    workingHours: {
      start: '08:00',
      end: '17:00',
    },
    overtimeRate: 1.5,
    leaveDays: 30,
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
    language: 'fa',
    theme: 'light',
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setUserProfile(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSystemSettingChange = (field: keyof SystemSettings, value: any) => {
    setSystemSettings(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNotificationChange = (type: keyof SystemSettings['notifications'], value: boolean) => {
    setSystemSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: value,
      },
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Show success message
    }, 1000);
  };

  const tabs = [
    { id: 'profile', label: 'پروفایل کاربری', icon: <PersonIcon /> },
    { id: 'security', label: 'امنیت', icon: <SecurityIcon /> },
    { id: 'notifications', label: 'اعلان‌ها', icon: <NotificationsIcon /> },
    { id: 'company', label: 'شرکت', icon: <BusinessIcon /> },
    { id: 'system', label: 'سیستم', icon: <SettingsIcon /> },
  ];

  const renderProfileTab = () => (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          اطلاعات شخصی
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="نام"
              value={userProfile.firstName}
              onChange={(e) => handleProfileChange('firstName', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="نام خانوادگی"
              value={userProfile.lastName}
              onChange={(e) => handleProfileChange('lastName', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="ایمیل"
              type="email"
              value={userProfile.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="شماره تلفن"
              value={userProfile.phone}
              onChange={(e) => handleProfileChange('phone', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="سمت"
              value={userProfile.position}
              onChange={(e) => handleProfileChange('position', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="دپارتمان"
              value={userProfile.department}
              onChange={(e) => handleProfileChange('department', e.target.value)}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderSecurityTab = () => (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          امنیت و رمز عبور
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="رمز عبور فعلی"
              type="password"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="رمز عبور جدید"
              type="password"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="تأیید رمز عبور جدید"
              type="password"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Button
              variant="contained"
              fullWidth
              sx={{ height: '56px' }}
            >
              تغییر رمز عبور
            </Button>
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
        <Typography variant="h6" gutterBottom fontWeight="bold">
          ورودهای اخیر
        </Typography>
        <List>
          <ListItem>
            <ListItemText
              primary="ورود موفق"
              secondary="امروز - 08:30 - مرورگر Chrome"
            />
            <Chip label="موفق" color="success" size="small" />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="ورود موفق"
              secondary="دیروز - 09:15 - مرورگر Firefox"
            />
            <Chip label="موفق" color="success" size="small" />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="تلاش ناموفق"
              secondary="3 روز پیش - 14:20 - مرورگر Safari"
            />
            <Chip label="ناموفق" color="error" size="small" />
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );

  const renderNotificationsTab = () => (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          تنظیمات اعلان‌ها
        </Typography>
        <List>
          <ListItem>
            <ListItemText
              primary="اعلان‌های ایمیل"
              secondary="دریافت اعلان‌ها از طریق ایمیل"
            />
            <ListItemSecondaryAction>
              <Switch
                checked={systemSettings.notifications.email}
                onChange={(e) => handleNotificationChange('email', e.target.checked)}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <ListItem>
            <ListItemText
              primary="اعلان‌های پیامک"
              secondary="دریافت اعلان‌ها از طریق پیامک"
            />
            <ListItemSecondaryAction>
              <Switch
                checked={systemSettings.notifications.sms}
                onChange={(e) => handleNotificationChange('sms', e.target.checked)}
              />
            </ListItemSecondaryAction>
          </ListItem>
          <ListItem>
            <ListItemText
              primary="اعلان‌های مرورگر"
              secondary="دریافت اعلان‌ها در مرورگر"
            />
            <ListItemSecondaryAction>
              <Switch
                checked={systemSettings.notifications.push}
                onChange={(e) => handleNotificationChange('push', e.target.checked)}
              />
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );

  const renderCompanyTab = () => (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          اطلاعات شرکت
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="نام شرکت"
              value={systemSettings.companyName}
              onChange={(e) => handleSystemSettingChange('companyName', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="ساعات کاری - شروع"
              type="time"
              value={systemSettings.workingHours.start}
              onChange={(e) => handleSystemSettingChange('workingHours', {
                ...systemSettings.workingHours,
                start: e.target.value,
              })}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="ساعات کاری - پایان"
              type="time"
              value={systemSettings.workingHours.end}
              onChange={(e) => handleSystemSettingChange('workingHours', {
                ...systemSettings.workingHours,
                end: e.target.value,
              })}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="نرخ اضافه‌کار"
              type="number"
              value={systemSettings.overtimeRate}
              onChange={(e) => handleSystemSettingChange('overtimeRate', parseFloat(e.target.value))}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="روزهای مرخصی سالانه"
              type="number"
              value={systemSettings.leaveDays}
              onChange={(e) => handleSystemSettingChange('leaveDays', parseInt(e.target.value))}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderSystemTab = () => (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          تنظیمات سیستم
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>زبان</InputLabel>
              <Select
                value={systemSettings.language}
                label="زبان"
                onChange={(e) => handleSystemSettingChange('language', e.target.value)}
              >
                <MenuItem value="fa">فارسی</MenuItem>
                <MenuItem value="en">English</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>تم</InputLabel>
              <Select
                value={systemSettings.theme}
                label="تم"
                onChange={(e) => handleSystemSettingChange('theme', e.target.value)}
              >
                <MenuItem value="light">روشن</MenuItem>
                <MenuItem value="dark">تیره</MenuItem>
                <MenuItem value="auto">خودکار</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'security':
        return renderSecurityTab();
      case 'notifications':
        return renderNotificationsTab();
      case 'company':
        return renderCompanyTab();
      case 'system':
        return renderSystemTab();
      default:
        return renderProfileTab();
    }
  };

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
              تنظیمات سیستم
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              مدیریت تنظیمات کاربری و سیستم
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            disabled={loading}
            sx={{
              borderRadius: 2,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            }}
          >
            {loading ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Sidebar */}
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 0 }}>
              <List>
                {tabs.map((tab) => (
                  <ListItem
                    key={tab.id}
                    button
                    selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    sx={{
                      borderRadius: 2,
                      mx: 1,
                      my: 0.5,
                      '&.Mui-selected': {
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        '&:hover': {
                          bgcolor: alpha(theme.palette.primary.main, 0.2),
                        },
                      },
                    }}
                  >
                    <Box sx={{ mr: 2, color: activeTab === tab.id ? 'primary.main' : 'text.secondary' }}>
                      {tab.icon}
                    </Box>
                    <ListItemText
                      primary={tab.label}
                      primaryTypographyProps={{
                        fontWeight: activeTab === tab.id ? 'bold' : 'normal',
                        color: activeTab === tab.id ? 'primary.main' : 'text.primary',
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Content */}
        <Grid item xs={12} md={9}>
          {renderTabContent()}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Settings;