import React from 'react'

function Listitem({text,className}) {
  return (
    <li className={`text-2xl text-black font-semibold font-pop ${className}`}>{text}</li>
  )
}

export default Listitem
