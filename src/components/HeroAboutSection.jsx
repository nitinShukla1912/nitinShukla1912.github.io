import React from 'react';

const HeroAboutSection = () => {
  return (
    <section id="home" className="journal hero-section">
      <div className="page">
        <div className="hero-grid">
          <div className="hero-main">
            <h1 className="hero-name">Nitin B. Shukla</h1>
            <div className="hero-bio">
              <p>
                I am a final-year Ph.D. candidate in Biotechnology at{' '}
                <a href="https://www.gtu.ac.in/" target="_blank" rel="noopener noreferrer">
                  Gujarat Technological University (GTU)
                </a>{' '}
                and currently serve as a <strong>Project Research Scientist – II</strong> at the{' '}
                <a href="https://gbrc.gujarat.gov.in/" target="_blank" rel="noopener noreferrer">
                  Gujarat Biotechnology Research Centre (GBRC)
                </a>{' '}
                in Gandhinagar, India, with over five years of experience in genomics, metagenomics,
                and HPC-scale bioinformatics.
              </p>
              <p>
                My research spans <strong>wastewater-based epidemiology</strong>,{' '}
                <strong>pathogen genomic surveillance</strong>, and{' '}
                <strong>human population genomics</strong>. At GBRC, I lead longitudinal and
                aircraft wastewater virome surveillance across Gujarat to uncover circulating and
                cryptic viral lineages, contribute to the{' '}
                <a
                  href="https://doi.org/10.1038/s41588-026-02820-7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Gujarat Tribal Genome Project (2kTGP)
                </a>{' '}
                and Sports Genome Project, and build syndromic metagenomic NGS surveillance models
                for outbreak preparedness.
              </p>
              <p>
                Alongside my core genomics and bioinformatics work, I am building foundational
                skills in <strong>model training and inference</strong> through small, reproducible
                experiments—such as{' '}
                <a
                  href="https://huggingface.co/nitinshukla1912/HAV-TinyDNA-LM"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  HAV-TinyDNA-LM
                </a>
                , an educational CPU-trained character-level DNA transformer implemented in PyTorch
                on Hugging Face, and{' '}
                <a
                  href="https://github.com/nitinShukla1912/vcf-to-pgs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  vcf-to-pgs
                </a>
                , an introductory workflow covering variant quality control, GWAS effect-size
                estimation, and polygenic score evaluation. Feel free to reach out via{' '}
                <a href="mailto:nitinshukla1912@gmail.com">email</a> or explore my repositories on{' '}
                <a
                  href="https://github.com/nitinShukla1912"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                .
              </p>
            </div>
          </div>

          <aside className="aside">
            <div className="avatar-frame">
              <img
                src="https://avatars.githubusercontent.com/u/96987153?v=4"
                alt="Nitin B. Shukla"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                width="320"
                height="320"
              />
            </div>

            <div className="dock" aria-label="Social and academic profiles">
              <a
                href="mailto:nitinshukla1912@gmail.com"
                title="Email"
                aria-label="Email Nitin B. Shukla"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
              <a
                href="https://scholar.google.com/citations?user=5bz5rmAAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                title="Google Scholar"
                aria-label="Google Scholar"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
                </svg>
              </a>
              <a
                href="https://github.com/nitinShukla1912"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://huggingface.co/nitinshukla1912"
                target="_blank"
                rel="noopener noreferrer"
                title="Hugging Face"
                aria-label="Hugging Face"
              >
                <svg viewBox="0 0 95 88" fill="none" aria-hidden="true">
                  <path
                    d="M47.2 76.5c21.5 0 36.8-13.9 36.8-34.5S68.7 8 47.2 8 10.4 21.4 10.4 42s15.3 34.5 36.8 34.5Z"
                    fill="#FFD21E"
                  />
                  <path
                    d="M35.5 34.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm23.4 0a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                    fill="#202124"
                  />
                  <path
                    d="M34.2 46.5c2.2 6.8 7.4 10.8 13 10.8s10.8-4 13-10.8"
                    stroke="#202124"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17.5 52.5c-4.5-1.5-8.5 1.8-7 6.5 1.4 4.5 6.8 11.5 14.5 13 4.8.9 7.8-2.2 6.5-6.5-1.1-3.8-4.5-6.2-7.5-7.8 2.2-1.8 3-4.6 1.2-6.5-1.9-2-5.2-1.2-7.7 1.3Zm59.4 0c4.5-1.5 8.5 1.8 7 6.5-1.4 4.5-6.8 11.5-14.5 13-4.8.9-7.8-2.2-6.5-6.5 1.1-3.8 4.5-6.2 7.5-7.8-2.2-1.8-3-4.6-1.2-6.5 1.9-2 5.2-1.2 7.7 1.3Z"
                    fill="#FF9D0B"
                    stroke="#202124"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/nitin-shukla-53b218189"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 0H5C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5V5c0-2.761-2.238-5-5-5zM8 19H5V8h3v11zM6.5 6.732c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
                </svg>
              </a>
              <a
                href="#experience"
                className="dock-text"
                title="Experience & Education"
                aria-label="Jump to Experience and Education"
              >
                CV
              </a>
            </div>

            <ul className="hero-aff" aria-label="Current affiliations">
              <li>
                <span className="aff-badge" aria-hidden="true">GBRC</span>
                <span>
                  <b>Project Research Scientist – II</b>
                  Gujarat Biotechnology Research Centre
                </span>
              </li>
              <li>
                <span className="aff-badge" aria-hidden="true">GTU</span>
                <span>
                  <b>Ph.D. Candidate (Final Year)</b>
                  Gujarat Technological University
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default HeroAboutSection;
