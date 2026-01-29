import React from 'react';
import Nav from '../../Components/Navbar/Nav';
import Testimonials from '../../Components/testimonials/Testimonials';
import Contacts from '../../Components/contact/Contact';
import aboutCSS from './../about/About.module.css';
import { Link } from "react-router-dom";
import aboutImg from './../../images/client-logo-4.png';
function About() {
  return (
    <div>
        <Nav/>
        <section>
        <div className={'section_header'}>
        <h2>About Section</h2>
        <ul>
        <li>
        <Link to="/">Home</Link>
          <i className="ri-arrow-right-s-line"></i>
          <span>About Us</span>
            </li>
        </ul>
        </div>
        </section>
        <section>
        <div className={aboutCSS.about_wrapper}>
        <h1>I can complete<br /><span>Every Step</span></h1>
           <p>I am freelancer Ux designer basedin new York USA.
             I have worked with startup and stablish companies 
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>

          <div className={aboutCSS.about_cards}>
          
          <div className={aboutCSS.about_card}>
          <h3>01</h3>
          <h1>Collect Idea</h1>
          <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>
          <i className="ri-arrow-right-s-line"></i>
          </div>
          <div className={aboutCSS.about_card}>
          <h3>02</h3>
          <h1>Create Prototype</h1>
          <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>
          <i className="ri-arrow-right-s-line"></i>
          </div>
          <div className={aboutCSS.about_card}>
          <h3>03</h3>
          <h1>Create Prototype</h1>
          <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>
          <i className="ri-arrow-right-s-line"></i>
          </div>
          </div>
          </div>
        </section>
        <section>
        <div className={aboutCSS.about_container}>
        <div className={aboutCSS.about_info}>
        <h2>Digital web <b/> for amazing client</h2>
          <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. nobis doloribus.
                </p>
                <div className={aboutCSS.about_achivements}>
                  <small className="title">About Me</small>
                <p>
                  123+ <span>Happy Clients</span>
                </p>
                <p>
                  130+ <span>Incrediable Projects</span>
                </p>
                <p>
                  123+ <span>awarded  Projects</span>
                </p>
                </div>
          </div>
          <div className={aboutCSS.about_image}>
          <img src={aboutImg} alt="Hero-image" />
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

export default About