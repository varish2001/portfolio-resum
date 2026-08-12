import React from 'react'
import profilePhoto from '../assets/Pasport Size photo.png'

const Hero = () => {
  return (
    <section className="hero" id="hero">
            <div className="hero-content">
                <p className="hero-intro">
                    Hello, I'm
                </p>
                <h1 className="hero-title">
                    Mohd Varish
                </h1>

                <h2 className="hero-role">
                    Full Stack Developer
                </h2>

                <p className="hero-description">
                    I build modern, responsive and user-focused
                    web applications using JavaScript, React,
                    Node.js and MongoDB.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="primary-btn">
                        View My Work
                    </a>
                    <a href="#contact" className="secondary-btn">
                        Contact Me
                    </a>
                </div>

            </div>

            <div className="hero-image">
                <div className="hero-circle">
                    <img src={profilePhoto} alt="Mohd Varish" />
                </div>

            </div>

        </section>
  )
}

export default Hero
