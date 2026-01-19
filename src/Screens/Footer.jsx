import * as React from 'react';
import InstagramIcon from '@mui/icons-material/Instagram';

import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import { SlSocialInstagram } from "react-icons/sl";


export default function Footer() {
  return (
  <>
  <div className='main-footer'>    
    <div className='item-footer'>
    <a href="#" className='footer-link'>ABOUT US</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>OUR CLIENTS</a>
    </div>

    <div className='item-footer'>
    <a href="#" className='footer-link'>REGISTER YOUR CAR</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>TERMS OF USE</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>FAQs</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>PRIVACY POLICY</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>CONTACT US</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>SITEMAP</a>
    </div>
    <div className='item-footer'>
    <a href="#" className='footer-link'>BLOG</a>
    </div>
      
     </div> 

     <div className='footer'>
      <div className='footer-heading'>
        <p>All All rights reserved. Rently 2024 | Car Rental Service - Powered by RIKSOF</p>
      </div>
       <div className='footer-links'>
      
       <a href='https://www.instagram.com/'><InstagramIcon />
       </a>
       <a href='https://www.facebook.com/'><FacebookIcon /></a>
       <a href='https://www.linkedin.com/'><LinkedInIcon /></a>
       
       
       
       </div>




     </div>
  </>
  );
}