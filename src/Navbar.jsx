import React from 'react'
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="logo">Ravikumar</div>
        <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Skills</li>
            <li>Education</li>
            <li>Projects</li>
            <li>Contact</li>
        </ul>
      
    </div>
  )
}

export default Navbar
