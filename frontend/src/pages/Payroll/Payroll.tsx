import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Badge, Modal } from 'react-bootstrap';

const Payroll: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

  const payrollData = [
    { id: 1, employee: 'احمد محمدی', baseSalary: 15000000, overtime: 2000000, deductions: 500000, netSalary: 16500000, status: 'paid' },
    { id: 2, employee: 'فاطمه احمدی', baseSalary: 12000000, overtime: 1500000, deductions: 300000, netSalary: 13200000, status: 'pending' },
    { id: 3, employee: 'علی رضایی', baseSalary: 18000000, overtime: 3000000, deductions: 800000, netSalary: 20200000, status: 'paid' },
    { id: 4, employee: 'مریم حسینی', baseSalary: 14000000, overtime: 1000000, deductions: 400000, netSalary: 14600000, status: 'paid' },
    { id: 5, employee: 'حسن کریمی', baseSalary: 16000000, overtime: 2500000, deductions: 600000, netSalary: 17900000, status: 'pending' },
  ];

  const handleViewDetails = (employee: any) => {
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge bg="success">پرداخت شده</Badge>;
      case 'pending':
        return <Badge bg="warning">در انتظار</Badge>;
      default:
        return <Badge bg="secondary">نامشخص</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان';
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0">حقوق و دستمزد</h2>
          <p className="text-muted">مدیریت حقوق و دستمزد کارمندان</p>
        </Col>
      </Row>

      {/* Summary Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-primary">82,400,000</h3>
              <p className="mb-0">کل حقوق</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-success">10,000,000</h3>
              <p className="mb-0">اضافه کار</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-warning">2,600,000</h3>
              <p className="mb-0">کسورات</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <h3 className="text-info">89,800,000</h3>
              <p className="mb-0">خالص</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Actions */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between">
            <div>
              <Button variant="primary" className="me-2">
                💰 محاسبه حقوق
              </Button>
              <Button variant="success" className="me-2">
                📊 گزارش حقوق
              </Button>
              <Button variant="info">
                📤 ارسال به بانک
              </Button>
            </div>
            <div>
              <Form.Select style={{ width: '200px' }}>
                <option>ماه جاری</option>
                <option>ماه گذشته</option>
                <option>سه ماه گذشته</option>
              </Form.Select>
            </div>
          </div>
        </Col>
      </Row>

      {/* Payroll Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">لیست حقوق کارمندان</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th>نام کارمند</th>
                    <th>حقوق پایه</th>
                    <th>اضافه کار</th>
                    <th>کسورات</th>
                    <th>خالص</th>
                    <th>وضعیت</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollData.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="avatar me-2">👤</div>
                          {record.employee}
                        </div>
                      </td>
                      <td>{formatCurrency(record.baseSalary)}</td>
                      <td>{formatCurrency(record.overtime)}</td>
                      <td>{formatCurrency(record.deductions)}</td>
                      <td><strong>{formatCurrency(record.netSalary)}</strong></td>
                      <td>{getStatusBadge(record.status)}</td>
                      <td>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-1"
                          onClick={() => handleViewDetails(record)}
                        >
                          👁️
                        </Button>
                        <Button variant="outline-warning" size="sm" className="me-1">
                          ✏️
                        </Button>
                        <Button variant="outline-success" size="sm">
                          💳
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

      {/* Payroll Details Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>جزئیات حقوق</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEmployee && (
            <Row>
              <Col md={6}>
                <h5>اطلاعات کارمند</h5>
                <Table borderless>
                  <tbody>
                    <tr>
                      <td><strong>نام:</strong></td>
                      <td>{selectedEmployee.employee}</td>
                    </tr>
                    <tr>
                      <td><strong>حقوق پایه:</strong></td>
                      <td>{formatCurrency(selectedEmployee.baseSalary)}</td>
                    </tr>
                    <tr>
                      <td><strong>اضافه کار:</strong></td>
                      <td>{formatCurrency(selectedEmployee.overtime)}</td>
                    </tr>
                  </tbody>
                </Table>
              </Col>
              <Col md={6}>
                <h5>محاسبات</h5>
                <Table borderless>
                  <tbody>
                    <tr>
                      <td><strong>کسورات:</strong></td>
                      <td>{formatCurrency(selectedEmployee.deductions)}</td>
                    </tr>
                    <tr>
                      <td><strong>خالص:</strong></td>
                      <td><strong>{formatCurrency(selectedEmployee.netSalary)}</strong></td>
                    </tr>
                    <tr>
                      <td><strong>وضعیت:</strong></td>
                      <td>{getStatusBadge(selectedEmployee.status)}</td>
                    </tr>
                  </tbody>
                </Table>
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            بستن
          </Button>
          <Button variant="primary">
            چاپ فیش
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Payroll;