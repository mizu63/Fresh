import React from 'react'
import Navber from "../Layout/Navber"
import { Outlet } from 'react-router-dom'

function Rootlayout() {
  return (
    <>
  
      <Navber/>
      <Outlet/>
     
    </>
  )
}

export default Rootlayout
