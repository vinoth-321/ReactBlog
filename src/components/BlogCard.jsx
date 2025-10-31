import React from 'react';
import { Card, Button } from 'react-bootstrap';

const BlogCard = ({ title, description, onReadMore }) => {
  return (
    <Card className="blog-card h-100">
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h5 mb-3">{title}</Card.Title>
        <Card.Text className="flex-grow-1 text-muted">
          {description}
        </Card.Text>
        <Button 
          variant="primary" 
          onClick={onReadMore}
          className="mt-auto"
        >
          Read More
        </Button>
      </Card.Body>
    </Card>
  );
};

export default BlogCard;
