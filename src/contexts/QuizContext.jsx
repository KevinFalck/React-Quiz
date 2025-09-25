import React, { createContext, useReducer } from "react";
import { quizReducer, initialQuestions } from "../reducers/quizReducer.jsx";

export const QuizContext = createContext({
  questions: [],
});

export function QuizProvider({ children }) {
  const [questions, dispatch] = useReducer(quizReducer, initialQuestions);

  return (
    <QuizContext.Provider value={{ questions, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}
