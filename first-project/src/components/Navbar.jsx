import React from 'react'
import logo from '../images/logo.webp'
const Navbar = () => {
  return (
    <div className='navbar'>
        <img src={logo} alt="" />
        <ul>
            <li>Menu</li>
            <li>Location</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
            <button className='btn1'>Login</button>
    </div>
  )
}

export default Navbar