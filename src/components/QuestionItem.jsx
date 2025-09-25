import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Stack from "react-bootstrap/Stack";
import { useContext } from "react";
import { QuizContext } from "../contexts/QuizContext.jsx";

export default function QuestionItem({ question }) {
  const { dispatch } = useContext(QuizContext);

  const isValidated = question.validation !== null;

  const handleValidate = (isCorrect) => {
    if (isValidated) return;
    dispatch({ type: "VALIDATE", payload: { id: question.id, isCorrect } });
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title className="mb-3">Réponse</Card.Title>
        <div className="mb-3">{question.answer}</div>
        <Stack direction="horizontal" gap={2}>
          <Button
            size="sm"
            variant="success"
            disabled={isValidated}
            onClick={() => handleValidate(true)}
          >
            Juste
          </Button>
          <Button
            size="sm"
            variant="danger"
            disabled={isValidated}
            onClick={() => handleValidate(false)}
          >
            Faux
          </Button>
        </Stack>
      </Card.Body>
    </Card>
  );
}
