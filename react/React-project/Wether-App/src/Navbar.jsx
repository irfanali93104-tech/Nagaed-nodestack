import React from 'react'
import Contact from './Contact'
import { Link } from 'react-router-dom'


function Navbar() {
  return (
    <div>
      <header>
        <ul>
          <li>
            <Link to="/Contact">Contact</Link>
          </li>
          <li>
            <Link to='/About'>About</Link>
          </li>
          <li>
            <Link to='/Home'>Home</Link>
          </li>
        </ul>
      </header>


    </div>
  )
}

export default Navbar