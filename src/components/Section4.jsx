
import React from "react";
import "../styles/section4.css";

const education = [
  {
    period: "2019 — 2024",
    qualification: "Master of Computer Applications",
    field: "Computer Science",
    institution: "Saintgits College of Engineering (Autonomous)",
    type: "Postgraduate",
  },
  {
    period: "2016 — 2018",
    qualification: "Higher Secondary Education",
    field: "Computer Science",
    institution: "Kristu Jyoti Higher Secondary School",
    type: "Higher Secondary",
  },
  {
    period: "2006 — 2013",
    qualification: "Primary & Upper Primary Education",
    field: "",
    institution: "Placid Vidya Vihar Senior Secondary School",
    type: "School Education",
  },
];

const awards = [
  {
    year: "2024",
    recognition: "1st Place",
    title: "Web Designing Competition",
    event: "National Techno-Cultural Fest",
    institution: "MES College, Marampally",
    date: "February 2024",
  },
  {
    year: "2023",
    recognition: "1st Place",
    title: "Web Designing Competition",
    event: "National Techno-Cultural Fest",
    institution: "College of Engineering Kidangoor",
    date: "April 2023",
  },
  {
    year: "2023",
    recognition: "Runner-up",
    title: "Web Designing Competition",
    event: "National Techno-Cultural Fest",
    institution: "Lourdes Matha College of Science and Technology",
    date: "January 2023",
  },
];

function Section4() {
  return (
    <section className="section4" id="education">

      <div className="section4-topline">
        <span>04 — BACKGROUND</span>
        <span>EDUCATION & RECOGNITION</span>
      </div>

      <div className="section4-intro">
        <span className="section4-eyebrow">
          THE FOUNDATION
        </span>

        <h2>
          Learning.
          <br />
          Creating.
          <br />
          Growing.
        </h2>

        <p>
          An ongoing journey shaped by academic learning,
          creative exploration and the pursuit of new ideas.
        </p>
      </div>

      <div className="section4-content">

        {/* EDUCATION */}

        <div className="section4-column">
          <div className="section4-column-heading">
            <span>01 / ACADEMIC JOURNEY</span>
            <h3>Education</h3>
          </div>

          <div className="section4-education-list">
            {education.map((item, index) => (
              <article className="section4-education-item" key={index}>
                <div className="section4-item-meta">
                  <span>{item.period}</span>
                  <span>{item.type}</span>
                </div>

                <h4>{item.qualification}</h4>

                {item.field && (
                  <p className="section4-field">
                    {item.field}
                  </p>
                )}

                <p className="section4-institution">
                  {item.institution}
                </p>

                <span className="section4-index">
                  0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </div>

        {/* AWARDS */}

        <div className="section4-column section4-awards-column">
          <div className="section4-column-heading">
            <span>02 / MILESTONES</span>
            <h3>Honors & Awards</h3>
          </div>

          <div className="section4-awards-list">
            {awards.map((award, index) => (
              <article className="section4-award-item" key={index}>
                <div className="section4-award-year">
                  {award.year}
                </div>

                <div className="section4-award-details">
                  <span className="section4-recognition">
                    {award.recognition}
                  </span>

                  <h4>{award.title}</h4>

                  <p>{award.event}</p>

                  <span className="section4-institution">
                    {award.institution}
                  </span>

                  <span className="section4-award-date">
                    {award.date}
                  </span>
                </div>

                <span className="section4-award-index">
                  0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </div>

      </div>

      <div className="section4-bottom">
        <span>A CONTINUOUS PROCESS OF LEARNING</span>
        <span>AKASH PRADEEP — 2026</span>
      </div>

    </section>
  );
}

export default Section4;
