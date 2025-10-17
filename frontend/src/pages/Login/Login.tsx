import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { loginAsync } from '../../store/slices/authSlice.ts';
import { AppDispatch } from '../../store/store.ts';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await dispatch(loginAsync(formData)).unwrap();
    } catch (err: any) {
      setError(err || 'خطا در ورود');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="login-card fade-in">
              <Card.Body>
                <div className="text-center mb-4">
                  <h2 className="mb-3">سیستم مدیریت حضور و غیاب</h2>
                  <p className="text-muted">لطفاً وارد حساب کاربری خود شوید</p>
                </div>

                {error && (
                  <Alert variant="danger" className="mb-3">
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>نام کاربری</Form.Label>
                    <Form.Control
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="نام کاربری خود را وارد کنید"
                      required
                      className="rtl"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>رمز عبور</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="رمز عبور خود را وارد کنید"
                      required
                      className="rtl"
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-100"
                    disabled={isLoading}
                  >
                    {isLoading ? 'در حال ورود...' : 'ورود'}
                  </Button>
                </Form>

                <div className="text-center mt-4">
                  <small className="text-muted">
                    اطلاعات ورود برای تست:<br />
                    نام کاربری: admin<br />
                    رمز عبور: admin123
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;