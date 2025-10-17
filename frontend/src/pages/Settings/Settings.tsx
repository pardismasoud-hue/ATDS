import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Tab, Tabs } from 'react-bootstrap';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showAlert, setShowAlert] = useState(false);
  const [settings, setSettings] = useState({
    companyName: 'شرکت نمونه',
    workingHours: '08:00',
    overtimeRate: 1.5,
    autoLogout: 30,
    notifications: true,
    emailNotifications: true,
    smsNotifications: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSave = () => {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0">تنظیمات</h2>
          <p className="text-muted">تنظیمات سیستم و کاربری</p>
        </Col>
      </Row>

      {showAlert && (
        <Alert variant="success" dismissible onClose={() => setShowAlert(false)}>
          تنظیمات با موفقیت ذخیره شد!
        </Alert>
      )}

      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k || 'general')}
                className="mb-3"
              >
                <Tab eventKey="general" title="عمومی">
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>نام شرکت</Form.Label>
                        <Form.Control
                          type="text"
                          name="companyName"
                          value={settings.companyName}
                          onChange={handleInputChange}
                          className="rtl"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>ساعات کاری</Form.Label>
                        <Form.Control
                          type="time"
                          name="workingHours"
                          value={settings.workingHours}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>نرخ اضافه کار</Form.Label>
                        <Form.Control
                          type="number"
                          step="0.1"
                          name="overtimeRate"
                          value={settings.overtimeRate}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>خروج خودکار (دقیقه)</Form.Label>
                        <Form.Control
                          type="number"
                          name="autoLogout"
                          value={settings.autoLogout}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Tab>

                <Tab eventKey="notifications" title="اعلان‌ها">
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Check
                          type="checkbox"
                          name="notifications"
                          label="فعال کردن اعلان‌ها"
                          checked={settings.notifications}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Check
                          type="checkbox"
                          name="emailNotifications"
                          label="اعلان‌های ایمیل"
                          checked={settings.emailNotifications}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Check
                          type="checkbox"
                          name="smsNotifications"
                          label="اعلان‌های پیامک"
                          checked={settings.smsNotifications}
                          onChange={handleInputChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Tab>

                <Tab eventKey="security" title="امنیت">
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>رمز عبور فعلی</Form.Label>
                        <Form.Control type="password" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>رمز عبور جدید</Form.Label>
                        <Form.Control type="password" />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>تأیید رمز عبور</Form.Label>
                        <Form.Control type="password" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>تأیید دو مرحله‌ای</Form.Label>
                        <Form.Check
                          type="switch"
                          label="فعال"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Tab>

                <Tab eventKey="backup" title="پشتیبان‌گیری">
                  <Row>
                    <Col md={6}>
                      <Card className="text-center">
                        <Card.Body>
                          <div className="fs-1 mb-3">💾</div>
                          <h5>پشتیبان‌گیری دستی</h5>
                          <p className="text-muted">ایجاد پشتیبان از تمام داده‌ها</p>
                          <Button variant="primary">ایجاد پشتیبان</Button>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={6}>
                      <Card className="text-center">
                        <Card.Body>
                          <div className="fs-1 mb-3">🔄</div>
                          <h5>بازیابی</h5>
                          <p className="text-muted">بازیابی از فایل پشتیبان</p>
                          <Button variant="outline-primary">انتخاب فایل</Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </Tab>
              </Tabs>

              <div className="text-end mt-3">
                <Button variant="primary" onClick={handleSave}>
                  💾 ذخیره تنظیمات
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Settings;