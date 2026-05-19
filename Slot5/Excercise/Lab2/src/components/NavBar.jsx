import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function NavBar() {
  return (
    <Navbar expand="lg" bg="light" data-bs-theme="light" className="shadow-sm">
      <Container>
        <Navbar.Brand href="#home">Orchids Management</Navbar.Brand>
        <Navbar.Toggle aria-controls="orchids-navbar-nav" />
        <Navbar.Collapse id="orchids-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#orchids">Orchids</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
