import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Badge, Alert, InputGroup, Modal } from 'react-bootstrap';

interface Employee {
  id: number;
  name: string;
  code: string;
  position: string;
  department: string;
  status: 'present' | 'absent' | 'late';
  checkIn?: string;
  checkOut?: string;
}

const Attendance: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('fa-IR'));
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [attendanceNote, setAttendanceNote] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'danger' | ''>('');

  // Sample employees data
  const [employees] = useState<Employee[]>([
    { id: 1, name: 'احمد محمدی', code: 'EMP001', position: 'برنامه‌نویس', department: 'IT', status: 'present', checkIn: '08:30', checkOut: '17:45' },
    { id: 2, name: 'فاطمه احمدی', code: 'EMP002', position: 'طراح', department: 'Design', status: 'present', checkIn: '08:00' },
    { id: 3, name: 'علی رضایی', code: 'EMP003', position: 'مدیر پروژه', department: 'Management', status: 'late', checkIn: '09:15', checkOut: '18:00' },
    { id: 4, name: 'مریم حسینی', code: 'EMP004', position: 'تحلیلگر', department: 'Analytics', status: 'present', checkIn: '08:00', checkOut: '17:30' },
    { id: 5, name: 'حسن کریمی', code: 'EMP005', position: 'توسعه‌دهنده', department: 'IT', status: 'absent' },
    { id: 6, name: 'زهرا نوری', code: 'EMP006', position: 'تست‌کننده', department: 'QA', status: 'present', checkIn: '08:15', checkOut: '17:45' },
    { id: 7, name: 'محمد صادقی', code: 'EMP007', position: 'مدیر فروش', department: 'Sales', status: 'present', checkIn: '08:45', checkOut: '18:15' },
    { id: 8, name: 'نرگس احمدی', code: 'EMP008', position: 'حسابدار', department: 'Finance', status: 'late', checkIn: '09:30' },
  ]);

  // Filter employees based on search term
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('fa-IR'));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee);
    setShowModal(true);
    setAttendanceNote('');
  };

  const handleRecordAttendance = (type: 'checkIn' | 'checkOut') => {
    if (!selectedEmployee) return;

    const time = new Date().toLocaleTimeString('fa-IR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    // Simulate API call
    setTimeout(() => {
      setAlertMessage(`${type === 'checkIn' ? 'ورود' : 'خروج'} برای ${selectedEmployee.name} در ساعت ${time} ثبت شد`);
      setAlertType('success');
      
      // Update the selected employee's status
      if (selectedEmployee) {
        if (type === 'checkIn') {
          selectedEmployee.checkIn = time;
          selectedEmployee.status = 'present';
        } else {
          selectedEmployee.checkOut = time;
        }
      }
      
      // Don't close modal automatically, let user continue recording
      // setShowModal(false);
      
      // Clear alert after 3 seconds
      setTimeout(() => {
        setAlertMessage('');
        setAlertType('');
      }, 3000);
    }, 500);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge bg="success">حاضر</Badge>;
      case 'late':
        return <Badge bg="warning">تأخیر</Badge>;
      case 'absent':
        return <Badge bg="danger">غایب</Badge>;
      default:
        return <Badge bg="secondary">نامشخص</Badge>;
    }
  };

  const getAttendanceStats = () => {
    const total = employees.length;
    const present = employees.filter(e => e.status === 'present').length;
    const late = employees.filter(e => e.status === 'late').length;
    const absent = employees.filter(e => e.status === 'absent').length;

    return { total, present, late, absent };
  };

  const stats = getAttendanceStats();

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0">حضور و غیاب</h2>
          <p className="text-muted">مدیریت حضور و غیاب کارمندان</p>
        </Col>
      </Row>

      {alertMessage && (
        <Alert variant={alertType} dismissible onClose={() => setAlertMessage('')}>
          {alertMessage}
        </Alert>
      )}

      {/* Search Section */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">🔍 جستجو و ثبت حضور</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={8}>
                  <InputGroup>
                    <Form.Control
                      type="text"
                      placeholder="جستجو بر اساس نام، کد، سمت یا بخش..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="rtl"
                    />
                    <Button variant="outline-secondary">
                      🔍
                    </Button>
                  </InputGroup>
                </Col>
                <Col md={4}>
                  <div className="text-center">
                    <h4 className="text-primary mb-0">{currentTime}</h4>
                    <small className="text-muted">زمان فعلی</small>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-primary">{stats.total}</h3>
              <p className="mb-0">کل کارمندان</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-success">{stats.present}</h3>
              <p className="mb-0">حاضر</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-warning">{stats.late}</h3>
              <p className="mb-0">تأخیر</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-danger">{stats.absent}</h3>
              <p className="mb-0">غایب</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Employees List */}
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
                    <th>نام کارمند</th>
                    <th>کد</th>
                    <th>سمت</th>
                    <th>بخش</th>
                    <th>وضعیت</th>
                    <th>ورود</th>
                    <th>خروج</th>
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
                      <td><code>{employee.code}</code></td>
                      <td>{employee.position}</td>
                      <td>
                        <Badge bg="secondary">{employee.department}</Badge>
                      </td>
                      <td>{getStatusBadge(employee.status)}</td>
                      <td>
                        {employee.checkIn ? (
                          <Badge bg="success">{employee.checkIn}</Badge>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                      <td>
                        {employee.checkOut ? (
                          <Badge bg="info">{employee.checkOut}</Badge>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                      <td>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-1"
                          onClick={() => handleEmployeeSelect(employee)}
                        >
                          📝 ثبت
                        </Button>
                        <Button variant="outline-info" size="sm">
                          📊 جزئیات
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

      {/* Attendance Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>ثبت حضور و غیاب</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEmployee && (
            <Row>
              <Col md={4}>
                <div className="text-center">
                  <div className="fs-1 mb-3">👤</div>
                  <h4>{selectedEmployee.name}</h4>
                  <p className="text-muted">{selectedEmployee.position}</p>
                  <Badge bg="secondary">{selectedEmployee.department}</Badge>
                </div>
              </Col>
              <Col md={8}>
                <Table borderless>
                  <tbody>
                    <tr>
                      <td><strong>کد کارمند:</strong></td>
                      <td><code>{selectedEmployee.code}</code></td>
                    </tr>
                    <tr>
                      <td><strong>وضعیت فعلی:</strong></td>
                      <td>{getStatusBadge(selectedEmployee.status)}</td>
                    </tr>
                    <tr>
                      <td><strong>زمان ورود:</strong></td>
                      <td>
                        {selectedEmployee.checkIn ? (
                          <Badge bg="success">{selectedEmployee.checkIn}</Badge>
                        ) : (
                          <span className="text-muted">ثبت نشده</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td><strong>زمان خروج:</strong></td>
                      <td>
                        {selectedEmployee.checkOut ? (
                          <Badge bg="info">{selectedEmployee.checkOut}</Badge>
                        ) : (
                          <span className="text-muted">ثبت نشده</span>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </Table>

                <Alert variant="info" className="mb-3">
                  💡 <strong>راهنما:</strong> می‌توانید چندین بار ورود و خروج ثبت کنید. مودال پس از ثبت بسته نمی‌شود.
                </Alert>

                <Form.Group className="mb-3">
                  <Form.Label>یادداشت (اختیاری)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="یادداشت مربوط به حضور و غیاب..."
                    value={attendanceNote}
                    onChange={(e) => setAttendanceNote(e.target.value)}
                    className="rtl"
                  />
                </Form.Group>

                <div className="d-grid gap-2 d-md-block">
                  <Button
                    variant="success"
                    size="lg"
                    onClick={() => handleRecordAttendance('checkIn')}
                    className="me-2"
                  >
                    ✅ ثبت ورود
                  </Button>
                  <Button
                    variant="danger"
                    size="lg"
                    onClick={() => handleRecordAttendance('checkOut')}
                  >
                    🚪 ثبت خروج
                  </Button>
                </div>
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            بستن
          </Button>
          <Button variant="primary" onClick={() => setShowModal(false)}>
            تایید و بستن
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Attendance;