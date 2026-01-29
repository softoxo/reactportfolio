

import './App.css'
import Nav from './assets/Components/Navbar/Nav'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import About from './assets/Pases/about/About'
import Home from './assets/Pases/home/Home';
import Services from './assets/Pases/services/Services';
import Contact from './assets/Pases/contact/Contact';
import Portfolio from './assets/Pases/portfolio/Portfolio';
import Blog from './assets/Pases/blog/Blog';
import Testimonials from './assets/Components/testimonials/Testimonials';




function App() {
  
  return ( 
    <>  
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Nav/>}></Route>
    <Route path='About' element={<About/>}></Route>
    <Route path='Home' element={<Home/>}></Route>
    <Route path='Services' element={<Services/>}></Route>
    <Route path='Contact' element={<Contact/>}></Route>
    <Route path='Portfolio' element={<Portfolio/>}></Route>
    <Route path='Blog' element={<Blog/>}></Route>
    </Routes>
    </BrowserRouter>

  
  
    </>     
  )
}
export default App
