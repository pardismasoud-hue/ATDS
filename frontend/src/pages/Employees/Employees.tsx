import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, InputGroup, Badge, Modal, Alert } from 'react-bootstrap';

// Persian Date Picker Component
const PersianDatePicker: React.FC<{
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder = "انتخاب تاریخ" }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [currentYear, setCurrentYear] = useState(1402);
  const [currentMonth, setCurrentMonth] = useState(1);

  const persianMonths = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ];

  const persianDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

  const getDaysInMonth = (year: number, month: number) => {
    if (month <= 6) return 31;
    if (month <= 11) return 30;
    return ((year % 4) === 3) ? 30 : 29;
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    const firstDay = new Date(year + 621, month - 1, 1).getDay();
    return (firstDay + 1) % 7;
  };

  const handleDateSelect = (day: number) => {
    const dateStr = `${currentYear}/${currentMonth.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
    onChange(dateStr);
    setShowCalendar(false);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<td key={`empty-${i}`}></td>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = value === `${currentYear}/${currentMonth.toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
      days.push(
        <td key={day} className="text-center">
          <Button
            variant={isSelected ? "primary" : "outline-secondary"}
            size="sm"
            onClick={() => handleDateSelect(day)}
            className="w-100"
          >
            {day}
          </Button>
        </td>
      );
    }

    return days;
  };

  return (
    <div className="position-relative">
      <Form.Control
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onClick={() => setShowCalendar(!showCalendar)}
        readOnly
        className="rtl"
      />
      {showCalendar && (
        <div className="position-absolute bg-white border shadow-lg p-3" style={{ zIndex: 1000, top: '100%', left: 0, minWidth: '300px' }}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Button variant="outline-secondary" size="sm" onClick={() => setCurrentYear(currentYear - 1)}>
              ‹‹
            </Button>
            <span className="fw-bold">{currentYear}</span>
            <Button variant="outline-secondary" size="sm" onClick={() => setCurrentYear(currentYear + 1)}>
              ››
            </Button>
          </div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Button variant="outline-secondary" size="sm" onClick={() => setCurrentMonth(currentMonth > 1 ? currentMonth - 1 : 12)}>
              ‹
            </Button>
            <span className="fw-bold">{persianMonths[currentMonth - 1]}</span>
            <Button variant="outline-secondary" size="sm" onClick={() => setCurrentMonth(currentMonth < 12 ? currentMonth + 1 : 1)}>
              ›
            </Button>
          </div>
          <Table size="sm" className="mb-0">
            <thead>
              <tr>
                {persianDays.map((day, index) => (
                  <th key={index} className="text-center">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }, (_, weekIndex) => (
                <tr key={weekIndex}>
                  {Array.from({ length: 7 }, (_, dayIndex) => {
                    const dayNumber = weekIndex * 7 + dayIndex - getFirstDayOfMonth(currentYear, currentMonth) + 1;
                    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
                    
                    if (dayNumber < 1 || dayNumber > daysInMonth) {
                      return <td key={dayIndex}></td>;
                    }
                    
                    const isSelected = value === `${currentYear}/${currentMonth.toString().padStart(2, '0')}/${dayNumber.toString().padStart(2, '0')}`;
                    return (
                      <td key={dayIndex} className="text-center">
                        <Button
                          variant={isSelected ? "primary" : "outline-secondary"}
                          size="sm"
                          onClick={() => handleDateSelect(dayNumber)}
                          className="w-100"
                        >
                          {dayNumber}
                        </Button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
};

interface Employee {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  ssn?: string;
  hireDate: string;
  storeId: number;
  baseSalary: number;
  transportationAllowance: number;
  lunchAllowance: number;
  childAllowance: number;
  bonusPercent: number;
  otherPercent: number;
  isActive: boolean;
  createdAt: string;
  // Additional fields for display
  name?: string;
  position?: string;
  department?: string;
  phone?: string;
  email?: string;
  cardNumber?: string;
  shebaNumber?: string;
  bankName?: string;
}

const Employees: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'danger' | ''>('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load employees from API
  const loadEmployees = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        // If no token, try to login first
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'admin',
            password: 'admin123'
          })
        });
        
        if (loginResponse.ok) {
          const loginData = await loginResponse.json();
          localStorage.setItem('token', loginData.token);
          localStorage.setItem('refreshToken', loginData.refreshToken);
        } else {
          console.error('Failed to login for loading employees');
          return;
        }
      }

      const response = await fetch('/api/employees', {
        headers: { 
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const apiEmployees = await response.json();
        const displayEmployees = apiEmployees.map((emp: any) => ({
          ...emp,
          name: `${emp.firstName} ${emp.lastName}`,
          position: 'کارمند',
          department: 'عمومی',
          phone: '',
          email: '',
          cardNumber: '',
          shebaNumber: '',
          bankName: ''
        }));
        setEmployees(displayEmployees);
      }
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load employees on component mount
  React.useEffect(() => {
    loadEmployees();
  }, []);

  const [employees, setEmployees] = useState<Employee[]>([
    { 
      id: 1, 
      name: 'احمد محمدی', 
      position: 'برنامه‌نویس', 
      department: 'IT', 
      status: 'active', 
      phone: '09123456789',
      email: 'ahmad@company.com',
      cardNumber: '1234567890123456',
      shebaNumber: 'IR123456789012345678901234',
      bankName: 'بانک ملی',
      hireDate: '1402/01/15',
      salary: 15000000
    },
    { 
      id: 2, 
      name: 'فاطمه احمدی', 
      position: 'طراح', 
      department: 'Design', 
      status: 'active', 
      phone: '09123456788',
      email: 'fateme@company.com',
      cardNumber: '2345678901234567',
      shebaNumber: 'IR234567890123456789012345',
      bankName: 'بانک صادرات',
      hireDate: '1402/02/20',
      salary: 12000000
    },
    { 
      id: 3, 
      name: 'علی رضایی', 
      position: 'مدیر پروژه', 
      department: 'Management', 
      status: 'inactive', 
      phone: '09123456787',
      email: 'ali@company.com',
      cardNumber: '3456789012345678',
      shebaNumber: 'IR345678901234567890123456',
      bankName: 'بانک ملت',
      hireDate: '1401/12/10',
      salary: 18000000
    },
    { 
      id: 4, 
      name: 'مریم حسینی', 
      position: 'تحلیلگر', 
      department: 'Analytics', 
      status: 'active', 
      phone: '09123456786',
      email: 'maryam@company.com',
      cardNumber: '4567890123456789',
      shebaNumber: 'IR456789012345678901234567',
      bankName: 'بانک پارسیان',
      hireDate: '1402/03/05',
      salary: 14000000
    },
    { 
      id: 5, 
      name: 'حسن کریمی', 
      position: 'توسعه‌دهنده', 
      department: 'IT', 
      status: 'active', 
      phone: '09123456785',
      email: 'hasan@company.com',
      cardNumber: '5678901234567890',
      shebaNumber: 'IR567890123456789012345678',
      bankName: 'بانک تجارت',
      hireDate: '1402/04/12',
      salary: 16000000
    },
  ]);

  const [newEmployee, setNewEmployee] = useState<Partial<Employee>>({
    employeeCode: '',
    firstName: '',
    lastName: '',
    ssn: '',
    hireDate: '',
    storeId: 1, // Default store ID
    baseSalary: 0,
    transportationAllowance: 0,
    lunchAllowance: 0,
    childAllowance: 0,
    bonusPercent: 0,
    otherPercent: 0,
    // Additional fields for display
    name: '',
    position: '',
    department: '',
    phone: '',
    email: '',
    cardNumber: '',
    shebaNumber: '',
    bankName: ''
  });

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.phone.includes(searchTerm)
  );

  const handleViewEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowViewModal(true);
  };

  const handleAddEmployee = async () => {
    // Check if user is authenticated, if not, try to login
    const token = localStorage.getItem('token');
    if (!token) {
      try {
        setAlertMessage('در حال ورود به سیستم...');
        setAlertType('info');
        
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'admin',
            password: 'admin123'
          })
        });
        
        if (loginResponse.ok) {
          const loginData = await loginResponse.json();
          localStorage.setItem('token', loginData.token);
          localStorage.setItem('refreshToken', loginData.refreshToken);
          setAlertMessage('ورود موفق. حالا می‌توانید کارمند اضافه کنید');
          setAlertType('success');
        } else {
          setAlertMessage('خطا در ورود به سیستم');
          setAlertType('danger');
          setTimeout(() => {
            setAlertMessage('');
            setAlertType('');
          }, 3000);
          return;
        }
      } catch (error) {
        setAlertMessage('خطا در اتصال به سرور');
        setAlertType('danger');
        setTimeout(() => {
          setAlertMessage('');
          setAlertType('');
        }, 3000);
        return;
      }
    }
    
    setNewEmployee({
      employeeCode: '',
      firstName: '',
      lastName: '',
      ssn: '',
      hireDate: '',
      storeId: 1,
      baseSalary: 0,
      transportationAllowance: 0,
      lunchAllowance: 0,
      childAllowance: 0,
      bonusPercent: 0,
      otherPercent: 0,
      name: '',
      position: '',
      department: '',
      phone: '',
      email: '',
      cardNumber: '',
      shebaNumber: '',
      bankName: ''
    });
    setShowAddModal(true);
  };

  const handleSaveEmployee = async () => {
    // Validation
    if (!newEmployee.firstName || !newEmployee.lastName || !newEmployee.employeeCode || !newEmployee.hireDate || !newEmployee.baseSalary) {
      setAlertMessage('لطفاً فیلدهای اجباری را پر کنید');
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
      return;
    }

    // Validate SSN (کد ملی) - must be exactly 10 digits
    if (newEmployee.ssn && (newEmployee.ssn.length !== 10 || !/^\d{10}$/.test(newEmployee.ssn))) {
      setAlertMessage('کد ملی باید دقیقاً 10 رقم باشد');
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
      return;
    }

    // Check for duplicate SSN
    if (newEmployee.ssn && employees.some(emp => emp.ssn === newEmployee.ssn)) {
      setAlertMessage('کد ملی تکراری است. لطفاً کد ملی دیگری وارد کنید');
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
      return;
    }

    // Check for duplicate employee code
    if (employees.some(emp => emp.employeeCode === newEmployee.employeeCode)) {
      setAlertMessage('کد کارمند تکراری است. لطفاً کد کارمند دیگری وارد کنید');
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
      return;
    }

    // Validate card number
    if (newEmployee.cardNumber && newEmployee.cardNumber.length !== 16) {
      setAlertMessage('شماره کارت باید دقیقاً 16 رقم باشد');
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
      return;
    }

    // Validate sheba number
    if (newEmployee.shebaNumber && newEmployee.shebaNumber.length !== 26) {
      setAlertMessage('شماره شبا باید دقیقاً 26 کاراکتر باشد (IR + 24 رقم)');
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
      return;
    }

    try {
      setIsSaving(true);
      setAlertMessage('در حال ذخیره در دیتابیس...');
      setAlertType('success');
      
      // Convert Persian date to Gregorian date
      const convertPersianToGregorian = (persianDate: string) => {
        if (!persianDate) return new Date().toISOString();
        
        // Simple conversion for demo - in production use a proper library
        const [year, month, day] = persianDate.split('/').map(Number);
        const gregorianYear = year + 621;
        const gregorianDate = new Date(gregorianYear, month - 1, day);
        return gregorianDate.toISOString();
      };

      // Create employee data for API
      const createEmployeeData = {
        employeeCode: newEmployee.employeeCode!,
        firstName: newEmployee.firstName!,
        lastName: newEmployee.lastName!,
        ssn: newEmployee.ssn || undefined,
        hireDate: convertPersianToGregorian(newEmployee.hireDate!),
        storeId: newEmployee.storeId || 1,
        baseSalary: newEmployee.baseSalary || 0,
        transportationAllowance: newEmployee.transportationAllowance || 0,
        lunchAllowance: newEmployee.lunchAllowance || 0,
        childAllowance: newEmployee.childAllowance || 0,
        bonusPercent: newEmployee.bonusPercent || 0,
        otherPercent: newEmployee.otherPercent || 0
      };

      // Check if user is authenticated
      const token = localStorage.getItem('token');
      if (!token) {
        setAlertMessage('لطفاً ابتدا وارد سیستم شوید');
        setAlertType('danger');
        setTimeout(() => {
          setAlertMessage('');
          setAlertType('');
        }, 3000);
        return;
      }

      // Make API call to create employee
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json; charset=utf-8',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(createEmployeeData)
      });

      if (!response.ok) {
        let errorMessage = 'خطا در ذخیره کارمند';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // If response is not JSON, use status text
          errorMessage = response.statusText || errorMessage;
        }
        
        if (response.status === 401) {
          errorMessage = 'احراز هویت ناموفق. لطفاً دوباره وارد شوید';
        } else if (response.status === 403) {
          errorMessage = 'شما دسترسی لازم برای این عملیات را ندارید';
        } else if (response.status === 400) {
          errorMessage = 'اطلاعات وارد شده صحیح نیست';
        }
        
        throw new Error(errorMessage);
      }

      const createdEmployee = await response.json();
      
      // Add to local state for display
      const displayEmployee: Employee = {
        id: createdEmployee.id,
        employeeCode: createdEmployee.employeeCode,
        firstName: createdEmployee.firstName,
        lastName: createdEmployee.lastName,
        ssn: createdEmployee.ssn,
        hireDate: createdEmployee.hireDate,
        storeId: createdEmployee.storeId,
        baseSalary: createdEmployee.baseSalary,
        transportationAllowance: createdEmployee.transportationAllowance,
        lunchAllowance: createdEmployee.lunchAllowance,
        childAllowance: createdEmployee.childAllowance,
        bonusPercent: createdEmployee.bonusPercent,
        otherPercent: createdEmployee.otherPercent,
        isActive: createdEmployee.isActive,
        createdAt: createdEmployee.createdAt,
        // Additional fields for display
        name: `${createdEmployee.firstName} ${createdEmployee.lastName}`,
        position: newEmployee.position || 'کارمند',
        department: newEmployee.department || 'عمومی',
        phone: newEmployee.phone || '',
        email: newEmployee.email || '',
        cardNumber: newEmployee.cardNumber || '',
        shebaNumber: newEmployee.shebaNumber || '',
        bankName: newEmployee.bankName || ''
      };
      
      // Add to the beginning of the list for better visibility
      setEmployees([displayEmployee, ...employees]);
      setShowAddModal(false);
      setAlertMessage('کارمند با موفقیت در دیتابیس ذخیره شد');
      setAlertType('success');
      
      // Reload employees from API to ensure data consistency
      setTimeout(() => {
        loadEmployees();
      }, 1000);
      
      // Reset form
      setNewEmployee({
        employeeCode: '',
        firstName: '',
        lastName: '',
        ssn: '',
        hireDate: '',
        storeId: 1,
        baseSalary: 0,
        transportationAllowance: 0,
        lunchAllowance: 0,
        childAllowance: 0,
        bonusPercent: 0,
        otherPercent: 0,
        name: '',
        position: '',
        department: '',
        phone: '',
        email: '',
        cardNumber: '',
        shebaNumber: '',
        bankName: ''
      });
      
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
    } catch (error) {
      setAlertMessage(`خطا در ذخیره اطلاعات در دیتابیس: ${error instanceof Error ? error.message : 'خطای نامشخص'}`);
      setAlertType('danger');
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (field: keyof Employee, value: string | number) => {
    setNewEmployee({
      ...newEmployee,
      [field]: value
    });
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0">مدیریت کارمندان</h2>
          <p className="text-muted">لیست تمام کارمندان سیستم</p>
        </Col>
      </Row>

      {alertMessage && (
        <Alert variant={alertType} dismissible onClose={() => setAlertMessage('')}>
          {alertMessage}
        </Alert>
      )}

      {/* Search and Actions */}
      <Row className="mb-4">
        <Col md={8}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="جستجو در کارمندان..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="rtl"
            />
            <Button variant="outline-secondary">
              🔍
            </Button>
          </InputGroup>
        </Col>
        <Col md={4} className="text-end">
          <Button 
            variant="outline-secondary" 
            onClick={loadEmployees}
            disabled={isLoading}
            className="me-2"
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                در حال بارگذاری...
              </>
            ) : (
              <>
                🔄 به‌روزرسانی
              </>
            )}
          </Button>
          <Button variant="primary" className="me-2" onClick={handleAddEmployee}>
            ➕ اضافه کردن کارمند
          </Button>
          <Button 
            variant="outline-secondary"
            onClick={() => window.open('/reports', '_blank')}
          >
            📊 گزارش
          </Button>
        </Col>
      </Row>

      {/* Employees Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">لیست کارمندان ({filteredEmployees.length})</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>نام</th>
                    <th>سمت</th>
                    <th>بخش</th>
                    <th>وضعیت</th>
                    <th>تلفن</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="avatar me-2">👤</div>
                          {employee.name}
                        </div>
                      </td>
                      <td>{employee.position}</td>
                      <td>
                        <Badge bg="secondary">{employee.department}</Badge>
                      </td>
                      <td>
                        <Badge bg={employee.status === 'active' ? 'success' : 'danger'}>
                          {employee.status === 'active' ? 'فعال' : 'غیرفعال'}
                        </Badge>
                      </td>
                      <td>{employee.phone}</td>
                      <td>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-1"
                          onClick={() => handleViewEmployee(employee)}
                        >
                          👁️
                        </Button>
                        <Button variant="outline-warning" size="sm" className="me-1">
                          ✏️
                        </Button>
                        <Button variant="outline-danger" size="sm">
                          🗑️
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* View Employee Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>جزئیات کارمند</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEmployee && (
            <Row>
              <Col md={4}>
                <div className="text-center">
                  <div className="fs-1 mb-3">👤</div>
                  <h4>{selectedEmployee.name}</h4>
                  <Badge bg={selectedEmployee.status === 'active' ? 'success' : 'danger'}>
                    {selectedEmployee.status === 'active' ? 'فعال' : 'غیرفعال'}
                  </Badge>
                </div>
              </Col>
              <Col md={8}>
                <Table borderless>
                  <tbody>
                    <tr>
                      <td><strong>سمت:</strong></td>
                      <td>{selectedEmployee.position}</td>
                    </tr>
                    <tr>
                      <td><strong>بخش:</strong></td>
                      <td>{selectedEmployee.department}</td>
                    </tr>
                    <tr>
                      <td><strong>تلفن:</strong></td>
                      <td>{selectedEmployee.phone}</td>
                    </tr>
                    <tr>
                      <td><strong>ایمیل:</strong></td>
                      <td>{selectedEmployee.email || '-'}</td>
                    </tr>
                    <tr>
                      <td><strong>تاریخ استخدام:</strong></td>
                      <td>{selectedEmployee.hireDate || '-'}</td>
                    </tr>
                    <tr>
                      <td><strong>حقوق:</strong></td>
                      <td>{selectedEmployee.salary ? new Intl.NumberFormat('fa-IR').format(selectedEmployee.salary) + ' تومان' : '-'}</td>
                    </tr>
                    <tr>
                      <td><strong>شماره کارت:</strong></td>
                      <td>{selectedEmployee.cardNumber || '-'}</td>
                    </tr>
                    <tr>
                      <td><strong>شماره شبا:</strong></td>
                      <td>{selectedEmployee.shebaNumber || '-'}</td>
                    </tr>
                    <tr>
                      <td><strong>نام بانک:</strong></td>
                      <td>{selectedEmployee.bankName || '-'}</td>
                    </tr>
                  </tbody>
                </Table>
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>
            بستن
          </Button>
          <Button variant="primary">
            ویرایش
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Add Employee Modal */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>اضافه کردن کارمند جدید</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
           <Col md={6}>
             <Form.Group className="mb-3">
               <Form.Label>کد کارمند <span className="text-danger">*</span></Form.Label>
               <Form.Control
                 type="text"
                 value={newEmployee.employeeCode || ''}
                 onChange={(e) => handleInputChange('employeeCode', e.target.value)}
                 placeholder="EMP001"
                 required
                 className="rtl"
               />
               <Form.Text className="text-muted">
                 کد منحصر به فرد کارمند
               </Form.Text>
             </Form.Group>
           </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>نام <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="text"
                  value={newEmployee.firstName || ''}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="نام"
                  required
                  className="rtl"
                />
              </Form.Group>
            </Col>
          </Row>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>نام خانوادگی <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="text"
                  value={newEmployee.lastName || ''}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="نام خانوادگی"
                  required
                  className="rtl"
                />
              </Form.Group>
            </Col>
           <Col md={6}>
             <Form.Group className="mb-3">
               <Form.Label>کد ملی</Form.Label>
               <Form.Control
                 type="text"
                 value={newEmployee.ssn || ''}
                 onChange={(e) => {
                   const value = e.target.value.replace(/\D/g, ''); // Only allow digits
                   if (value.length <= 10) {
                     handleInputChange('ssn', value);
                   }
                 }}
                 placeholder="1234567890"
                 maxLength={10}
                 className="rtl"
               />
               <Form.Text className="text-muted">
                 دقیقاً 10 رقم
               </Form.Text>
             </Form.Group>
           </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>بخش *</Form.Label>
                <Form.Select
                  value={newEmployee.department || ''}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                >
                  <option value="">انتخاب بخش</option>
                  <option value="IT">IT</option>
                  <option value="Design">طراحی</option>
                  <option value="Management">مدیریت</option>
                  <option value="Analytics">تحلیل</option>
                  <option value="QA">تست</option>
                  <option value="Sales">فروش</option>
                  <option value="Finance">مالی</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>شماره تلفن *</Form.Label>
                <Form.Control
                  type="tel"
                  value={newEmployee.phone || ''}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="09123456789"
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>ایمیل</Form.Label>
                <Form.Control
                  type="email"
                  value={newEmployee.email || ''}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="email@company.com"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>تاریخ استخدام</Form.Label>
                <PersianDatePicker
                  value={newEmployee.hireDate || ''}
                  onChange={(date) => handleInputChange('hireDate', date)}
                  placeholder="انتخاب تاریخ"
                />
                <Form.Text className="text-muted">
                  انتخاب تاریخ از تقویم هجری شمسی
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>حقوق پایه (تومان) <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="number"
                  value={newEmployee.baseSalary || ''}
                  onChange={(e) => handleInputChange('baseSalary', parseInt(e.target.value) || 0)}
                  placeholder="15000000"
                  required
                />
                <Form.Text className="text-muted">
                  مبلغ به تومان
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>وضعیت</Form.Label>
                <Form.Select
                  value={newEmployee.status || 'active'}
                  onChange={(e) => handleInputChange('status', e.target.value as 'active' | 'inactive')}
                >
                  <option value="active">فعال</option>
                  <option value="inactive">غیرفعال</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <hr />
          <h5>اطلاعات بانکی</h5>
          
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>شماره کارت</Form.Label>
                <Form.Control
                  type="text"
                  value={newEmployee.cardNumber || ''}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                    handleInputChange('cardNumber', value);
                  }}
                  placeholder="1234567890123456"
                  maxLength={16}
                  isInvalid={newEmployee.cardNumber ? newEmployee.cardNumber.length !== 16 : false}
                />
                <Form.Text className="text-muted">
                  فقط اعداد، دقیقاً 16 رقم
                </Form.Text>
                {newEmployee.cardNumber && newEmployee.cardNumber.length !== 16 && (
                  <Form.Control.Feedback type="invalid">
                    شماره کارت باید دقیقاً 16 رقم باشد
                  </Form.Control.Feedback>
                )}
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>نام بانک</Form.Label>
                <Form.Select
                  value={newEmployee.bankName || ''}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                >
                  <option value="">انتخاب بانک</option>
                  <option value="بانک ملی">بانک ملی</option>
                  <option value="بانک صادرات">بانک صادرات</option>
                  <option value="بانک ملت">بانک ملت</option>
                  <option value="بانک پارسیان">بانک پارسیان</option>
                  <option value="بانک تجارت">بانک تجارت</option>
                  <option value="بانک رفاه">بانک رفاه</option>
                  <option value="بانک کشاورزی">بانک کشاورزی</option>
                  <option value="بانک صنعت و معدن">بانک صنعت و معدن</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>شماره شبا</Form.Label>
                <Form.Control
                  type="text"
                  value={newEmployee.shebaNumber || ''}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, '').slice(0, 24);
                    if (value && !value.startsWith('IR')) {
                      value = 'IR' + value;
                    }
                    handleInputChange('shebaNumber', value);
                  }}
                  placeholder="IR123456789012345678901234"
                  maxLength={26}
                  isInvalid={newEmployee.shebaNumber ? newEmployee.shebaNumber.length !== 26 : false}
                />
                <Form.Text className="text-muted">
                  IR به صورت خودکار اضافه می‌شود، دقیقاً 24 رقم
                </Form.Text>
                {newEmployee.shebaNumber && newEmployee.shebaNumber.length !== 26 && (
                  <Form.Control.Feedback type="invalid">
                    شماره شبا باید دقیقاً 26 کاراکتر باشد (IR + 24 رقم)
                  </Form.Control.Feedback>
                )}
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddModal(false)} disabled={isSaving}>
            انصراف
          </Button>
          <Button variant="primary" onClick={handleSaveEmployee} disabled={isSaving}>
            {isSaving ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                در حال ذخیره...
              </>
            ) : (
              'ذخیره کارمند'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Employees;