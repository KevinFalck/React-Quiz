import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import FilterQuiz from "./components/FilterQuiz.jsx";
import QuizAccordion from "./components/QuizAccordion.jsx";

function App() {
  const [category, setCategory] = useState("Toutes");

  return (
    <Container as="main" className="py-4">
      <h2 className="quiz-title">Quiz Interactif</h2>
      <FilterQuiz category={category} onChange={setCategory} />
      <QuizAccordion category={category} />
    </Container>
  );
}

export default App;
