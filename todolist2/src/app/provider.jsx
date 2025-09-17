"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const TodoListContext = createContext();

export function useTodolist() {
  return useContext(TodoListContext);
}

export function TodoListProvider({ children }) {
  const [todos, setTodos] = useState([]);
  
  return (
    <TodoListContext.Provider
      value={{
        todos: todos,
        setTodos: setTodos,
      }}
    >
      {children}
    </TodoListContext.Provider>
  );
}
