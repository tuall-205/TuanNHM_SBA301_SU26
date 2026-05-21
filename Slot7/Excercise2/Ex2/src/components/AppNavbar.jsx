import { Container, Nav, Navbar } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

function AppNavbar() {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          React Blog
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto gap-lg-2">
            <Nav.Link as={NavLink} to='/'      end>🏠 Trang chủ</Nav.Link>
            <Nav.Link as={NavLink} to='/posts'    >📚 Bài viết</Nav.Link>
            <Nav.Link as={NavLink} to='/about'    >ℹ️ Giới thiệu</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
