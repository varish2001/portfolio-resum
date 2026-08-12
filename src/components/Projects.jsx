import React from 'react'
import projectRoots from '../assets/Know your roots.png'
import projectGym from '../assets/Ai-powered.png'
import projectWanderlust from '../assets/Wanderlust.png'
 

const Projects = () => {

    

  return (
    <section className="projects" id="projects">

            <div className="projects-heading section-heading">
                <p>My Work</p>
                <h2>Projects I've built.</h2>
            </div>

            <div className="projects-grid">

                <div className="project-card">

                    <div className="project-image">
                        <img
                            src={projectRoots}
                            alt="Know Your Roots project"
                        />
                    </div>

                    <div className="project-content">

                        <p className="project-tech">
                            Node.js · Express.js · MongoDB · AI
                        </p>

                        <h3>Know Your Roots</h3>

                        <p>
                            An AI-powered multilingual cultural learning
                            platform designed to help users explore
                            cultural heritage through interactive content.
                        </p>

                        <div className="project-links">
                            <a href="https://github.com/varish2001/Hackthon" target="_blank">
                                GitHub
                            </a>

                            {/* <a href="#" target="_blank">
                                Live Demo
                            </a> */}
                        </div>

                    </div>

                </div>


                <div className="project-card">

                    <div className="project-image">
                        <img
                            src={projectGym}
                            alt="AI Virtual Gym Trainer"
                        />
                    </div>

                    <div className="project-content">

                        <p className="project-tech">
                            React · Node.js · MongoDB · MediaPipe
                        </p>

                        <h3>AI Virtual Gym Trainer</h3>

                        <p>
                            A full-stack fitness application with
                            personalized workout and diet recommendations,
                            posture detection and an AI-based assistant.
                        </p>

                        <div className="project-links">
                            <a href="https://github.com/varish2001/Varish_fit" target="_blank">
                                GitHub
                            </a>

                            {/* <a href="#" target="_blank">
                                Live Demo
                            </a> */}
                        </div>

                    </div>

                </div>


                <div className="project-card">

                    <div className="project-image">
                        <img
                            src={projectWanderlust}
                            alt="WanderLust project"
                        />
                    </div>

                    <div className="project-content">

                        <p className="project-tech">
                            Node.js · Express.js · MongoDB · EJS
                        </p>

                        <h3>WanderLust</h3>

                        <p>
                            An Airbnb-inspired full-stack listing platform
                            featuring authentication, CRUD operations and
                            MongoDB-based data management.
                        </p>

                        <div className="project-links">
                            <a href="https://github.com/varish2001/Wanderlust-" target="_blank">
                                GitHub
                            </a>

                            {/* <a href="#" target="_blank">
                                Live Demo
                            </a> */}
                        </div>

                    </div>

                </div>

            </div>

        </section>
  )
}

export default Projects
