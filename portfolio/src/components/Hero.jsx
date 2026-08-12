import React from 'react'
// import { useEffect } from "react";
import gsap from "gsap";

const Hero = () => {

    const tl = gsap.timeline({
    defaults: {
        ease: "power4.out",
        duration: 1
    }
});

tl.to(".hero-intro", {
    y: 0,
    opacity: 1,
    delay: 0.2
})

.to(".hero-title", {
    y: 0,
    opacity: 1,
    startAt: {
        y: 60
    }
}, "-=0.7")

.to(".hero-role", {
    y: 0,
    opacity: 1,
    startAt: {
        y: 30
    }
}, "-=0.7")

.to(".hero-description", {
    y: 0,
    opacity: 1,
    startAt: {
        y: 30
    }
}, "-=0.7")

.to(".hero-buttons", {
    y: 0,
    opacity: 1,
    startAt: {
        y: 20
    }
}, "-=0.7")

.to(".hero-circle", {
    scale: 1,
    opacity: 1,
    startAt: {
        scale: 0.7
    }
}, "-=0.7");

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
                    <img src="./src\assets\Pasport Size photo.png" alt="Mohd Varish" />
                </div>

            </div>

        </section>
  )
}

export default Hero
