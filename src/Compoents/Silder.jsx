import { Button } from '@mui/material'
import React,{ useState } from 'react'
import { FaBeer } from "react-icons/fa";



const Silder = ({ slides }) => {
const [ current,setCurrent ] = useState(0)
// const length = slides.length; 

const nextslider = () => {
setCurrent(current === length -1 ? 0 : current + 1 )
}

const prevslider = () => {
setCurrent(current === 0 ? length -1 : current - 1 )
  }
  
  return (
  <>
  
    <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="/public/images/slider-img/slider-2.jpg" class="d-block w-100" height="700px" />
    </div>
    <div class="carousel-item">
      <img src="/public/images/slider-img/slider-2.jpg" class="d-block w-100" />
    </div>
    <div class="carousel-item">
      <img src="/public/images/slider-img/slider-3.jpg" class="d-block w-100"/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" 
   data-bs-target="#carouselExampleControls" data-bs-slide="prev"  onClick={() => prevslider()}>
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" 
   data-bs-target="#carouselExampleControls" data-bs-slide="next" onClick={() => nextslider()}>
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>   
     </div>



     <>
     <div className='Row'>
     <div className='Col'>
     <h3>welcome</h3>
     
     
     </div>
     </div>
     </>
  <div className='time-pickup'>
  
   
      
        
    </div>
     
</>
  )
}



export default Silder;

