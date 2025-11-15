import React from 'react'

function Container({children }) {
  return (
    <div className='max-w-[1270px] mx-auto p-2.5 '
     style={{
        boxShadow: '4px 0 6px -2px rgba(0,0,0,0.5), -4px 0 6px -2px rgba(0,0,0,0.5)'
      }}
    
    >
      {children}
    </div>
  )
}

export default Container