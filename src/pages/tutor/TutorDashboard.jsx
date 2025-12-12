import React from "react";
import { Container, Card, Row, Col } from "react-bootstrap";

const TutorDashboard = () => {
  return (
    <Container>
      <h1 className="mb-4">Tutor Dashboard</h1>
      <p>Welcome back, Tutor!</p>
      <Row>
        <Col md={4}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Questions to Answer</Card.Title>
              <Card.Text>You have 5 new questions from students.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Upcoming Classes</Card.Title>
              <Card.Text>
                Your next class is CS101 at 10:00 AM tomorrow.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Recent Activity</Card.Title>
              <Card.Text>Jane Doe replied to your post.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default TutorDashboard;
