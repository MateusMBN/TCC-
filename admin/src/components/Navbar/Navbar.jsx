import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets.js'

const Navbar = () => {
  return (
    <div className="navbar">
        <img className='admin' src={assets.admin2} alt="Admin" />
        <img className='profile' src={assets.profile} alt="Profile" />
        
      
    </div>
  )
}

export default Navbar
