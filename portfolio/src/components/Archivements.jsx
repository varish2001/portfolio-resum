import React from 'react'

const Archivements = () => {
  return (
    <section className="achievements" id="achievements">

            <div className="achievements-heading">
                <p>Achievements</p>
                <h2>Things I'm proud of.</h2>
            </div>

            <div className="achievements-grid">

                <div className="achievement-card">
                    <span className="achievement-number">01</span>

                    <h3>Hackathon RunnerUP</h3>

                    <p>
                        Led a team to build Know Your Roots,
                        an AI-powered multilingual cultural
                        learning platform.
                    </p>
                </div>


                <div className="achievement-card">
                    <span className="achievement-number">02</span>

                    <h3>AI & Cloud Experience</h3>

                    <p>
                        Completed internships focused on AI,
                        machine learning, Azure AI and AWS
                        cloud technologies.
                    </p>
                </div>


                <div className="achievement-card">
                    <span className="achievement-number">03</span>

                    <h3>Full Stack Projects</h3>

                    <p>
                        Built multiple full-stack applications
                        using React, Node.js, Express.js and
                        MongoDB.
                    </p>
                </div>


                <div className="achievement-card">
                    <span className="achievement-number">04</span>

                    <h3>Continuous Learning</h3>

                    <p>
                        Continuously improving my development,
                        problem-solving and software engineering
                        skills through hands-on projects.
                    </p>
                </div>

            </div>

        </section>
  )
}

export default Archivements
