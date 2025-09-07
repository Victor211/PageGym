import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    
    // En una aplicación real, aquí llamarías a tu API para registrar al usuario.
    // Por ahora, solo simulamos el éxito y redirigimos al login.
    console.log('Usuario registrado:', { name, email });
    alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
    navigate('/login');
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <Card className="shadow-sm" style={{ width: '400px' }}>
        <Card.Body>
          <h3 className="text-center mb-4">Crear Cuenta</h3>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Nombre Completo</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Ingresa tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>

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
                placeholder="Crea una contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>
            
            <Button variant="danger" type="submit" className="w-100">
              Registrarse
            </Button>
            <Link to="/login" className="d-block text-center mt-3">¿Ya tienes cuenta? Inicia sesión</Link>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default RegisterPage;