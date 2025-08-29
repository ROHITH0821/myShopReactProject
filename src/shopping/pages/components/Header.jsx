import React from 'react'

const Header = () => {
  return (
    <div className="navBa">
         <nav className="navbar">
      {/* Logo */}
      <div className="logo">MyWebsite</div>

      {/* Links */}
      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      {/* Search input */}
      <div className="search-box">
        <input type="text" placeholder="Search..." />
      </div>
    </nav>
    </div>
  )
}

export default Header
