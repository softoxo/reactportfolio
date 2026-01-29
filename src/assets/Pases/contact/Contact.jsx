import React from 'react';
import Nav from '../../Components/Navbar/Nav';
import { Link } from "react-router-dom";
import Contacts from '../../Components/contact/Contact';
import Testimonials from '../../Components//testimonials/Testimonials';
import contactCSS from './../contact/Contact.module.css';

function Contact() {
  return (
    <div>
        <Nav/>
        <section>
        <div className={'section_header'}>
        <h2>Contact Section</h2>
        <ul>
        <li>
        <Link to="/">Home</Link>
          <i className="ri-arrow-right-s-line"></i>
          <span>Contact</span>
            </li>
        </ul>
        </div>
        </section>
        <section>
        <div className={contactCSS.contacts_wrapper}>
         
          <div className={contactCSS.contacts_details}>
          <h2>Get In Touch</h2>
          <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>
                <div className={contactCSS.details_box}>
               
                <i className="ri-phone-line"></i>
  
    
    <p>Phone: <span>123-456-7899</span></p>
                </div>
                <div className={contactCSS.details_box}>
               
                <i className="ri-mail-line"></i>
  
    
    <p>Email: <span>Johan@gmail.com</span></p>
                </div>
                <div className={contactCSS.details_box}>
               
                <i className="ri-map-pin-line"></i>
  
    
    <p>Office: <span>Delhi, India</span></p>
                </div>
          </div>

            <div className={contactCSS.contacts_form}>
            <h3>Send Us a Message</h3>
            <form>
            <div className={contactCSS.form_group}>
            <label for="name">Enter your name:
            <input type="text" id="name" placeholder="Enter your name" />
      </label>
             
             </div>
             <div className={contactCSS.form_group}>
            <label for="email">email:
        <input type="email" id="email" placeholder="Enter your email" />
      </label>
      
             
             </div>
             <label for="textextra">Message:</label>
             <textarea type="Message" id="textarea" placeholder="Enter Message" />
             </form>
            </div>
            



        </div>


      </section>
      <section>
        <Testimonials/>
        </section>
        <section>
        <Contacts/>
        </section>
        
    </div>
  )
}

export default Contact