import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useLocation, useNavigate } from "react-router-dom";

function ResultsSection() {
  const location = useLocation();
  const navigate = useNavigate();
  const { correctAnswer = "", name = "", category = "", difficulty = "" } = location.state || {};

  const handleStartOver = () => {
    navigate("/");
  };

  const handleAnotherQuestion = () => {
    // Pass name back to QuestionForm, or pass the whole state if needed
    navigate("/question-form", { state: { name, category, difficulty } });
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="auto">
          <h2 className="text-center mt-4">Quiz Results</h2>
          {correctAnswer ? (
            <p className="text-center">Sorry {name} the correct answer was: {correctAnswer}</p>
          ) : (
            <p className="text-center">Congratulations {name} you answered correctly!</p>
          )}
          <div className="text-center mt-4">
            <Button variant="secondary" className="me-2" onClick={handleStartOver}>
              Start Over
            </Button>
            <Button variant="primary" onClick={handleAnotherQuestion}>
              Get Another Question
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ResultsSection;
