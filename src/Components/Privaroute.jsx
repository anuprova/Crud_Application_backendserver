import React from 'react'
import { Navigate ,Outlet } from 'react-router-dom';

const Privaroute = () => {
   const isAuth = localStorage.getItem("loginData");
  return  isAuth? <Outlet/> :  <Navigate to ="/"/>
 
}

export default Privaroute