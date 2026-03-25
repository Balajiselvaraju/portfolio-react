"use client";
import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./style.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar" data-aos="slide-down">
        <div className="logo">MyPortfolio</div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hi, I'm <span>Balaji</span></h1>
          <h2>Web Developer | Designer</h2>
          <p>
            I specialize in creating modern, responsive websites.
          </p>
          <a href="#" className="btn">Resume</a>
        </div>
        <img src="/pic.jpeg" alt="Profile" className="profile-pic" />
      </section>

      {/* About */}
      <section id="about" className="about" data-aos="zoom-in">
        <h2>About Me</h2>
        <p>Hello! I'm Balaji, a passionate Web Developer eager to build engaging and interactive web experiences. As a fresher, I am constantly learning and improving my skills to develop modern, responsive, and user-friendly websites. My journey into web development started with a deep curiosity about how websites function, and over time, I have developed a strong foundation in frontend technologies.</p>
      </section>

      {/* Skills */}
      <section id="skills" className="skills">
        <h2>Skills</h2>

        <div className="skill" >
            <p>HTML5 & CSS3 (Flexbox, Grid, Responsive Design)</p>
            <div className="progress-bar">
                <div className="progress" style={{ width: "90%" }}></div>
            </div>
        </div>
     
        <div className="skill">
            <p>JavaScript (ES6+) – Interactive Web Development</p>
            <div className="progress-bar">
                <div className="progress" style={{ width: "90%" }}></div>
            </div>
        </div>
    
        <div className="skill">
            <p>Frameworks: React.js</p>
            <div className="progress-bar">
                <div className="progress" style={{ width: "90%" }}></div>
            </div>
        </div>
    
        <div className="skill">
            <p>Version Control: Git & GitHub</p>
            <div className="progress-bar">
                <div className="progress" style={{ width: "90%" }}></div>
            </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">
        <h2>My Projects</h2>

        <div className="projects-container">
          <div className="project-card" data-aos="slide-left">
            <div className="project-info">
               <h3>01.Blood Bank Management</h3>
              <p>The Blood Bank Management System is a web-based application designed to efficiently manage blood donations, storage, and distribution. This system streamlines the process of blood donation, donor registration, and inventory tracking, ensuring that blood is available when and where it is needed.</p>
            </div>
          </div>
          <div className="project-card" data-aos="slide-right">
                  
                    <div className="project-info">
                        <h3>02.Online Voting System</h3>
                        <p>The Online Voting System is a secure and user-friendly web application designed to facilitate digital elections for colleges and institutions. It ensures a transparent, efficient, and tamper-proof voting process, allowing students to cast their votes remotely.</p>
                       
                    </div>
                </div>
                <div className="project-card" data-aos="slide-up">
                    <div className="project-info">
                        <h3>03.Book E-Commerce Website</h3>
                        <p>The Book E-Commerce Website is an online platform that allows users to browse, search, and purchase books effortlessly. This system provides a seamless shopping experience with features like book categorization, and user reviews, making it a one-stop solution for book lovers.</p>
                       
                    </div>
                </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
       <h2>Contact Me</h2>
        <p>Let's connect Feel free to reach out for collaborations or inquiries.</p>

        <form action="https://api.web3forms.com/submit" method="POST"className="contact-form">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button className="btn">Send</button>
        </form>
        <div className="social-links">
  <a 
    href="https://www.linkedin.com/in/s-balaji-a21342222/recent-activity/all/" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <img src="/linkedin.png" alt="LinkedIn" />
  </a>

  <a 
    href="https://github.com/Balajiselvaraju" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <img src="/github.png" alt="GitHub" />
  </a>

  <a 
    href="https://wa.me/qr/3BHLSRN4SUTDO1" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <img src="/whatsapp.png" alt="WhatsApp" />
  </a>

  <a href="mailto:balajiselvarajumail@gmail.com">
    <img src="/email.png" alt="Email" />
  </a>
</div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Balaji</p>
      </footer>
    </>
  );
}

export default App;