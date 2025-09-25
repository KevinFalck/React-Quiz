import React, { useContext } from "react";
import Accordion from "react-bootstrap/Accordion";
import Stack from "react-bootstrap/Stack";
import QuestionItem from "./QuestionItem.jsx";
import { QuizContext } from "../contexts/QuizContext.jsx";

export default function QuizAccordion({ category }) {
  const { questions } = useContext(QuizContext);

  const filtered =
    category === "Toutes"
      ? questions
      : questions.filter((q) => q.category === category);

  return (
    <Accordion alwaysOpen>
      {filtered.map((q) => (
        <Accordion.Item eventKey={String(q.id)} key={q.id}>
          <Accordion.Header>
            <Stack direction="horizontal" className="w-100">
              <span>{q.question}</span>
              {q.validation !== null && (
                <span
                  className={`ms-auto ${
                    q.validation ? "text-success" : "text-danger"
                  }`}
                >
                  {q.validation ? "Juste" : "Faux"}
                </span>
              )}
            </Stack>
          </Accordion.Header>
          <Accordion.Body>
            <QuestionItem question={q} />
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
