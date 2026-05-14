import Carousel from 'react-bootstrap/Carousel';
import Container from 'react-bootstrap/Container';
import banners from '../data/banners';

function Banner() {
  return (
    <Container className="py-3">
      <Carousel interval={2000} className="shadow-lg">
        {banners.map((banner) => (
          <Carousel.Item key={banner.id}>
            <img
              className="d-block w-100"
              src={banner.image}
              alt={banner.title}
              style={{ height: '400px', objectFit: 'cover' }}
            />
            <Carousel.Caption>
              <h3>{banner.title}</h3>
              <p>{banner.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}

export default Banner;
