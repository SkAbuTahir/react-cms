import { useState } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap'
import { Star, Send } from 'lucide-react'

export default function ConsumerFeedback() {
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    rating: 0,
    category: '',
    message: ''
  })
  const [showAlert, setShowAlert] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Store feedback in localStorage
    const existingFeedback = JSON.parse(localStorage.getItem('feedback') || '[]')
    const newFeedback = {
      ...feedback,
      id: Date.now(),
      date: new Date().toISOString()
    }
    localStorage.setItem('feedback', JSON.stringify([...existingFeedback, newFeedback]))
    
    setShowAlert(true)
    setFeedback({ name: '', email: '', rating: 0, category: '', message: '' })
    setTimeout(() => setShowAlert(false), 3000)
  }

  const handleRating = (rating) => {
    setFeedback(prev => ({ ...prev, rating }))
  }

  return (
    <Container fluid className="p-4">
      <Row>
        <Col lg={8} className="mx-auto">
          <h2 className="fw-bold mb-4">Consumer Feedback</h2>
          
          {showAlert && (
            <Alert variant="success" className="mb-4">
              Thank you for your feedback! We appreciate your input.
            </Alert>
          )}

          <Card>
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name *</Form.Label>
                      <Form.Control
                        type="text"
                        value={feedback.name}
                        onChange={(e) => setFeedback(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        value={feedback.email}
                        onChange={(e) => setFeedback(prev => ({ ...prev, email: e.target.value }))}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Rating *</Form.Label>
                  <div className="d-flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={24}
                        className={`cursor-pointer ${star <= feedback.rating ? 'text-warning' : 'text-muted'}`}
                        fill={star <= feedback.rating ? 'currentColor' : 'none'}
                        onClick={() => handleRating(star)}
                        style={{ cursor: 'pointer' }}
                      />
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Select
                    value={feedback.category}
                    onChange={(e) => setFeedback(prev => ({ ...prev, category: e.target.value }))}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="service">Service Quality</option>
                    <option value="product">Product Quality</option>
                    <option value="support">Customer Support</option>
                    <option value="billing">Billing</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="complaint">Complaint</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={feedback.message}
                    onChange={(e) => setFeedback(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Please share your feedback..."
                  />
                </Form.Group>

                <Button type="submit" variant="primary" className="d-flex align-items-center">
                  <Send size={16} className="me-2" />
                  Submit Feedback
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}