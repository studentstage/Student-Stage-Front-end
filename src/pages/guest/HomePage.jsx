import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchPosts } from "../../api/postsApi";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const response = await fetchPosts();
        setPosts(response.data); // Assuming the posts are in response.data
      } catch (err) {
        setError("Failed to load posts. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5 mb-4">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1>Welcome to the University Platform</h1>
              <p className="lead">
                Connect with tutors, find answers to your questions, and succeed
                in your studies.
              </p>
              <Button
                as={Link}
                to="/register"
                variant="light"
                size="lg"
                className="me-2"
              >
                Get Started
              </Button>
              <Button as={Link} to="/login" variant="outline-light" size="lg">
                Login
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* News and Info Section */}
      <Container>
        <Row>
          {/* News Section - Now with real data! */}
          <Col md={8}>
            <h2 className="mb-4">Latest News & Announcements</h2>

            {loading && <Spinner animation="border" />}
            {error && <Alert variant="danger">{error}</Alert>}

            {!loading &&
              !error &&
              posts.map((post) => (
                <Card className="mb-4" key={post.id}>
                  <Card.Body>
                    <Card.Title>{post.title}</Card.Title>
                    <Card.Text>{post.content}</Card.Text>
                    <Button variant="primary">Read More</Button>
                  </Card.Body>
                  <Card.Footer className="text-muted">
                    Posted by {post.author} on{" "}
                    {new Date(post.created_at).toLocaleDateString()}
                  </Card.Footer>
                </Card>
              ))}
          </Col>

          {/* Summary Info Section */}
          <Col md={4}>
            <h2 className="mb-4">Platform Summary</h2>
            <Card>
              <Card.Header as="h5">For Students</Card.Header>
              <Card.Body>
                <ul>
                  <li>Ask questions and get answers from peers and tutors.</li>
                  <li>Access course materials and video tutorials.</li>
                  <li>Track your class schedule and attendance.</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default HomePage;
