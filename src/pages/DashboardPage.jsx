import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, ListGroup, Button } from 'react-bootstrap';
import { Navigate, Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user, isLoggedIn } = useAuth();

  // Si no está logueado, redirigir a la página de login
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  const calculateDaysLeft = () => {
    // Dividir la fecha para evitar problemas de zona horaria
    const parts = user.nextPayment.split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Meses en JS son 0-11
    const day = parseInt(parts[2], 10);
    
    const nextPaymentDate = new Date(year, month, day);
    const today = new Date();

    // Poner ambas fechas a medianoche para una comparación justa
    nextPaymentDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const timeDiff = nextPaymentDate.getTime() - today.getTime();
    return Math.round(timeDiff / (1000 * 3600 * 24));
  };

  const daysLeft = calculateDaysLeft();

  const getPaymentAlert = () => {
    if (daysLeft < 0) {
      return (
        <Card bg="danger" text="white" className="mt-3 mb-3">
          <Card.Body className="text-center">
            <Card.Text className="mb-0">Tu pago está retrasado en {Math.abs(daysLeft)} día(s).</Card.Text>
            <Button as={Link} to="/servicios" variant="light" size="sm" className="mt-2">
              Renovar Membresía
            </Button>
          </Card.Body>
        </Card>
      );
    } 
    if (daysLeft === 0) {
      return (
        <Card bg="warning" text="dark" className="mt-3 mb-3">
          <Card.Body className="text-center">
            <Card.Text className="mb-0">¡Tu membresía vence hoy!</Card.Text>
          </Card.Body>
        </Card>
      );
    }
    if (daysLeft <= 7) {
      return (
        <Card bg="info" text="white" className="mt-3 mb-3">
          <Card.Body className="text-center">
            <Card.Text className="mb-0">
              Falta{daysLeft === 1 ? '' : 'n'} <strong>{daysLeft}</strong> día{daysLeft === 1 ? '' : 's'} para tu próximo pago.
            </Card.Text>
          </Card.Body>
        </Card>
      );
    }
    return null; // No mostrar nada si faltan más de 7 días
  };

  return (
    <Container style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <Row>
        <Col md={4}>
          <Card>
            <Card.Header as="h5">Mi Perfil</Card.Header>
            <Card.Body className="text-center">
              <Card.Title>{user.name}</Card.Title>
              <Card.Text>{user.email}</Card.Text>
            </Card.Body>
          </Card>
          {getPaymentAlert()}
        </Col>
        <Col md={8}>
          <Card>
            <Card.Header as="h5">Detalles de Membresía</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <strong>Tipo de Plan:</strong> {user.membership}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Próximo Pago:</strong> {user.nextPayment}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Historial de Pagos:</strong> <Link to="/historial-pagos">Ver historial</Link>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Mi Rutina:</strong> <a href="#">Ver rutina actual</a>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;
