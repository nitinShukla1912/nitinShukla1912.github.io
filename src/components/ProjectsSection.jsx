import React, { memo, useMemo } from 'react';
import projectsData from '../data/projects-updated.js';

const TinyDNAVisual = () => (
  <div className="tile-visual demo-tinydna" aria-label="Animated preview of HAV-TinyDNA-LM autoregressive DNA inference">
    <div className="demo-header">
      <span className="demo-pill">PyTorch · CPU</span>
      <span className="demo-spec">2L · 4H · d=32 · ctx=48</span>
    </div>
    <div className="demo-stream">
      <span className="dna-seed">ATG</span>
      <span className="dna-gen" aria-hidden="true">
        <span className="tok t-a">A</span>
        <span className="tok t-c">C</span>
        <span className="tok t-g">G</span>
        <span className="tok t-t">T</span>
        <span className="tok t-g">G</span>
        <span className="tok t-a">A</span>
        <span className="tok t-t">T</span>
        <span className="tok t-c">C</span>
        <span className="tok t-a">A</span>
        <span className="tok t-g">G</span>
        <span className="tok t-t">T</span>
        <span className="tok t-c">C</span>
      </span>
      <span className="dna-cursor" aria-hidden="true" />
    </div>
    <div className="demo-caption">predict.py --seed ATG --length 80 (educational toy continuation)</div>
  </div>
);

const PGSVisual = () => (
  <div className="tile-visual demo-pgs" aria-label="Animated workflow from VCF to GWAS and Polygenic Score evaluation">
    <div className="demo-header">
      <span className="demo-pill">Python · PLINK2</span>
      <span className="demo-spec">GWAS &amp; PGS Workflow</span>
    </div>
    <div className="pgs-flow">
      <span className="pgs-node n1">VCF</span>
      <span className="pgs-arrow">&rarr;</span>
      <span className="pgs-node n2">QC &amp; LD</span>
      <span className="pgs-arrow">&rarr;</span>
      <span className="pgs-node n3">GWAS &beta;</span>
      <span className="pgs-arrow">&rarr;</span>
      <span className="pgs-node n4">PGS Eval</span>
    </div>
    <div className="demo-caption">Covariate-adjusted GWAS betas &amp; independent validation on synthetic cohort</div>
  </div>
);

const PhyloVisual = () => (
  <div className="tile-visual demo-phylo" aria-label="Chandipura virus Nextstrain phylodynamic preview">
    <div className="demo-header">
      <span className="demo-pill">Nextstrain · Auspice</span>
      <span className="demo-spec">N · P · M · G · L genes</span>
    </div>
    <svg viewBox="0 0 320 64" className="phylo-svg" aria-hidden="true">
      <path d="M16 32 H70 V16 H150 V10 H240 M150 16 V24 H260 M70 32 V48 H135 V40 H250 M135 48 V56 H285" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="240" cy="10" r="4" className="phylo-dot d1" />
      <circle cx="260" cy="24" r="4" className="phylo-dot d2" />
      <circle cx="250" cy="40" r="4" className="phylo-dot d3" />
      <circle cx="285" cy="56" r="4.5" className="phylo-dot d4" />
    </svg>
    <div className="demo-caption">Gujarat 2024–2026 CHPV outbreak genomes vs. NC_020805.1</div>
  </div>
);

const ProjectCard = memo(({ project }) => (
  <article className="tile">
    <div className="tile-top">
      <span className="tile-tag">{project.tag}</span>
      <span className="tile-year">{project.year}</span>
    </div>
    <h3 className="tile-title">{project.title}</h3>

    {project.visualType === 'tinydna' && <TinyDNAVisual />}
    {project.visualType === 'pgs' && <PGSVisual />}
    {project.visualType === 'phylo' && <PhyloVisual />}
    {project.image && (
      <div className="tile-media">
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          decoding="async"
        />
      </div>
    )}

    <div className="tile-desc">
      {project.description.map((paragraph, pIndex) => (
        <p key={pIndex}>{paragraph}</p>
      ))}
    </div>
    {project.links && project.links.length > 0 && (
      <div className="tile-links">
        {project.links.map((link, lIndex) => (
          <a
            key={lIndex}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.text} &rarr;
          </a>
        ))}
      </div>
    )}
  </article>
));

ProjectCard.displayName = 'ProjectCard';

const ProjectsSection = () => {
  const projects = useMemo(() => projectsData, []);

  return (
    <section id="projects" className="journal">
      <div className="page">
        <div className="sec-head">
          <h2 className="sec-title">Projects &amp; Model Experiments</h2>
          <a
            href="https://github.com/nitinShukla1912"
            target="_blank"
            rel="noopener noreferrer"
            className="sec-more"
          >
            GitHub &rarr;
          </a>
        </div>

        <div className="tiles-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(ProjectsSection);