import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import logo from '../assets/logo_sinfondo.png'; 

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5 p-4 text-center">
      <Container>
        <Row>
          <Col md={4} className="mb-3 mb-md-0">
            <img 
              src={logo} 
              height="40" 
              className="d-inline-block align-top mb-2" 
              alt="Fiber Fitness logo" 
            />
            <h5>Fiber Fitness</h5>
            <p className="text-white-50">Tu meta es nuestro objetivo.</p>
          </Col>
          <Col md={4} className="mb-3 mb-md-0">
            <h5>Enlaces Rápidos</h5>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/servicios" className="text-white-50">Servicios</Nav.Link>
              <Nav.Link as={Link} to="/blog" className="text-white-50">Blog</Nav.Link>
              <Nav.Link as={Link} to="/contacto" className="text-white-50">Contacto</Nav.Link>
            </Nav>
          </Col>
          <Col md={4}>
            <h5>Redes Sociales</h5>
            <div>
              <a href="#" className="text-white me-3"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-white me-3"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-white"><i className="fab fa-instagram"></i></a>
            </div>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col>
            <p className="text-white-50">&copy; {new Date().getFullYear()} Creado por{' '}
              <a href="https://avnexpy.com/" target="_blank" rel="noopener noreferrer" className="text-white">Avnex</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
