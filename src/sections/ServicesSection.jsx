import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: 'fas fa-user-friends',
    title: 'Plan Diario',
    description: 'Acceso ilimitado a todas las máquinas de musculación y cardio.',
    price: 'Gs. 15.000/diario'
  },
  {
    icon: 'fas fa-users',
    title: 'Plan Semanal',
    description: 'Acceso a todas las clases grupales, como Yoga, Spinning y Zumba.',
    price: 'Gs. 45.000/semanal'
  },
  {
    icon: 'fas fa-star',
    title: 'Plan Mensual',
    description: 'Todos los beneficios, más acceso a la piscina y entrenador personal una vez al mes.',
    price: 'Gs. 120.000/mensual'
  }
];

const ServicesSection = () => {
  return (
    <section className="py-5">
      <Container>
        <h2 className="text-center mb-5">Nuestros Servicios</h2>
        <Row>
          {services.map((service, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="h-100 text-center shadow">
                <Card.Body>
                  <div className="mb-3">
                    <i className={`${service.icon} fa-3x text-danger`}></i>
                  </div>
                  <Card.Title as="h4">{service.title}</Card.Title>
                  <Card.Text>{service.description}</Card.Text>
                  <h5 className="my-3">{service.price}</h5>
                  <Button as={Link} to={`/registrar-plan/${encodeURIComponent(service.title)}`} variant="danger">Inscribirse</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <Row className="mt-5 justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-sm" border="danger">
              <Card.Body>
                <Row className="align-items-center">
                  <Col xs="auto">
                    <i className="fas fa-clock fa-3x text-danger"></i>
                  </Col>
                  <Col>
                    <h4 className="mb-3">Horario de Atención</h4>
                    <div className="d-flex justify-content-between">
                      <p className="mb-1">Lunes a Viernes</p>
                      <p className="mb-1 fw-bold">06:00 a 20:00</p>
                    </div>
                    <div className="d-flex justify-content-between">
                      <p className="mb-1">Sábados</p>
                      <p className="mb-1 fw-bold">08:00 a 12:00</p>
                    </div>
                    <div className="d-flex justify-content-between text-muted">
                      <p className="mb-1">Domingos y Feriados</p>
                      <p className="mb-1 fw-bold">Cerrado</p>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ServicesSection;
