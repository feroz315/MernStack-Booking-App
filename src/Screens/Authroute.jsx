import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'




const Authroute = () => {
  return !localStorage.getItem("user") ? (
     <Outlet /> )
     : ( <Navigate to={'/dashboard'} />
     )
}



export default Authroute;