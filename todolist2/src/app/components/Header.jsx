import Link from "next/link";
import React from "react";

const Header = () => {
  return <div className="flex justify-between m-4">
    <p><Link href="/">Home</Link></p>
    <nav>
      <ul className="flex gap-4">
        <li><Link href="todolist">Todolist</Link></li>
        <li><Link href="new-todo">NEW-todo</Link></li>
        <li><Link href="status">Status</Link></li>
      </ul>
    </nav>
  </div>;
};

export default Header;
