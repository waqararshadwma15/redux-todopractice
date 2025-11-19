import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, editTodos } from "./features/todoSlice";
import {useGetProductsQuery} from "./services/product"


function App() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const dispatch = useDispatch();
  // Correct selector
  const todos = useSelector((state) => state.todos.todos);

  function handleAddTodo() {
    dispatch(
      addTodo({
        title: input,
        completed: false,
      })
    );
    setInput("");
  }

  const {data} = useGetProductsQuery();

  function handleDeleteTodo(id) {
    dispatch(deleteTodo(id));
  }

  function handleEditTodo(id) {
    if (input.trim()) {
      dispatch(editTodos({ id, title: input }));
      setInput("");
      setEditId(null);
    }
  }

  function startEdit(todo) {
    setEditId(todo.id);
    setInput(todo.title);
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-black">
      <div>
        <input
          className="text-white border border-white p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={editId ? () => handleEditTodo(editId) : handleAddTodo}
          className="ml-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          {editId ? "Update" : "Add"} Todo
        </button>
      </div>

      <div className="mt-4">
        {data?.map((todo) => (
          <div key={todo.id} className="text-white flex gap-4 mb-2">
            <span>{todo.title}</span>
            <button
              onClick={() => startEdit(todo)}
              className="text-yellow-500 hover:text-yellow-700"
            >
              Edit
            </button>
            <button
              onClick={() => handleDeleteTodo(todo.id)}
              className="text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
