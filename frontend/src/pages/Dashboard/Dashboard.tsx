import React from 'react';
import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap';

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'کل کارمندان', value: '156', icon: '👥', color: 'primary' },
    { title: 'حاضر امروز', value: '142', icon: '✅', color: 'success' },
    { title: 'غایب امروز', value: '14', icon: '❌', color: 'danger' },
    { title: 'تأخیر امروز', value: '8', icon: '⏰', color: 'warning' },
  ];

  const recentActivities = [
    { id: 1, employee: 'احمد محمدی', action: 'ورود', time: '08:30', status: 'success' },
    { id: 2, employee: 'فاطمه احمدی', action: 'خروج', time: '17:45', status: 'info' },
    { id: 3, employee: 'علی رضایی', action: 'تأخیر', time: '09:15', status: 'warning' },
    { id: 4, employee: 'مریم حسینی', action: 'ورود', time: '08:00', status: 'success' },
    { id: 5, employee: 'حسن کریمی', action: 'خروج', time: '18:00', status: 'info' },
  ];

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0">داشبورد</h2>
          <p className="text-muted">خلاصه‌ای از وضعیت سیستم</p>
        </Col>
      </Row>

      {/* Statistics Cards */}
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col key={index} md={6} lg={3} className="mb-3">
            <Card className="dashboard-card h-100">
              <Card.Body className="d-flex align-items-center">
                <div className="me-3">
                  <div className="fs-1">{stat.icon}</div>
                </div>
                <div>
                  <h3 className="mb-1 text-{stat.color}">{stat.value}</h3>
                  <p className="mb-0 text-muted">{stat.title}</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        {/* Attendance Chart */}
        <Col lg={8} className="mb-4">
          <Card className="h-100">
            <Card.Header>
              <h5 className="mb-0">نمودار حضور هفتگی</h5>
            </Card.Header>
            <Card.Body>
              <div className="text-center py-5">
                <div className="fs-1 mb-3">📊</div>
                <p className="text-muted">نمودار حضور و غیاب هفتگی</p>
                <div className="progress mb-2">
                  <div className="progress-bar bg-success" style={{ width: '85%' }}></div>
                </div>
                <small className="text-muted">نرخ حضور: 85%</small>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Recent Activities */}
        <Col lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Header>
              <h5 className="mb-0">فعالیت‌های اخیر</h5>
            </Card.Header>
            <Card.Body>
              <div className="list-group list-group-flush">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="list-group-item border-0 px-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">{activity.employee}</h6>
                        <small className="text-muted">{activity.action}</small>
                      </div>
                      <div className="text-end">
                        <Badge bg={activity.status} className="mb-1">
                          {activity.time}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">عملیات سریع</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={3} className="mb-2">
                  <button className="btn btn-outline-primary w-100">
                    📝 ثبت حضور
                  </button>
                </Col>
                <Col md={3} className="mb-2">
                  <button className="btn btn-outline-success w-100">
                    👥 اضافه کردن کارمند
                  </button>
                </Col>
                <Col md={3} className="mb-2">
                  <button className="btn btn-outline-info w-100">
                    📊 تولید گزارش
                  </button>
                </Col>
                <Col md={3} className="mb-2">
                  <button className="btn btn-outline-warning w-100">
                    ⚙️ تنظیمات
                  </button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;