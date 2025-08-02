// when the user navigates to the QuestionForm component, it should display a welcome message with the user's name
// and get a question form ready for the quiz. from https://opentdb.com/api.php?amount=1&category=9&difficulty=easy&type=multiple

import axios from "axios";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import Form from "react-bootstrap/Form";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

function QuestionForm() {
  const location = useLocation();
  const initialForm = location.state || {
    name: "",
    category: "",
    difficulty: "",
  };
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [shuffledAnswers, setShuffledAnswers] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  function processAnswer() {
    let correctAnswer = '';

    if (selectedAnswer === "") {
      setErrorMsg("Please select an answer before submitting.");
      return;
    }
    const isCorrect = selectedAnswer === question.correct_answer;
    if (!isCorrect) {
      correctAnswer = question.correct_answer;
    } else {
      correctAnswer = "";
    }
    // Pass name and correctAnswer to results-section
    navigate('/results-section', { 
      state: { 
        correctAnswer, 
        name: initialForm.name,
        category: initialForm.category,
        difficulty: initialForm.difficulty

      } 
    });
    setSelectedAnswer("");
  }

  // Add this function
  function handleQuitQuiz() {
    navigate("/");
  }

  // Fetch a question from Open Trivia DB API when component mounts
  useEffect(() => {
    if (initialForm.category && initialForm.difficulty) {
      const url = `https://opentdb.com/api.php?amount=1&category=${initialForm.category}&difficulty=${initialForm.difficulty}&type=multiple`;
      axios
        .get(url)
        .then((res) => {
          const data = res.data;
          if (data.results && data.results.length > 0) {
            setQuestion(data.results[0]);
            // Shuffle answers only once when question is loaded
            const answers = [
              ...data.results[0].incorrect_answers,
              data.results[0].correct_answer,
            ];
            setShuffledAnswers(answers.sort(() => Math.random() - 0.5));
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [initialForm.category, initialForm.difficulty]);

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="auto">
          {initialForm.name && (
            <h2 className="text-center mb-4">Welcome, {initialForm.name}!</h2>
          )}
          <p className="text-center mb-2">
            Select an Answer and Submit Your Response.
          </p>
          <p className="text-center mb-2">Good Luck!</p>
          {errorMsg && (
            <div className="alert alert-danger text-center" role="alert">
              {errorMsg}
            </div>
          )}
          {loading ? (
            <div className="text-center">
              <Spinner animation="border" role="status" size="sm" />
              <span className="ms-2">Loading question...</span>
            </div>
          ) : question ? (
            <Card>
              <Card.Body>
                <Card.Title
                  dangerouslySetInnerHTML={{ __html: question.question }}
                />
                <Form>
                  <div>
                    {shuffledAnswers.map((answer, idx) => (
                      <Form.Check
                        key={idx}
                        type="radio"
                        id={`answer-${idx}`}
                        name="quiz-answer"
                        label={
                          <span dangerouslySetInnerHTML={{ __html: answer }} />
                        }
                        value={answer}
                        checked={selectedAnswer === answer}
                        onChange={() => setSelectedAnswer(answer)}
                        className="mb-2"
                      />
                    ))}
                  </div>
                </Form>
              </Card.Body>
            </Card>
          ) : (
            <div className="text-center text-danger">
              Could not load a question. Please try again.
            </div>
          )}
          <Card.Footer className="text-center">
            <div className="text-center">
              <Button
                variant="primary"
                type="submit"
                className="mt-2"
                size="sm"
                onClick={() => processAnswer()}
              >
                Submit Answer
              </Button>
              <Button
                variant="primary"
                type="button"
                className="mt-2 ms-4"
                size="sm"
                onClick={handleQuitQuiz} // <-- Add this
              >
                Quit Quiz
              </Button>
            </div>
          </Card.Footer>
        </Col>
      </Row>
    </Container>
  );
}

export default QuestionForm;
