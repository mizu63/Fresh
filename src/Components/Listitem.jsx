import React from 'react'
import { Link, useLocation } from "react-router-dom";

function Listitem({ text, className, to }) {
  const { pathname } = useLocation();

  return (
    <li className='text-2xl font-semibold font-pop '>
      <Link
        to={to}
        className={`${pathname === to ? "text-orange-700 " : ""} ${className}`}
      >
        {text}
      </Link>
    </li>
  );
}

export default Listitem;
