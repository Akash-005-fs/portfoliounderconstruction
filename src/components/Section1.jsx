

import React from "react";
import { Link } from "react-router-dom";
import "../styles/section1.css";

import complexityImage from "../assets/Dendritic River Delta Tapestry.png";
import mathematicsImage from "../assets/Teal and Amber Spiral Staircase.png";
import networkImage from "../assets/ntscn-color.webp";
import aiImage from "../assets/Warm Neural Network in Ivory Tones.png";
import cognitionImage from "../assets/Silhouetted Reflection in an Antique Mirror.png";
import productImage from "../assets/Exploded View of a Mechanical Disk Device.png";

const interests = [
  {
    number: "01",
    category: "SYSTEMS",
    title: "Complexity Science",
    description:
      "Exploring complex adaptive systems, nonlinear interactions, self-organization and emergent behaviour.",
    image: complexityImage,
    link: "/research/complexity-science",
  },
  {
    number: "02",
    category: "MATHEMATICS",
    title: "Mathematical Modelling & Computational Thinking",
    description:
      "Exploring mathematical structures, abstraction, logical reasoning and computational models.",
    image: mathematicsImage,
    link: "/research/mathematical-modelling",
  },
  {
    number: "03",
    category: "CONNECTIVITY",
    title: "Network Science",
    description:
      "Connections, collective behaviour and distributed systems.",
    image: networkImage,
    link: "/research/network-science",
  },
  {
    number: "04",
    category: "INTELLIGENCE",
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning, intelligent systems, adaptive algorithms and computational intelligence.",
    image: aiImage,
    link: "/research/artificial-intelligence",
  },
  {
    number: "05",
    category: "PHILOSOPHY & COGNITION",
    title: "Philosophy of Science & Cognition",
    description:
      "Exploring consciousness, perception, cognition, subjective experience, scientific knowledge and the observer–observed relationship.",
    image: cognitionImage,
    link: "/research/philosophy-and-cognition",
  },
{
  number: "06",
  category: "DESIGN & ENGINEERING",
  title: "Software Engineering & Product Design",
  description:
    "Exploring the intersection of software architecture, interface design, interaction thinking and engineering to create meaningful digital products.",
  image: productImage,
  link: "/research/software-and-product-design",
},
];

function InterestCard({ interest, duplicate = false }) {
  return (
    <Link
      to={interest.link}
      className="interest-card"
      aria-label={
        duplicate ? undefined : `Explore ${interest.title}`
      }
      aria-hidden={duplicate ? "true" : undefined}
      tabIndex={duplicate ? -1 : 0}
    >
      {/* CARD IMAGE */}

      <img
        src={interest.image}
        alt=""
        className="interest-image"
        loading="lazy"
        draggable="false"
      />

      {/* DEFAULT IMAGE GRADIENT */}

      <div className="interest-card-gradient" />

      {/* HOVER / MOBILE OVERLAY */}

      <div className="interest-card-overlay">

        <span className="interest-overlay-number">
          {interest.number} / {interest.category}
        </span>

        <div className="interest-overlay-content">

          <h3 className="interest-overlay-title">
            {interest.title}
          </h3>

          <p className="interest-description">
            {interest.description}
          </p>

          <span className="interest-explore">
            EXPLORE AREA <span>↗</span>
          </span>

        </div>
      </div>

      {/* DEFAULT CARD TITLE */}

      <div className="interest-card-content">

        <span className="interest-card-category">
          {interest.number} / {interest.category}
        </span>

        <h3>{interest.title}</h3>

      </div>

      {/* CORNER ARROW */}

      <span
        className="interest-card-arrow"
        aria-hidden="true"
      >
        ↗
      </span>

    </Link>
  );
}

function Section1() {
  return (
    <section
      className="interests-section"
      id="interests"
    >
      <div className="interests-container">

        {/* SECTION TOPLINE */}

        <div className="interests-topline">

          <span>01 — AREAS OF INTEREST</span>

          <span>2026 / AKASH</span>

        </div>

        {/* SECTION HEADER */}

        <header className="interests-header">

          <h2>Driven by curiosity.</h2>

          <p>
            An ongoing exploration of ideas, systems and the
            principles that connect them.
          </p>

        </header>

        {/* INFINITE HORIZONTAL CAROUSEL */}

        <div
          className="interests-marquee"
          aria-label="Areas of interest"
        >

          <div className="interests-track">

            {/* ORIGINAL CARDS */}

            <div className="interests-group">

              {interests.map((interest) => (
                <InterestCard
                  key={interest.number}
                  interest={interest}
                />
              ))}

            </div>

            {/* DUPLICATED CARDS FOR SEAMLESS LOOP */}

            <div
              className="interests-group"
              aria-hidden="true"
            >

              {interests.map((interest) => (
                <InterestCard
                  key={`duplicate-${interest.number}`}
                  interest={interest}
                  duplicate={true}
                />
              ))}

            </div>

          </div>

        </div>

        {/* SECTION FOOTER */}

        <footer className="interests-footer">

          <span>AN OPEN-ENDED EXPLORATION</span>

          <span>CONTINUOUSLY EXPLORING →</span>

        </footer>

      </div>
    </section>
  );
}

export default Section1;
