import Link from "next/link";
import React from "react";

const TodoDetailpage = async ({ params }) => {
  const { id } = params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos/${id}`);
  const data = await res.json();

  return (
    <div className="m-4">
      <Link href="/todolist" className="border rounded bg-gray-100">뒤로가기</Link>
      <p>{data.title}</p>
      <p>{data.isCompleted===true ? "완료" : "미완료"}</p>
      <p>{data.createdAt}</p>
    </div>
  );
};

export default TodoDetailpage;
