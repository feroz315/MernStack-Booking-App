import React from 'react';
import Data from '../Data/Data';
import ResponsiveHeader from '../Compoents/Header';
import { Box, Grid, Typography } from '@mui/material';
import Cards from '../Compoents/Card';
import Silder from '../Compoents/Silder';
import Clients from './Clients';
import Blogs from './Blog';
import Footer from './Footer';



const DashBoard = () => {
  return (
    <>
      <ResponsiveHeader />
       <Silder />

    <Box mt={"20px"}>
     <Grid container spacing={2}>
     {Data.map((item,index) => {
      return(
        <Grid item lg={3} key={index}>
        <Cards 
        image={item.image}
        title={item.title}
        desc={item.desc}
        Modal={item.Modal}
        price={item.price}
        />
          
        </Grid>
          
      )
    })}
   
    </Grid>   
      </Box>
      
      <div className='middle-text'>
       <h5>Why Rent A Car With Rently?</h5>
        <p>Rently Car Rental Service is widely regarded as one of the best Car Rental Service Providers serving not only Karachi but other major cities of Pakistan as well.</p>
        <p>The Rently team has extensive experience in renting cars in Karachi, allowing us to optimise your travel needs and make it simple for you to find the ideal vehicle for your journey. Our team of dedicated professionals strives to make your trip more enjoyable and is available to you 24 hours a day, seven days a week.</p>        
       
        <h4>Few Reasons to choose Rently over other car rental services:</h4>
         
        <div>
          <h5>1. There Are No Hidden Charges</h5>
           <p>Insurance is already included in the price of Rently Cars, so what you see online is exactly what you will be charged in addition to VAT and fuel.</p>

          <h5>2. Flexible Pricing Packages</h5>
           <p>There is no such thing as one size fits all. Therefore Rently car rental offers flexible pricing packages. The packages are made in such a way that there is an optimal balance of time and kilometres for your needs and goals. You can always modify them as per your requirements.</p>

           <h5>3. 24 Hours Assistance</h5>
           <p>Rently provides assistance 24 hours a day, seven days a week. In an unfortunate incident of a breakdown, we will send a replacement car as soon as possible. You are never too far away for us.</p>
             </div>
          
       </div>
      
       <Blogs />
        <Clients />
         <Footer />
       




    </>
 
  )
}




export default DashBoard;