import React from 'react';

const PatentsSection = () => {
  const patents = [
    {
      title:
        'A cost-effective targeted Next-Generation Sequencing method and kit for High-Resolution HLA Typing using Adapter-Tagged amplicons',
      status: 'Submitted',
      year: '2025',
      description:
        'Targeted exon-sequencing NGS assay and kit covering 11 Class I & II HLA loci at 8-digit allele resolution with automated SpecHLA reporting.',
    },
  ];

  return (
    <section id="patents" className="journal">
      <div className="page">
        <div className="sec-head">
          <h2 className="sec-title">Patents</h2>
        </div>

        <div className="pub-list">
          {patents.map((patent, index) => (
            <article key={index} className="pub-row">
              <div className="pub-year">{patent.year}</div>
              <div className="pub-body">
                <h3 className="pub-title">{patent.title}</h3>
                <p className="pub-authors">{patent.description}</p>
                <div className="pub-meta">
                  <span className="pub-pill pub-pill-accent">{patent.status}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatentsSection;
