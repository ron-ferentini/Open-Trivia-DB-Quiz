import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    difficulty: "",
  });
  const [validated, setValidated] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  // Example categories, you can replace with your actual categories
  const categories = [
    { value: "", label: "Select category" },
    { value: "9", label: "General Knowledge" },
    { value: "21", label: "Sports" },
    { value: "23", label: "History" },
    { value: "17", label: "Science & Nature" },
    // Add more categories as needed
  ];

  const difficulties = [
    { value: "", label: "Select difficulty" },
    { value: "easy", label: "Easy" },
    { value: "medium", label: "Medium" },
    { value: "hard", label: "Hard" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.category && form.difficulty) {
      setValidated(true);
      setErrorMsg("");
      // Pass state object to QuestionForm via navigation state
        navigate('/question-form', { state: form });
    } else {
      setValidated(false);
      setErrorMsg("Please fill out all fields before starting the quiz.");
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="auto">
          <h2 className="text-center">
            Welcome to the Open Trivia Database Quiz App
          </h2>
          <p className="text-center">
            Test your knowledge with a variety of trivia questions!
            <br />
            To start please enter your name, select category and difficulty
            level.
            <br />
            Good luck!
          </p>
          {errorMsg && (
            <div className="alert alert-danger text-center" role="alert">
              {errorMsg}
            </div>
          )}
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group controlId="formName">
              <Form.Label className="text-center w-100">
                Enter your name:
              </Form.Label>
              <Form.Control
                size="sm"
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                className="mb-2"
                // isInvalid={validated === false && !form.name}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter your name.
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group controlId="formCategory">
              <Form.Label className="text-center w-100">
                Select category:
              </Form.Label>
              <Form.Select
                size="sm"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="mb-2"
                // isInvalid={validated === false && !form.category}
                required
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                Please select a category.
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group controlId="formDifficulty">
              <Form.Label className="text-center w-100">
                Select difficulty:
              </Form.Label>
              <Form.Select
                size="sm"
                name="difficulty"
                value={form.difficulty}
                onChange={handleChange}
                className="mb-2"
                // isInvalid={validated === false && !form.difficulty}
                required
              >
                {difficulties.map((diff) => (
                  <option key={diff.value} value={diff.value}>
                    {diff.label}
                  </option>
                ))}
              </Form.Select>
              {validated && !form.difficulty && (
                <Form.Control.Feedback type="invalid">
                  Please select a difficulty.
                </Form.Control.Feedback>
              )}
            </Form.Group>
            <div className="text-center">
              <Button
                variant="primary"
                type="submit"
                className="mt-2"
                size="sm"
              >
                Start Quiz
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default HomePage;
