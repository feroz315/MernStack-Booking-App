import React from 'react';
import SignUp from '../Screens/SignUp';
import SignIn from '../Screens/Login';
import { Route, Routes } from 'react-router-dom';
import DashBoard from '../Screens/DashBoard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Authroute from '../Screens/Authroute';
import Protected from '../Screens/Protected';
import AboutUs from '../Screens/AboutUs';
import Vehicles from '../Screens/Vehicles';
import SearchCar from '../Screens/SearchCar';




const AppRouter = () => {
  return (
    <>
    <Routes>
    
   <Route element={<Authroute />}>
    <Route index element={<SignIn />} />
     <Route path='/signup' element={<SignUp />} />    
    </Route>

    <Route element={<Protected />}>
     <Route path='/dashboard' element={<DashBoard />} />
      </Route>
        
      <Route path="/about-us" element={<AboutUs />}/>
       <Route path="/vehicles" element={<Vehicles />}/>
        <Route path="/search-car" element={<SearchCar />}/>
     

    </Routes>




<ToastContainer
position="top-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
/>
</>
  )
}



export default AppRouter;