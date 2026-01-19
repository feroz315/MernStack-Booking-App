import React,{ useState } from 'react';


const ResponsiveHeader = () => {

  return (
   <div className='header-ngwarrap'>
    <div className='heading-img'>
     <img src='/public/images/logo.png' width="65%" routerlink="/dashboard" alt="rently"/>
       </div>
       <div className='d-flex gap-4'>
         <p><a href="/about-us">About Us</a></p>
          <p><a href="/search-car">Search A Car</a></p>
           <p><a href="/vehicles">Vehicles</a></p>
            <p><a href="/our-clients">Our Clients</a></p>
              <p><a href="/blog">Blog</a></p>
               <p><a href="/contact">Contact Us</a></p>    
               </div>
                <div className='d-flex gap-2'>
                 <p><a href="/">Login</a></p>
                  |
                 <p><a href="/signup">Signup</a></p>                    
              </div>
      </div>
  );
}



export default ResponsiveHeader;







