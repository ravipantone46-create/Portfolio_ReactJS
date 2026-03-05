import React from 'react'
import myImage from "./assets/myImage.jpeg"
import "./Card.css"



const Card = () => {
  return (
    <>
    <div className="card-container">

    <div className="card">
         <img src={myImage} alt="example" />
               <h1>Ravikumar Pantone</h1>
               <h3>Full Stack Developer</h3>
      
    </div>
    <div className="card1">
        <h1>About Me</h1>
        <p className ="aboutme">Experienced Full Stack Developer skilled in building responsive and scalable web applications
             using HTML, CSS, JavaScript, React, and Java. Proficient in backend development and database management,
              with hands-on experience in projects like digital procurement platforms and online ordering systems.
             Committed to delivering efficient, maintainable code and creating intuitive user experiences.</p>
             <h3>Interests & Passions</h3>
             <ul className ="interest">
                <li>Building scalable and responsive web applications</li>
                <li>Exploring modern frontend frameworks</li>
                <li>Backend systems and database optimization</li>
                <li>Contributing to open-source projects</li>
             </ul>
    </div>
    </div>
    </>

  )
}

export default Card
