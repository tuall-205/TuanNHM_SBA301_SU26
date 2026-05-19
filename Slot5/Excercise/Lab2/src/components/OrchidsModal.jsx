import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function OrchidsModal({ show, orchid, onHide }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{orchid?.orchidName}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {orchid && (
          <>
            <img
              src={orchid.image}
              alt={orchid.orchidName}
              className="img-fluid rounded mb-3"
            />
            <p>{orchid.description}</p>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default OrchidsModal;
