import React from 'react';
import { Container } from 'react-bootstrap';

const BlogPage = () => {
  return (
    <Container style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <h1>Nuestro Blog</h1>
      <p>Próximamente, artículos sobre fitness, nutrición y bienestar.</p>
      {/* Aquí se mapearían las entradas del blog */}
    </Container>
  );
};

export default BlogPage;
