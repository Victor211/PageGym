import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Navigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Limpiar errores previos
    try {
      // Simulación de login. En una app real, aquí iría la validación.
      if (email && password) {
        login({ email }); // Pasamos el email para simular la carga de datos
        navigate('/dashboard');
      } else {
        setError('Por favor, completa todos los campos.');
      }
    } catch {
      setError('Error al iniciar sesión. Inténtalo de nuevo.');
    }
  };

  // Si el usuario ya está logueado, no debería ver esta página
  if (isLoggedIn) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <Card className="shadow-sm" style={{ width: '400px' }}>
        <Card.Body>
          <h3 className="text-center mb-4">Área de Clientes</h3>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="Ingresa tu email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="Contraseña" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>
            
            <Button variant="danger" type="submit" className="w-100">
              Ingresar
            </Button>
            <Link to="/register" className="d-block text-center mt-3">¿No tienes cuenta? Regístrate</Link>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LoginPage;
