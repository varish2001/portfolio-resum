import React from 'react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {

   

     

  return (
    <section className="about" id="about">

            <div className="about-heading">
                <p>About Me</p>
                <h2>Building with purpose.</h2>
            </div>

            <div className="about-content">

                <div className="about-text">

                    <p>
                        I'm a Computer Science graduate and Full Stack
                        Developer passionate about building modern and
                        user-friendly web applications.
                    </p>

                    <p>
                        I work mainly with JavaScript, React, Node.js,
                        Express.js and MongoDB. I also have experience
                        working with Java and AI-based applications.
                    </p>

                    <p>
                        I enjoy learning new technologies, solving
                        problems and turning ideas into useful products.
                    </p>

                </div>

                <div className="about-info">

                    <div className="info-card">
                        <h3>2026</h3>
                        <p>Computer Science Graduate</p>
                    </div>

                    <div className="info-card">
                        <h3>MERN</h3>
                        <p>Full Stack Development</p>
                    </div>

                    <div className="info-card">
                        <h3>AI</h3>
                        <p>AI & Machine Learning</p>
                    </div>

                </div>

            </div>

        </section>
  )
}

export default About
