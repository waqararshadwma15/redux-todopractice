import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        title: action.payload.title,
        completed: action.payload.completed,
      };
      state.todos.push(todo);
      console.log("Add todo", todo);
    },

    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(
        (todo) => todo.id !== action.payload
      );
    },

    editTodos: (state, action) => {
      const { id, title, completed } = action.payload;
      const existingTodos = state.todos.find((todo) => todo.id === id);

      if (existingTodos) {
        existingTodos.title = title;
        existingTodos.completed = completed;
      }
    },
  },
});

export default todoSlice.reducer;
export const { addTodo, deleteTodo, editTodos } = todoSlice.actions;
