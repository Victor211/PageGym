import React from 'react';
import { Container, Carousel, Card, Row, Col } from 'react-bootstrap';

const testimonials = [
  {
    name: 'Ana García',
    quote: '¡El mejor gimnasio de la ciudad! Los entrenadores son súper profesionales y el ambiente es inmejorable.',
    image: 'https://placehold.co/150x150'
  },
  {
    name: 'Carlos Pérez',
    quote: 'Gracias a GymPage, he logrado resultados que nunca pensé posibles. ¡Totalmente recomendado!',
    image: 'https://placehold.co/150x150'
  },
  {
    name: 'Laura Martínez',
    quote: 'Las clases de Yoga son fantásticas. Un lugar perfecto para desconectar y cuidar tu cuerpo y mente.',
    image: 'https://placehold.co/150x150'
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">Lo que dicen nuestros clientes</h2>
                <Carousel indicators={false} controls={true} variant="dark">
          {testimonials.map((testimonial, index) => (
            <Carousel.Item key={index} className="text-center">
              <Row className="justify-content-center">
                <Col md={8}>
                  <Card className="border-0">
                    <Card.Body>
                      <img 
                        src={testimonial.image} 
                        alt={`Foto de ${testimonial.name}`} 
                        className="rounded-circle mb-3" 
                        style={{ width: '100px', height: '100px' }}
                      />
                      <blockquote className="blockquote mb-0">
                        <p>"{testimonial.quote}"</p>
                        <footer className="blockquote-footer mt-2">{testimonial.name}</footer>
                      </blockquote>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
