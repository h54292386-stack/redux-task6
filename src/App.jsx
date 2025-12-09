import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, editTodo } from "./redux/todoSlice";
import { selectTodos, selectTodoCount } from "./redux/todoSelector";



export default function App() {
  const [text, setText] = useState("");
  const [editableId, setEditableId] = useState(null);

  const todos = useSelector(selectTodos);
  const count = useSelector(selectTodoCount);
  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (!text.trim()) return;

    if (editableId) {
      dispatch(editTodo({ id: editableId, text }));
      setEditableId(null);
    } else {
      dispatch(addTodo(text));
    }
    setText("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>Todo List ({count})</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleSubmit}>
        {editableId ? "Update Task" : "Add Task"}
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: 10 }}>
            {todo.text}{" "}
            <button onClick={() => dispatch(deleteTodo(todo.id))}> Delete</button>
            <button
              onClick={() => {
                setEditableId(todo.id);
                setText(todo.text);
              }}
            >
               Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


