import React from 'react';
import Nav from '../../Components/Navbar/Nav';
import { Link } from "react-router-dom";
import Contacts from '../../Components/contact/Contact';
import Testimonials from '../../Components//testimonials/Testimonials';
import portfolioCSS from './../portfolio/Portfolio.module.css';
import portfolio1 from './../../images/woman99.jpg';
import portfolio2 from './../../images/client-logo-2.png';
import portfolio3 from './../../images/client-logo-4.png';
import portfolio4 from './../../images/client-logo-4.png';
import portfolio5 from './../../images/client-logo-4.png';
import portfolio6 from './../../images/woman99.jpg';

function Portfolio() {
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
        <div className={portfolioCSS.PortfolioCards}>
        <div className={portfolioCSS.PortfolioCard}>
        <img src={portfolio1} alt="Hero-image" />

        </div>
        <div className={portfolioCSS.PortfolioCard}>
        <img src={portfolio2} alt="Hero-image" />

        </div>
        <div className={portfolioCSS.PortfolioCard}>
        <img src={portfolio3} alt="Hero-image" />

        </div>
        <div className={portfolioCSS.PortfolioCard}>
        <img src={portfolio4} alt="Hero-image" />

        </div>
        <div className={portfolioCSS.PortfolioCard}>
        <img src={portfolio5} alt="Hero-image" />

        </div>
        <div className={portfolioCSS.PortfolioCard}>
        <img src={portfolio6} alt="Hero-image" />

        </div>
        </div> 
        </section>
        <section>
        <Testimonials />

      </section>
        <section>
      <Contacts />
      </section>
    </div>
  )
}

export default Portfolio