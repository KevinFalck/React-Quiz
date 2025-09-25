import { createContext, useContext, useReducer } from "react";
import { quizReducer, initialQuestions } from "../reducers/quizReducer.jsx";

const QuizContext = createContext({ questions: [], dispatch: () => {} });

export function QuizProvider({ children }) {
  const [questions, dispatch] = useReducer(quizReducer, initialQuestions);

  return (
    <QuizContext.Provider value={{ questions, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  return useContext(QuizContext);
}
