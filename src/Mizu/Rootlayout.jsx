import React, { useEffect } from 'react'
import Navber from "../Layout/Navber"
import { Outlet,Navigate, useNavigation, useNavigate } from 'react-router-dom'

function Rootlayout() {
  let navigate =useNavigate()
  let loginer=true;

  useEffect(()=>{
    if(!loginer){
      navigate("/Login")
    }
  },[])
  return (
    <>
  
      <Navber/>
      <Outlet/>
     
    </>
  )
}

export default Rootlayout
