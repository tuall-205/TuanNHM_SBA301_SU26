import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function OrchidCard({ orchid }) {
  const handleDetail = () => {
    console.log(`Viewing details for: ${orchid.name}`);
  };

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img 
        variant="top" 
        src={orchid.image} 
        alt={orchid.name}
        style={{ height: '250px', objectFit: 'cover' }}
      />
      <Card.Body>
        <Card.Title>{orchid.name}</Card.Title>
        <Card.Text className="text-muted">{orchid.category}</Card.Text>
        <Button variant="primary" className="w-100" onClick={handleDetail}>
          Detail
        </Button>
      </Card.Body>
    </Card>
  );
}

export default OrchidCard;
