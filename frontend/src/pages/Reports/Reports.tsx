import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Badge, Alert, Spinner } from 'react-bootstrap';

const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('attendance');
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const reportTypes = [
    { id: 'attendance', name: 'گزارش حضور و غیاب', icon: '⏰' },
    { id: 'payroll', name: 'گزارش حقوق', icon: '💰' },
    { id: 'employee', name: 'گزارش کارمندان', icon: '👥' },
    { id: 'overtime', name: 'گزارش اضافه کار', icon: '🕐' },
  ];

  const attendanceData = [
    { employee: 'احمد محمدی', present: 22, absent: 0, late: 2, overtime: 8 },
    { employee: 'فاطمه احمدی', present: 21, absent: 1, late: 1, overtime: 5 },
    { employee: 'علی رضایی', present: 20, absent: 2, late: 3, overtime: 12 },
    { employee: 'مریم حسینی', present: 23, absent: 0, late: 0, overtime: 3 },
    { employee: 'حسن کریمی', present: 22, absent: 0, late: 1, overtime: 6 },
  ];

  const renderAttendanceReport = () => (
    <Table responsive hover>
      <thead>
        <tr>
          <th>نام کارمند</th>
          <th>حاضر</th>
          <th>غایب</th>
          <th>تأخیر</th>
          <th>اضافه کار (ساعت)</th>
          <th>نرخ حضور</th>
        </tr>
      </thead>
      <tbody>
        {attendanceData.map((record, index) => {
          const totalDays = record.present + record.absent;
          const attendanceRate = ((record.present / totalDays) * 100).toFixed(1);
          return (
            <tr key={index}>
              <td>{record.employee}</td>
              <td><Badge bg="success">{record.present}</Badge></td>
              <td><Badge bg="danger">{record.absent}</Badge></td>
              <td><Badge bg="warning">{record.late}</Badge></td>
              <td><Badge bg="info">{record.overtime}</Badge></td>
              <td><strong>{attendanceRate}%</strong></td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );

  const renderPayrollReport = () => (
    <div className="text-center py-5">
      <div className="fs-1 mb-3">💰</div>
      <h4>گزارش حقوق</h4>
      <p className="text-muted">گزارش تفصیلی حقوق کارمندان</p>
      <Button variant="primary">دانلود گزارش</Button>
    </div>
  );

  const renderEmployeeReport = () => (
    <div className="text-center py-5">
      <div className="fs-1 mb-3">👥</div>
      <h4>گزارش کارمندان</h4>
      <p className="text-muted">گزارش اطلاعات کارمندان</p>
      <Button variant="primary">دانلود گزارش</Button>
    </div>
  );

  const renderOvertimeReport = () => (
    <div className="text-center py-5">
      <div className="fs-1 mb-3">🕐</div>
      <h4>گزارش اضافه کار</h4>
      <p className="text-muted">گزارش ساعات اضافه کار</p>
      <Button variant="primary">دانلود گزارش</Button>
    </div>
  );

  const renderSelectedReport = () => {
    switch (selectedReport) {
        case 'attendance':
        return renderAttendanceReport();
        case 'payroll':
        return renderPayrollReport();
        case 'employee':
        return renderEmployeeReport();
      case 'overtime':
        return renderOvertimeReport();
        default:
        return renderAttendanceReport();
    }
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0">گزارش‌ها</h2>
          <p className="text-muted">گزارش‌های مختلف سیستم</p>
        </Col>
      </Row>

      {/* Report Type Selection */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <h5 className="mb-3">انتخاب نوع گزارش</h5>
              <Row>
                {reportTypes.map((report) => (
                  <Col key={report.id} md={3} className="mb-2">
                    <Button
                      variant={selectedReport === report.id ? 'primary' : 'outline-primary'}
                      className="w-100"
                      onClick={() => setSelectedReport(report.id)}
                    >
                      <div className="fs-4 mb-2">{report.icon}</div>
                      {report.name}
                    </Button>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Report Filters */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">فیلترهای گزارش</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>از تاریخ</Form.Label>
                    <Form.Control type="date" />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>تا تاریخ</Form.Label>
                    <Form.Control type="date" />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>بخش</Form.Label>
                    <Form.Select>
                      <option>همه بخش‌ها</option>
                      <option>IT</option>
                      <option>Design</option>
                      <option>Management</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group>
                    <Form.Label>&nbsp;</Form.Label>
                    <div className="d-grid">
                      <Button variant="primary">اعمال فیلتر</Button>
                    </div>
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Report Content */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  {reportTypes.find(r => r.id === selectedReport)?.name}
                </h5>
                <div>
                  <Button variant="outline-primary" className="me-2">
                    📊 نمودار
                  </Button>
                  <Button variant="outline-success" className="me-2">
                    📄 PDF
                  </Button>
                  <Button variant="outline-info">
                    📊 Excel
                      </Button>
                </div>
              </div>
            </Card.Header>
            <Card.Body>
              {renderSelectedReport()}
            </Card.Body>
                  </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Reports;