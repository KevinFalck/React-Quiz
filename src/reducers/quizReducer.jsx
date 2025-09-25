export const initialQuestions = [
  {
    id: 1,
    category: "Math",
    question: "Combien font 2+2 ?",
    answer: "4",
    validation: null,
  },
  {
    id: 2,
    category: "Science",
    question: "Quelle est la formule de l'eau ?",
    answer: "H2O",
    validation: null,
  },
  {
    id: 3,
    category: "Histoire",
    question: "Qui a découvert l'Amérique ?",
    answer: "Christophe Colomb",
    validation: null,
  },
];

export function quizReducer(state, action) {
  switch (action.type) {
    case "VALIDATE": {
      const { id, isCorrect } = action.payload;
      return state.map((q) => {
        if (q.id !== id) return q;
        if (q.validation !== null) return q;
        return { ...q, validation: isCorrect === true };
      });
    }
    default:
      return state;
  }
}
