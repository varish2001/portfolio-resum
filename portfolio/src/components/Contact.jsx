import React from 'react'

const Contact = () => {
  return (
    <section className="contact" id="contact">

            <div className="contact-heading">
                <p>Get In Touch</p>
                <h2>Let's build something together.</h2>
            </div>

            <div className="contact-content">

                <div className="contact-text">

                    <p>
                        I'm currently open to opportunities in
                        software development and full-stack development.
                        If you have an interesting project or opportunity,
                        feel free to reach out.
                    </p>

                    <a
                        href="mailto:your-email@gmail.com"
                        className="contact-email"
                    >
                        varishwork20@gmail.com
                    </a>

                </div>


                <div className="contact-links">

                    <a
                        href="https://github.com/varish2001"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/mohd-varish-9190b2317/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="./src\assets\developerResume.pdf"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Resume
                    </a>

                </div>

            </div>

        </section>
  )
}

export default Contact
