const projectsData = [
  {
    title: 'HAV-TinyDNA-LM — Educational DNA Language Model',
    year: '2026',
    tag: 'Model Training & Inference (Learning)',
    visualType: 'tinydna',
    description: [
      'A small, CPU-trained character-level autoregressive DNA transformer built from scratch in PyTorch (ACGTN vocabulary, 2 layers, 4 attention heads, dim 32, context length 48) and published on Hugging Face.',
      'Built as a hands-on learning project to practice transformer architecture, training loops (train.py), checkpointing, and seed-based sequence continuation inference (predict.py). Educational experiment only — not validated for clinical or evolutionary inference.',
    ],
    links: [
      {
        text: 'Hugging Face Model',
        url: 'https://huggingface.co/nitinshukla1912/HAV-TinyDNA-LM',
      },
      {
        text: 'predict.py',
        url: 'https://huggingface.co/nitinshukla1912/HAV-TinyDNA-LM/blob/main/predict.py',
      },
    ],
  },
  {
    title: 'vcf-to-pgs — From NGS & VCF to GWAS and Polygenic Scores',
    year: '2026',
    tag: 'Statistical Genetics & Modeling (Learning)',
    visualType: 'pgs',
    description: [
      'An introductory Python and PLINK2 guide covering the end-to-end workflow from FASTQ, BAM/CRAM, and joint-called VCF files to covariate-adjusted GWAS effect-size estimation, linkage disequilibrium handling, and independent polygenic score validation.',
      'Includes a synthetic 80-participant, 12-SNP demonstration script illustrating regression coefficients, covariate adjustment, and out-of-sample evaluation.',
    ],
    links: [
      {
        text: 'GitHub Repository',
        url: 'https://github.com/nitinShukla1912/vcf-to-pgs',
      },
      {
        text: 'Step-by-Step Guide',
        url: 'https://github.com/nitinShukla1912/vcf-to-pgs/blob/main/docs/01-ngs-to-gwas-and-pgs.md',
      },
    ],
  },
  {
    title: 'Longitudinal & Aircraft Wastewater Virome Surveillance',
    year: '2023 – Present',
    tag: 'Wastewater Epidemiology',
    image: 'https://github.com/user-attachments/assets/b5558f55-eca2-40b1-8e27-eb1cd42ddb5c',
    imageAlt: 'Graphical abstract of longitudinal wastewater virome surveillance',
    description: [
      'Profiling viral diversity across four major cities of Gujarat and domestic/international aircraft wastewater using hybrid-capture NGS, reproducible R plotting scripts, and a Dockerized EsViritu v1.2.0 read-mapping container.',
      'Integrates spatio-temporal viral dynamics, subtype analysis (iav_serotype), and mutation tracking for community outbreak preparedness.',
    ],
    links: [
      {
        text: 'wastewater_virome',
        url: 'https://github.com/nitinShukla1912/wastewater_virome',
      },
      {
        text: 'Aircraft_Wastewater_Virome',
        url: 'https://github.com/nitinShukla1912/Aircraft_Wastewater_Virome',
      },
      {
        text: 'esviritu-docker',
        url: 'https://github.com/nitinShukla1912/esviritu-docker',
      },
    ],
  },
  {
    title: 'Chandipura Virus (CHPV) Outbreak Genomic Surveillance',
    year: '2024 – 2026',
    tag: 'Pathogen Phylodynamics',
    visualType: 'phylo',
    description: [
      'Interactive Nextstrain Community build tracking phylogenetic relationships, pairwise SNP divergence, and amino-acid substitutions across N, P, M, G, and L proteins from Gujarat acute encephalitis syndrome (AES) outbreaks.',
    ],
    links: [
      {
        text: 'Interactive Nextstrain Build',
        url: 'https://nextstrain.org/community/nitinShukla1912/CHPV',
      },
      {
        text: 'GitHub (CHPV)',
        url: 'https://github.com/nitinShukla1912/CHPV',
      },
      {
        text: 'Microbiology Spectrum (2026)',
        url: 'https://doi.org/10.1128/spectrum.01578-25',
      },
    ],
  },
  {
    title: 'AMR-AmpliSeq & Custom Ion AmpliSeq Panel Design',
    year: '2026',
    tag: 'Bioinformatics Workflows',
    description: [
      'Lightweight paired-end BWA-MEM + BBTools pileup workflow implemented in both Bash and Go (AMR-AmpliSeq) alongside a Python/CD-HIT pipeline for preparing multi-organism AMR gene collections for Ion AmpliSeq custom panel design.',
    ],
    links: [
      {
        text: 'AMR-AmpliSeq',
        url: 'https://github.com/nitinShukla1912/AMR-AmpliSeq',
      },
      {
        text: 'Custom-AmpliSeq-Panel-Design',
        url: 'https://github.com/nitinShukla1912/Custom-AmpliSeq-Panel-Design',
      },
    ],
  },
  {
    title: 'Chromosome-Level Castor Genome & Population Genomics (2kTGP)',
    year: '2025 – 2026',
    tag: 'Genome Assembly & Human Genomics',
    description: [
      'Assembly, repeat, and functional annotation scripts for the parental breeding lines of Gujarat Castor Hybrid-7 (SKI-215 & SKP-84), alongside population genomics work for the Gujarat Tribal Genome Project (2kTGP).',
    ],
    links: [
      {
        text: 'castor_genome',
        url: 'https://github.com/nitinShukla1912/castor_genome',
      },
      {
        text: 'Nature Genetics (2026)',
        url: 'https://doi.org/10.1038/s41588-026-02820-7',
      },
    ],
  },
];

export default projectsData;