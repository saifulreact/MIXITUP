import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
     <div className="main_div bg-red-200">
      <div className="container">
        <div className="nav_bar_row flex justify-between items-center">
          <div className="logo_col">
            <Link className='font-bold text-4xl text-blue-700' to="#">Saiful Islam</Link>
          </div>
          <div className="menu_part">
            <ul className='flex gap-3'>
              <li><a href="#">Home</a></li>
              <li><a href="#">Home</a></li>
              <li><a href="#">Home</a></li>
              <li><a href="#">Home</a></li>
              <li><a href="#">Home</a></li>
            </ul>
          </div>
          <div className="menu_btn flex gap-2.5">
            <a href="#">Sign In</a>
            <a href="#">Sign Up</a>
          </div>
        </div>
      </div>
     </div>
    </nav>
  )
}

export default Navbar
