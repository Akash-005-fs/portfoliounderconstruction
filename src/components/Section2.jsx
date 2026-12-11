
import React from "react";
import "../styles/section2.css";

// Replace this with your own portrait when ready.
import portrait from "../assets/portriat.png";

function Section2() {
  return (
    <section className="section2" id="about">

      <div className="section2-topline">
        <span>02 — A LITTLE ABOUT ME</span>
        <span>THE PERSON BEHIND THE WORK</span>
      </div>

      <div className="section2-main">

        <div className="section2-visual">
          <div className="section2-image-wrap">
            <img
              src={portrait}
              alt="Portrait of Akash Pradeep"
              className="section2-portrait"
            />
          </div>

          <span className="section2-image-caption">
            AKASH PRADEEP — DEVELOPER & INDEPENDENT RESEARCHER
          </span>
        </div>

        <div className="section2-intro">

          <span className="section2-eyebrow">
            A CURIOUS MIND, ALWAYS EXPLORING
          </span>

          <h2>
            Hello,
            <br />
            I'm Akash.
          </h2>

          <p className="section2-lead">
            I'm someone driven by curiosity — about technology,
            ideas, and the systems that shape the world around us.
          </p>

          <p className="section2-description">
            My journey sits at the intersection of software
            engineering, design, mathematics and independent
            exploration. I enjoy understanding how things work,
            breaking complex problems into smaller pieces, and
            turning ideas into meaningful digital experiences.
          </p>

          <p className="section2-description">
            Beyond building software, I'm interested in complexity
            science, emergence, adaptive systems and the relationships
            between individual components and the larger systems
            they create.
          </p>

        </div>
      </div>

      <div className="section2-details">

        <article className="section2-detail">
          <span className="section2-detail-number">01</span>
          <h3>What I do</h3>
          <p>
            I explore software engineering, build digital products,
            experiment with interfaces and develop my understanding
            of technology.
          </p>
        </article>

        <article className="section2-detail">
          <span className="section2-detail-number">02</span>
          <h3>What drives me</h3>
          <p>
            Curiosity about how things connect, how systems behave,
            and how simple interactions can lead to unexpected
            complexity.
          </p>
        </article>

        <article className="section2-detail">
          <span className="section2-detail-number">03</span>
          <h3>What's next</h3>
          <p>
            To grow as a software engineer, contribute to meaningful
            technology, collaborate with ambitious people, and turn
            independent research ideas into practical experiments.
          </p>
        </article>

      </div>

      <div className="section2-outro">
        <h3>
          Always learning.
          <br />
          Always exploring.
        </h3>
        <span>MORE TO DISCOVER →</span>
      </div>

      <div className="section2-footer">
        <span>A WORK IN PROGRESS — JUST LIKE ME</span>
        <span>AKASH PRADEEP © 2026</span>
      </div>

    </section>
  );
}

export default Section2;
