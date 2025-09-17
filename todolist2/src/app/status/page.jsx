import React from "react";

export const revalidate = 60; 

const statuspage = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/todos`);
  const todolist = await res.json();

  const clear = todolist.filter((todo) => {
    return todo.isCompleted === true;
  })

  const noneClear = todolist.filter((todo) => {
    return todo.isCompleted === false;
  })

  return <div className="flex gap-4 m-4">
    <ul>
      <p className="bg-gray-200">완료된 목록 : {clear.length}</p>
      {clear.map((t)=>(
        <li key={t.id}>{t.title} </li>
      ))}
    </ul>
        <ul>
      <p className="bg-gray-200">미완료된 목록 : {noneClear.length}</p>
      {noneClear.map((t)=>(
        <li key={t.id}>{t.title} </li>
      ))}
    </ul>
  </div>;
};

export default statuspage;
