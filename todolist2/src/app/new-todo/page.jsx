"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const newTodopage = () => {
  const [title, setTitle] = useState("");
  const router = useRouter();

  const handleInputChange = (e) => {
    setTitle(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos`, {
        method: "POST",
        body: JSON.stringify({
          title: title,
          isCompleted: false,
          createdAt: new Date().toISOString(),
        }),
      });

      alert("투두리스트가 등록되었습니다.");

      router.push("/todolist");
    } catch (error) {
      console.error("error!", error);
    }
  };

  return (
    <form className="m-4" onSubmit={handleSubmit}>
      <input
        type="text"
        className="border"
        value={title}
        onChange={handleInputChange}
      />
      <button className="border rounded bg-gray-100 ml-2">등록</button>
    </form>
  );
};

export default newTodopage;
