import React from "react";
import Sidebar from "../components/Sidebar";
import { FaUsers, FaTasks, FaEnvelope } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Row, Col, ListGroup, ProgressBar, Container } from "react-bootstrap";
import ChatWindow from "../components/ChatWindow";
const Dashboard: React.FC = () => {
  // dummy podaci, kasnije možeš povući iz API-ja
  const clientsCount = 25;
  const openRequests = 7;
  const messages = [
    'Hej, jesi li video zahtev?',
    'Potrebna ponuda ASAP',
    'Hvala na pomoći!'
  ];

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <Sidebar />
      {/* Glavni sadržaj */}
      <Container fluid className="p-4">
        <h1 className="mb-4 display-5 text-primary fw-bold">Dobro došli u Dashboard!</h1>

        <Row className="g-4">
          {/* Broj klijenata */}
          <Col xs={12} md={4}>
            <Card className="shadow-sm border-0 rounded-4 text-center p-3">
              <Card.Body>
                <FaUsers size={40} className="text-primary mb-2" />
                <Card.Title className="fw-bold">Broj klijenata</Card.Title>
                <Card.Text className="display-6 text-dark">{clientsCount}</Card.Text>
                <ProgressBar now={(clientsCount / 100) * 100} variant="primary" />
              </Card.Body>
            </Card>
          </Col>

          {/* Otvoreni zahtevi */}
          <Col xs={12} md={4}>
            <Card className="shadow-sm border-0 rounded-4 text-center p-3">
              <Card.Body>
                <FaTasks size={40} className="text-warning mb-2" />
                <Card.Title className="fw-bold">Otvoreni zahtevi</Card.Title>
                <Card.Text className="display-6 text-dark">{openRequests}</Card.Text>
                <ProgressBar now={(openRequests / 20) * 100} variant="warning" />
              </Card.Body>
            </Card>
          </Col>

          {/* Poslednje poruke */}
          <Col xs={12} md={4}>
            <Card className="shadow-sm border-0 rounded-4 p-3">
              <Card.Body>
                <FaEnvelope size={40} className="text-success mb-2" />
                <Card.Title className="fw-bold">Poslednje poruke</Card.Title>
                <ListGroup variant="flush" className="mt-3">
                  {messages.map((msg, idx) => (
                    <ListGroup.Item key={idx} className="py-2 px-3 rounded mb-2 shadow-sm">
                      {msg}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Dodatne sekcije za “wow” efekat */}
        <Row className="mt-5 g-4">
          <Col xs={12} md={6}>
            <Card className="shadow-lg border-0 rounded-4 p-4 bg-gradient bg-primary text-white">
              <Card.Body>
                <Card.Title className="fw-bold">Statistika klijenata</Card.Title>
                <Card.Text>Prosečan broj zahteva po klijentu: 3.5</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card className="shadow-lg border-0 rounded-4 p-4 bg-gradient bg-success text-white">
              <Card.Body>
                <Card.Title className="fw-bold">Statistika poruka</Card.Title>
                <Card.Text>Najaktivniji korisnik poslao 15 poruka danas</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        
      <ChatWindow />
      </Container>
    </div>
  );
};

export default Dashboard;
