import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <Container className="py-5 text-center">
      <h1 style={{ fontSize: 96, color: '#dee2e6' }}>404</h1>
      <h4>Page not found</h4>
      <p className="text-muted">The URL you entered is incorrect.</p>
      <Button as={Link} to="/" variant="primary">Back to home</Button>
    </Container>
  );
}

export default NotFound;
