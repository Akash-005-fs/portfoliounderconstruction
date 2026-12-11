
import React, { useEffect, useState } from "react";
import "../styles/lander.css";

// INTRODUCTION IMAGES
import helicopters from "../assets/helicopter.jpg";
import mountains from "../assets/complexpatterns.jpg";
import spiral from "../assets/spiral.jpg";
import flamingos from "../assets/flamingoblue.jpg";
import paraglider from "../assets/parachute.jpg";
import birds from "../assets/flamingobrown.jpg";
import river from "../assets/dune.jpg";

// GALAXY BACKGROUND
import galaxy from "../assets/galaxy.jpg";

const images = [
  helicopters,
  mountains,
  spiral,
  flamingos,
  paraglider,
  birds,
  river,
];

function Lander() {
  const [activeImage, setActiveImage] = useState(0);
  const [phase, setPhase] = useState("intro");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timers = [];

    // Respect reduced-motion preferences
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setFinished(true);
      return;
    }

    // PHASE 1: SLOW IMAGE SEQUENCE
    images.forEach((_, index) => {
      if (index === 0) return;

      timers.push(
        setTimeout(() => {
          setActiveImage(index);
        }, index * 1400)
      );
    });

    // PHASE 2: NAME REVEAL
    timers.push(
      setTimeout(() => {
        setPhase("reveal");
      }, images.length * 1400)
    );

    // PHASE 3: RAPID IMAGE ACCELERATION
    timers.push(
      setTimeout(() => {
        setPhase("burst");

        images.forEach((_, index) => {
          timers.push(
            setTimeout(() => {
              setActiveImage(index);
            }, index * 120)
          );
        });
      }, images.length * 1400 + 1900)
    );

    // PHASE 4: INTRO EXIT
    timers.push(
      setTimeout(() => {
        setPhase("exit");
      }, images.length * 1400 + 3200)
    );

    timers.push(
      setTimeout(() => {
        setFinished(true);
      }, images.length * 1400 + 4100)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="lander">

      {/* =================================
          CINEMATIC INTRODUCTION
      ================================= */}

      {!finished && (
        <section className={`intro-screen ${phase}`}>

          {/* BACKGROUND IMAGE SEQUENCE */}

          <div className="intro-images">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                className={`intro-image ${
                  activeImage === index ? "active" : ""
                }`}
              />
            ))}
          </div>

          {/* DARK OVERLAY */}

          <div className="intro-overlay"></div>

          {/* INTRODUCTION TEXT */}

          <div className="intro-content">

            <p className="intro-eyebrow">
              AN INDEPENDENT EXPLORATION
            </p>

            <h1>
              <span>Hi there,</span>
              <span>I'm Akash Pradeep.</span>
            </h1>

            <p className="intro-description">
              Developer · Independent Researcher · Curious Mind
            </p>

          </div>

          {/* BOTTOM METADATA */}

          <div className="intro-counter">

            {/* ROTATING SPIRAL */}

            <div className="intro-spinner">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="
                    M20 4
                    C29 4 36 11 36 20
                    C36 29 29 36 20 36
                    C11 36 4 29 4 20
                    C4 11 11 4 20 4
                    C27 4 32 9 32 16
                    C32 23 27 29 20 29
                    C14 29 10 25 10 20
                    C10 15 14 11 19 11
                    C23 11 26 14 26 18
                    C26 21 24 23 21 23
                  "
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* PHOTOGRAPHER CREDIT */}

            <div className="photographer-credit">
              <span className="camera-icon">📷</span>
              <span>Amin Malekzadeh</span>
            </div>

          </div>

          {/* SKIP INTRO */}

          <button
            className="skip-intro"
            onClick={() => setFinished(true)}
          >
            SKIP INTRO ↗
          </button>

        </section>
      )}

      {/* =================================
          MAIN PORTFOLIO LANDING PAGE
      ================================= */}

      {finished && (
        <main className="main-lander">

          {/* NAVIGATION */}

          <nav className="lander-nav">

            <a href="/" className="lander-logo">
              akashpradeep
            </a>

            <div className="lander-links">
              <a href="#work">WORK</a>
              <a href="#research">RESEARCH</a>
              <a href="#about">ABOUT</a>
            </div>

            <a
              href="mailto:your-email@example.com"
              className="contact-link"
            >
              CONTACT ↗
            </a>

          </nav>

          {/* HERO SECTION */}

          <section className="lander-hero">

            {/* GALAXY BACKGROUND */}

            <div className="hero-galaxy" aria-hidden="true">

              <img src={galaxy} alt="" />

              <div className="galaxy-overlay"></div>

              {/* BLINKING STARS */}

              <div className="hero-stars">
                {Array.from({ length: 18 }, (_, index) => (
                  <span
                    key={index}
                    className="hero-star"
                  ></span>
                ))}
              </div>

            </div>

            {/* HERO CONTENT */}

            <div className="hero-copy">

              <p className="hero-label">
                INDEPENDENT DEVELOPER & RESEARCHER
              </p>

              <h1>
                Exploring the systems
                <br />
                behind everything.
              </h1>

              <p className="hero-description">
                I build software, investigate complex systems,
                and explore the interactions that shape emerging behaviour.
              </p>

              <a href="#work" className="explore-link">
                EXPLORE MY WORK <span>↗</span>
              </a>

            </div>

          </section>

          {/* FOOTER */}

          <footer className="lander-footer">

            <span>KERALA, INDIA</span>

            <span>© 2026 AKASH PRADEEP</span>

            <span>DESIGNED WITH CURIOSITY.</span>

          </footer>

        </main>
      )}

    </div>
  );
}

export default Lander;
