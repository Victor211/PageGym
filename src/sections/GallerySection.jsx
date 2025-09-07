import React from 'react';
import { Container, Carousel } from 'react-bootstrap';

// NOTA: Debes crear la carpeta 'src/assets/images' y colocar tus imágenes allí.
// Por ahora, usaremos placeholders.
const galleryImages = [
  {
    src: 'https://placehold.co/600x400',
    alt: 'Instalaciones del gimnasio',
    caption: 'Equipamiento de última generación'
  },
  {
    src: 'https://placehold.co/600x400',
    alt: 'Clases grupales',
    caption: 'Energía y motivación en cada clase'
  },
  {
    src: 'https://placehold.co/600x400',
    alt: 'Área de pesas',
    caption: 'Amplia variedad de pesas y máquinas'
  }
];

const GallerySection = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Nuestra Galería</h2>
        <Carousel variant="dark">
          {galleryImages.map((image, index) => (
            <Carousel.Item key={index}>
              <img
                className="d-block w-100"
                src={image.src}
                alt={image.alt}
              />
              <Carousel.Caption className="bg-dark bg-opacity-50 p-2 rounded">
                <h5>{image.caption}</h5>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default GallerySection;
