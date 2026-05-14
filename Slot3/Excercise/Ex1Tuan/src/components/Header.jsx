import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';

function Header() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">
            Single Page Application
        </Navbar.Brand>
          <Nav className="me-auto">

            <Nav.Link href="#home">
                Home
            </Nav.Link>

            <Nav.Link href="#link">
                Link
            </Nav.Link>
            
          </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;
