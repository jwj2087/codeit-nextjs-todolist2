"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useTodolist } from "../provider";

const todolistpage = () => {
  const { todos, setTodos } = useTodolist();
  const [order, setOrder] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos`);
      const data = await res.json();
      setTodos(data);
    };
    fetchData();
  }, []);

  const handleCompleteToggle = async (todo) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          isCompleted: !todo.isCompleted,
        }),
      });

      setTodos((prev) => {
        return prev.map((t) => {
          if (t.id === todo.id) {
            return {
              ...t,
              isCompleted: !t.isCompleted,
            };
          } else {
            return t;
          }
        });
      });
    } catch (error) {
      console.error("error!", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos/${id}`, {
        method: "DELETE",
      });

      setTodos((prev) => {
        return prev.filter((t) => {
          return t.id !== id;
        });
      });
    } catch (error) {
      console.error("error!", error);
    }
  };

  const handleSelect = (e) => {
    const select = e.target.value;
    if (select === "recent") {
      const orderList = todos.sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
      setOrder(orderList);
    } else if (select === "todo") {
      const orderList = todos.sort((a, b) => a.isCompleted - b.isCompleted);
      setOrder(orderList);
    } else if (select === "abc") {
      const orderList = todos.sort((a, b) => b.title.localeCompare(a.title));
      setOrder(orderList);
    }
  };

  return (
    <div className="m-4">
      <select name="order" id="order" onChange={handleSelect}>
        <option value="recent">등록일자 순</option>
        <option value="todo">할일 순</option>
        <option value="abc">가나다(abc) 순</option>
      </select>
      {todos.map((todo) => (
        <div key={todo.id} className="flex gap-2">
          <Link href={`todolist/${todo.id}`}>{todo.title}</Link>
          <button
            className="border rounded bg-gray-100"
            onClick={() => handleCompleteToggle(todo)}
          >
            {todo.isCompleted === true ? "완료취소" : "완료"}
          </button>
          <button
            className="border rounded bg-gray-100"
            onClick={() => handleDelete(todo.id)}
          >
            삭제
          </button>
        </div>
      ))}
    </div>
  );
};

export default todolistpage;
