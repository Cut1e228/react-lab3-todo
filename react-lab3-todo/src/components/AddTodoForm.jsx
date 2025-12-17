import { useState } from "react";

function AddTodoForm({ onAddTodo }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    onAddTodo(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add new task..."
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddTodoForm;
