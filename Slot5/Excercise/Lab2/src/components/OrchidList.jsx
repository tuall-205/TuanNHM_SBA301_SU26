import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import OrchidCard from './OrchidCard';

function OrchidList({ orchids }) {
  return (
    <Container className="py-5">
      <Row>
        {orchids.map((orchid) => (
          <Col key={orchid.id} md={3} sm={6} xs={12} className="mb-4">
            <OrchidCard orchid={orchid} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default OrchidList;
