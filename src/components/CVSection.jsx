import React from 'react';
import {
  experienceData,
  educationData,
  conferencesData,
  skillsData,
} from '../data/profileData.js';

const CVSection = () => {
  return (
    <section id="experience" className="journal">
      <div className="page">
        <div className="sec-head">
          <h2 className="sec-title">Experience &amp; Education</h2>
          <a href="mailto:nitinshukla1912@gmail.com" className="sec-more">
            Request Full CV &rarr;
          </a>
        </div>

        <div className="cv-block">
          <h3 className="cv-subhead">Experience</h3>
          <div className="timeline">
            {experienceData.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-period">{exp.period}</div>
                <div className="timeline-content">
                  <div className="timeline-role">{exp.role}</div>
                  <div className="timeline-org">
                    {exp.organization} · {exp.location}
                  </div>
                  <ul className="timeline-bullets">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-block">
          <h3 className="cv-subhead">Education</h3>
          <div className="timeline">
            {educationData.map((edu, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-period">{edu.period}</div>
                <div className="timeline-content">
                  <div className="timeline-role">{edu.degree}</div>
                  <div className="timeline-org">
                    {edu.institution} · {edu.location}
                  </div>
                  {edu.note && <p className="timeline-note">{edu.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-block">
          <h3 className="cv-subhead">Posters, Workshops &amp; Conferences</h3>
          <ul className="log">
            {conferencesData.map((conf, idx) => (
              <li key={idx}>
                <span className="date">{conf.year}</span>
                <span>
                  <span className="conf-type">{conf.type}</span>{' '}
                  {conf.url ? (
                    <a href={conf.url} target="_blank" rel="noopener noreferrer">
                      {conf.title}
                    </a>
                  ) : (
                    conf.title
                  )}{' '}
                  — <span className="conf-venue">{conf.venue}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cv-block">
          <h3 className="cv-subhead">Technical Proficiencies</h3>
          <div className="skills-grid">
            {skillsData.map((skill, idx) => (
              <div key={idx} className="skill-card">
                <div className="skill-cat">{skill.category}</div>
                <p className="skill-items">{skill.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CVSection;
