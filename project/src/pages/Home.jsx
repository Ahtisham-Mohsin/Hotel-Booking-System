import React from 'react'
import Nav from '../components/navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Feature from '../components/features'
import Facility from '../components/facilities'
import Testimonial from '../components/Testimonial'
import Contact from '../components/Contact'
import { NavLink, useNavigate } from "react-router-dom";
import "./home.css"

const Home = () => {
   const navigate = useNavigate();
  return (
    <div>
      <div className="navp">
            <div className="logo">
              <h2>RoyalStay Hotels</h2>
            </div>
            <div className="log">
               
                <NavLink to="/login" className="login-btn">Login</NavLink>
            </div>
          </div>
      <Hero/>
      <About/>
      <Feature/>
      <Facility/>
      <Testimonial/>
      <Contact/>
     
    </div>
  )
}
export default Home
