
import React, { useRef } from "react";
import Navcss from './../Navbar/Nav.module.css'
import { Link } from "react-router-dom";



function Nav() {
    const menu = useRef(null);

  const menuHandler = () => { 
    menu.current.classList.toggle(Navcss.activeNav);  
  }
  return (
    
    <nav>
        
       <div className={Navcss.logo}>
       <a href="#">LOGO</a>
      </div>
      <ul ref={menu}>
        <li>
        <Link to="/Home">Home</Link>
            </li>
        
            <li>
                <Link to="/About">About</Link>
                </li>
        
            
        <li>
        <Link to="/Services">Services</Link>
          
          </li>
        <li>
        <Link to="/Portfolio">Portfolio</Link>
          
          </li>
          <li>
        <Link to="/Blog">Blog</Link>
          
          </li>
        <li>
        <Link to="/Contact">Contact</Link>
          
          </li>
      </ul>
      <div className={Navcss.nav_btns}>
      <div className={Navcss.social}>
      <i className="ri-facebook-line"></i>
      <i className="ri-twitter-line"></i>
      <i className="ri-youtube-line"></i>
      <i className="ri-instagram-line"></i>
      </div>
      <i className="ri-menu-line" id={Navcss.bars} onClick={menuHandler}></i>
      </div>
       </nav>
    
     )
}

export default Nav