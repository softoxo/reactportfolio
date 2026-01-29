import React from 'react';
import Nav from '../../Components/Navbar/Nav';
import { Link } from "react-router-dom";

function Blog() {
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
          <span>Blog</span>
            </li>
        </ul>
        </div>
        </section>
    </div>
  )
}

export default Blog