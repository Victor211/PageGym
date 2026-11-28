import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { plans } from '../data/plans';

const RegisterPlanPage = () => {
  const { planTitle } = useParams();
  const { user, isLoggedIn } = useAuth();
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(false);

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  // Solo se aceptan planes que existen. useParams ya entrega el valor decodificado.
  const plan = plans.find((p) => p.title === planTitle);
  if (!plan) {
    return <Navigate to="/servicios" replace />;
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) {
      // Aquí iría la lógica para subir el archivo a un servidor
      setSuccess(true);
    } else {
      alert('Por favor, selecciona un archivo como comprobante.');
    }
  };

  if (success) {
    return (
      <Container style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }} className="d-flex justify-content-center align-items-center">
        <Alert variant="success" className="text-center">
          <h4>¡Inscripción Enviada!</h4>
          <p>Hemos recibido tu comprobante de pago. Tu inscripción al <strong>{plan.title}</strong> será confirmada en breve.</p>
          <hr />
          <Button as={Link} to="/dashboard" variant="success">Ir a Mi Perfil</Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <Card className="w-75 mx-auto">
        <Card.Header as="h4">Confirmar Inscripción</Card.Header>
        <Card.Body>
          <Card.Text>Hola, <strong>{user.name}</strong>.</Card.Text>
          <Card.Text>
            Estás a punto de inscribirte en el <strong>{plan.title}</strong>.
          </Card.Text>
          <Card.Text className="text-muted">
            Para finalizar, por favor, sube una foto de tu comprobante de pago.
          </Card.Text>
          <hr />
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formFile" className="mb-3">
              <Form.Label>Comprobante de Pago</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} required />
            </Form.Group>
            <Button variant="danger" type="submit" className="w-100">
              Confirmar Inscripción
            </Button>
            <Button as={Link} to="/" variant="secondary" className="w-100 mt-2">
              Cancelar
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default RegisterPlanPage;