import React from 'react';
import Nav from '../../Components/Navbar/Nav';
import { Link } from "react-router-dom";
import Contacts from '../../Components/contact/Contact';
import Testimonials from '../../Components//testimonials/Testimonials';
import serviceCSS from './../services/Services.module.css';
import serviceimg from './../../images/technical-support.png';

function Services() {
  return (
    <div>
      <Nav />
      <section>
        <div className={'section_header'}>
          <h2>About Section</h2>
          <ul>
            <li>
              <Link to="/#">Home</Link>
              <i className="ri-arrow-right-s-line"></i>
              <span>Services</span>
            </li>
          </ul>
        </div>
      </section>
      <section>
        <div className={serviceCSS.services_wrapper}>
          <h2>Our Awesome Services</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.</p>
          <div className={serviceCSS.services_cards}>

            <div className={serviceCSS.service_card}>
              <img src={serviceimg} alt="Projects-image" />
              <h3>UI/UX Designer</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.</p>
            </div>
            <div className={serviceCSS.service_card}>
              <img src={serviceimg} alt="Projects-image" />
              <h3>UI/UX Designer</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.</p>
            </div>
            <div className={serviceCSS.service_card}>
              <img src={serviceimg} alt="Projects-image" />
              <h3>UI/UX Designer</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.</p>
            </div>
            <div className={serviceCSS.service_card}>
              <img src={serviceimg} alt="Projects-image" />
              <h3>UI/UX Designer</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.</p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className={serviceCSS.pricing_cards}>
          <div className={serviceCSS.card}>
            <div className={serviceCSS.cardheader}>

              <small>Starter Plan</small>
              <h2>199.30 $</h2>
              <span>Per Month</span>
            </div>
            

            <div className={serviceCSS.cardBody}>
              <ul>
                <li> <p><strong>Brand</strong></p></li>
                <li> <p><strong>Corporate</strong></p></li>

                <li> <p><strong>Graphic</strong></p></li>
                <li> <p><strong>File</strong></p></li>
                <li> <p><strong>Bussiness</strong></p></li>
              </ul>
            </div>
            </div>
            
       
            </div>

            <div className={serviceCSS.pricing_cards}>
        <div className={serviceCSS.card}>
            <div className={serviceCSS.cardheader}>

              <small>Starter Plan</small>
              <h2>199.30 $</h2>
              <span>Per Month</span>
            </div>
            
            <div className={serviceCSS.cardBody}>
              <ul>
                <li> <p><strong>Brand</strong></p></li>
                <li> <p><strong>Corporate</strong></p></li>

                <li> <p><strong>Graphic</strong></p></li>
                <li> <p><strong>File</strong></p></li>
                <li> <p><strong>Bussiness</strong></p></li>
              </ul>
            </div>
            </div>
            </div>
          <div className={serviceCSS.pricing_details}>
          <h3>Pricing Plan</h3>
          <ul>
            <li><p></p></li>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit nobis doloribus.</p>
            <li><p><i className="ri-check-line">Project Include</i></p></li>
            <li><p><i className="ri-check-line">Customer Support</i></p></li>
            <li><p><i className="ri-check-line">Permotion Support</i></p></li>
            <li><p><i className="ri-check-line">Fast Storage</i></p></li>
          </ul>
        </div>
        
       

      </section >
      <section>
        <Testimonials />

      </section>
      <section>
      <Contacts />
      </section>
      



    </div >
  )
}

export default Services