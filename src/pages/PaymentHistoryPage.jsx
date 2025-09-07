import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Container, Card, Table, Button } from 'react-bootstrap';
import { Navigate, Link } from 'react-router-dom';

const PaymentHistoryPage = () => {
  const { user, isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return (
    <Container style={{ paddingTop: '80px', minHeight: 'calc(100vh - 120px)' }}>
      <Card>
        <Card.Header as="h5">Historial de Pagos</Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Fecha Pago</th>
                <th>Plan Contratado</th>
                <th>Monto</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {user.paymentHistory && user.paymentHistory.map((payment, index) => (
                <tr key={payment.id}>
                  <td>{index + 1}</td>
                  <td>{payment.date}</td>
                  <td>{payment.plan}</td>
                  <td>{payment.amount}</td>
                  <td><span className="badge bg-success">{payment.status}</span></td>
                </tr>
              ))}
            </tbody>
          </Table>
          {(!user.paymentHistory || user.paymentHistory.length === 0) && (
            <p className="text-center">No hay historial de pagos para mostrar.</p>
          )}
          <div className="text-center mt-4">
            <Button as={Link} to="/dashboard" variant="secondary">Volver al Perfil</Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PaymentHistoryPage;
