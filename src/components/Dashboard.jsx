import React from 'react';
import { Navbar, Nav, Container, Row, Col } from 'react-bootstrap';
import BlogCard from './BlogCard';

const Dashboard = () => {
  // Sample blog post data
  const blogPosts = [
    {
      id: 1,
      title: "Getting Started with React",
      description: "Learn the fundamentals of React and how to build your first component. This comprehensive guide covers everything from JSX to state management."
    },
    {
      id: 2,
      title: "Mastering React Bootstrap",
      description: "Discover how to create beautiful, responsive UIs using React Bootstrap components. Perfect for rapid prototyping and production applications."
    },
    {
      id: 3,
      title: "State Management in React",
      description: "Explore different approaches to managing state in React applications, from useState to Context API and external libraries."
    },
    {
      id: 4,
      title: "Building Responsive Web Apps",
      description: "Learn best practices for creating responsive web applications that work seamlessly across all devices and screen sizes."
    }
  ];

  const handleReadMore = (postId) => {
    alert(`Reading more about post ${postId}. This would typically navigate to a detailed post view.`);
  };

  return (
    <div className="dashboard-container">
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="#home">Blog Dashboard</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#posts">Posts</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        <div className="posts-grid">
          <h2 className="text-center mb-4">Latest Blog Posts</h2>
          <Row>
            {blogPosts.map((post) => (
              <Col key={post.id} xs={12} md={6} lg={3} className="mb-4">
                <BlogCard
                  title={post.title}
                  description={post.description}
                  onReadMore={() => handleReadMore(post.id)}
                />
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default Dashboard;
