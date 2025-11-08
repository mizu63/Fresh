import React from 'react'

function Container({children }) {
  return (
    <div className='w-[1270px] mx-auto p-2.5 shadow-black shadow-2xl  '>
      {children}
    </div>
  )
}

export default Container