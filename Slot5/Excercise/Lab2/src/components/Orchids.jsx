import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { OrchidsData } from '../data/ListOfOrchids';
import OrchidsModal from './OrchidsModal';

function Orchids() {
  const [show, setShow] = useState(false);
  const [selectedOrchid, setSelectedOrchid] = useState(null);

  const handleShow = (orchid) => {
    setSelectedOrchid(orchid);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedOrchid(null);
  };

  return (
    <Container id="orchids" className="py-5">
      <Row>
        {OrchidsData.map((orchid) => (
          <Col key={orchid.id} md={3} sm={6} xs={12} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={orchid.image}
                alt={orchid.orchidName}
                style={{ height: '250px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{orchid.orchidName}</Card.Title>
                <Card.Text className="text-muted">{orchid.category}</Card.Text>
                <Button
                  variant="primary"
                  className="w-100 mt-auto"
                  onClick={() => handleShow(orchid)}
                >
                  Detail
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <OrchidsModal show={show} orchid={selectedOrchid} onHide={handleClose} />
    </Container>
  );
}

export default Orchids;
