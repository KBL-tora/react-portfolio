import { useState } from "react";



export default function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about">
      <h2>About Me</h2>

      <img src="/Facepic-2023.png" alt="Headshot of Krishana" />

      <p>
        I’m a web development student building a strong foundation in HTML, CSS,
        JavaScript, and React. I enjoy creating clean, intentional designs and
        learning how to turn ideas into functional, responsive web applications.
        My current focus is strengthening my React skills, improving my
        understanding of component architecture, and building projects that help
        me grow toward full‑stack development.
      </p>

      {showMore && (
        <p>
          I’m expanding my React skills and exploring full‑stack development
          through hands‑on projects that blend logic and creativity with Node.js
          and MongoDB. Beyond coding, I’m passionate about designing experiences
          that feel intuitive and visually engaging — transforming ideas into
          interactive stories on the web. Each project I build teaches me
          something new about problem‑solving, collaboration, and the art of
          balancing structure with imagination. I’m learning to connect
          front‑end design with back‑end functionality, creating applications
          that are not only efficient but also expressive. My goal is to
          continue growing as a developer who brings both technical precision
          and creative vision to every project I touch. 
          Thank you for visiting my profile and I hope we cross paths in the future. 
        </p>
      )}

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Close Bio" : "Discover My Journey"}
      </button>
    </section>
  );
}
