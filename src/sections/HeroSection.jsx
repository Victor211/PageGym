import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Estilos en línea para el Hero, idealmente irían en un archivo CSS.
const heroStyle = {
  // Usaremos un color de fondo oscuro como placeholder.
  // Más adelante, podemos reemplazarlo con una imagen de fondo.
  // backgroundImage: 'url(/path/to/your/image.jpg)', 
  backgroundColor: '#212529', // Dark gray
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  color: 'white',
  padding: '100px 0',
  textAlign: 'center',
};

const HeroSection = () => {
  return (
    <div style={heroStyle}>
      <Container>
        <h1 className="display-3 fw-bold">Transforma tu cuerpo, transforma tu vida</h1>
        <p className="lead my-4">
          Únete a nuestra comunidad y alcanza tus metas de fitness con los mejores equipos y entrenadores.
        </p>
        <Button as={Link} to="/servicios" variant="danger" size="lg">
          Ver Planes
        </Button>
      </Container>
    </div>
  );
};

export default HeroSection;
