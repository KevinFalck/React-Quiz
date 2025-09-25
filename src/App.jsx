import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import FilterQuiz from "./components/FilterQuiz.jsx";
import QuizAccordion from "./components/QuizAccordion.jsx";

function App() {
  const [category, setCategory] = useState("Toutes");

  return (
    <Container className="py-4">
      <div className="app-wrap">
        <h2 className="quiz-title">Quiz Interactif</h2>
        <FilterQuiz category={category} onChange={setCategory} />
        <QuizAccordion category={category} />
      </div>
    </Container>
  );
}

export default App;
