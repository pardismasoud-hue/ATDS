import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { Container, Row, Col, Navbar, Nav, NavDropdown, Button, Offcanvas } from 'react-bootstrap';
import { logoutAsync } from '../../store/slices/authSlice.ts';
import { AppDispatch } from '../../store/store.ts';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [showSidebar, setShowSidebar] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logoutAsync());
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setShowSidebar(false);
  };

  const sidebarItems = [
    { path: '/dashboard', icon: '📊', text: 'داشبورد' },
    { path: '/employees', icon: '👥', text: 'کارمندان' },
    { path: '/attendance', icon: '⏰', text: 'حضور و غیاب' },
    { path: '/payroll', icon: '💰', text: 'حقوق و دستمزد' },
    { path: '/reports', icon: '📈', text: 'گزارش‌ها' },
    { path: '/settings', icon: '⚙️', text: 'تنظیمات' },
  ];

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="sidebar d-none d-md-block" style={{ width: '250px' }}>
        <div className="p-3">
          <h4 className="text-white mb-4">ATDS</h4>
          <Nav className="flex-column">
            {sidebarItems.map((item, index) => (
              <Nav.Link
                key={index}
                onClick={() => handleNavigation(item.path)}
                className={`text-white mb-2 ${location.pathname === item.path ? 'active' : ''}`}
                style={{ 
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: location.pathname === item.path ? '#3498db' : 'transparent'
                }}
              >
                <span className="me-2">{item.icon}</span>
                {item.text}
              </Nav.Link>
            ))}
          </Nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1">
        {/* Top Navigation */}
        <Navbar bg="white" expand="md" className="shadow-sm">
          <Container fluid>
            <Button
              variant="outline-secondary"
              className="d-md-none me-2"
              onClick={() => setShowSidebar(true)}
            >
              ☰
            </Button>
            
            <Navbar.Brand 
              onClick={() => handleNavigation('/dashboard')} 
              className="fw-bold"
              style={{ cursor: 'pointer' }}
            >
              سیستم مدیریت حضور و غیاب
            </Navbar.Brand>

            <Navbar.Toggle />
            <Navbar.Collapse className="justify-content-end">
              <Nav>
                <NavDropdown title="👤 ادمین" id="user-dropdown" align="end">
                  <NavDropdown.Item onClick={() => handleNavigation('/settings')}>
                    ⚙️ تنظیمات
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    🚪 خروج
                  </NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Page Content */}
        <main className="p-4">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar */}
      <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>ATDS</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            {sidebarItems.map((item, index) => (
              <Nav.Link
                key={index}
                onClick={() => handleNavigation(item.path)}
                className={`mb-2 ${location.pathname === item.path ? 'active' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <span className="me-2">{item.icon}</span>
                {item.text}
              </Nav.Link>
            ))}
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default Layout;