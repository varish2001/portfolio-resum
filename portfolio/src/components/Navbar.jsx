import React from 'react'

const Navbar = () => {

    

  return (
    <nav className="navbar">

            <div className="navbar-logo">
                <a href="#hero">MV</a>
            </div>

            <div className="navbar-links">

                <a href="#about">About</a>

                <a href="#skills">Skills</a>

                <a href="#projects">Projects</a>

                <a href="#experience">Experience</a>

                <a href="#contact">Contact</a>

            </div>

            <div className="navbar-button">

                <a href="#contact">
                    Let's Talk
                </a>

            </div>

        </nav>
  )
}

export default Navbar
