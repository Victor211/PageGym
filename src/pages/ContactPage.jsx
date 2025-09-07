import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const ContactPage = () => {
  return (
    <Container style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <h2 className="text-center mb-5">Contacto</h2>
      <Row>
        <Col md={6} className="mb-4">
          <Card>
            <Card.Body>
              <Card.Title>Información de Contacto</Card.Title>
              <Card.Text>
                <strong><i className="fas fa-map-marker-alt me-2"></i>Dirección:</strong> Calle Falsa 123, Ciudad
              </Card.Text>
              <Card.Text>
                <strong><i className="fas fa-phone me-2"></i>Teléfono:</strong> +1 234 567 890
              </Card.Text>
              <Card.Text>
                <strong><i className="fab fa-whatsapp me-2"></i>WhatsApp:</strong> +1 234 567 891
              </Card.Text>
              <Card.Text>
                <strong><i className="fas fa-envelope me-2"></i>Email:</strong> contacto@gympage.com
              </Card.Text>
              <div className="mt-4">
                {/* Google Maps Embed - Reemplaza el 'src' con tu mapa */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d-75.5794499856863!3d6.20093599551185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4429c5a9a11f7d%3A0x4a8b6b15b0b6e3a!2sParque%20Lleras!5e0!3m2!1ses!2sco!4v1633049398801!5m2!1ses!2sco"
                  width="100%" 
                  height="250" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy">
                </iframe>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Envíanos un mensaje</Card.Title>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control type="text" placeholder="Tu nombre" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Tu email" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Mensaje</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="Tu mensaje" />
                </Form.Group>
                <Button variant="danger" type="submit" className="w-100">Enviar</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;
