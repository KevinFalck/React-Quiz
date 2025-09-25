import Form from "react-bootstrap/Form";

export default function FilterQuiz({ category, onChange }) {
  return (
    <Form className="mb-3">
      <Form.Label>Filtrer par catégorie</Form.Label>
      <Form.Select
        aria-label="Filtrer par catégorie"
        value={category}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="Toutes">Toutes</option>
        <option value="Math">Math</option>
        <option value="Science">Science</option>
        <option value="Histoire">Histoire</option>
      </Form.Select>
    </Form>
  );
}
