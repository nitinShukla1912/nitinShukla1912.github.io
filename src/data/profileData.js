// Experience, Education, Skills, and Posters/Conferences curated from latest CV (no private contact details)

export const experienceData = [
  {
    role: 'Project Research Scientist – II',
    organization: 'Gujarat Biotechnology Research Centre (GBRC)',
    location: 'Gandhinagar, India',
    period: 'Aug 2026 – Present',
    highlights: [
      'Leading wastewater virome surveillance across four major cities of Gujarat.',
      'Population genomics analysis for the Gujarat Tribal Genome Project (2kTGP) and Sports Genome Project.',
      'Building a metagenomics NGS surveillance model utilizing a syndromic approach in India.',
    ],
  },
  {
    role: 'Senior Research Fellow',
    organization: 'Gujarat Biotechnology Research Centre (GBRC)',
    location: 'Gandhinagar, India',
    period: 'Jun 2023 – Aug 2026',
    highlights: [
      'Large-scale multi-omics (WGS, WES, RNA-Seq, metagenomics, microarray) pipelines and HPC job parallelization.',
      'Clinical metadata integration for coronary artery disease (CAD) ncRNA biomarker discovery, AMR genotype–phenotype concordance, and phylodynamics.',
      'Designed an Affymetrix SNP chip for Asiatic Lion (Panthera leo leo) from 23 WGS datasets including trio analysis; characterized LSDV transcriptomes in Bos indicus.',
    ],
  },
  {
    role: 'Junior Research Fellow',
    organization: 'Gujarat Biotechnology Research Centre (GBRC)',
    location: 'Gandhinagar, India',
    period: 'Mar 2021 – Jun 2023',
    highlights: [
      'Genomic selection and multi-tissue (kidney, brain, gill) ncRNA–mRNA regulatory network analysis in Labeo rohita under salinity stress (PRJNA853878).',
      'SARS-CoV-2 clinical & wastewater genomic surveillance: submitted 746 curated genomes (PRJNA625669), built a 10,000-genome Nextstrain dashboard, and automated Freyja lineage tracking.',
    ],
  },
];

export const educationData = [
  {
    degree: 'Ph.D. in Biotechnology (Final Year)',
    institution: 'Gujarat Technological University (GTU)',
    location: 'Ahmedabad, India',
    period: '2023 – Present',
    note: 'Thesis focus: Environmental surveillance of emerging pathogens from Gujarat using multi-omics approaches.',
  },
  {
    degree: 'M.Sc. in Biotechnology',
    institution: 'Parul University, Faculty of Applied Sciences',
    location: 'Vadodara, India',
    period: '2018 – 2020',
    note: 'CGPA: 8.92',
  },
  {
    degree: 'B.Sc. in Biotechnology',
    institution: 'Parul University, Faculty of Applied Sciences',
    location: 'Vadodara, India',
    period: '2015 – 2018',
    note: 'CGPA: 8.31',
  },
];

export const conferencesData = [
  {
    year: '2026',
    type: 'Poster',
    title: 'Identification of Cryptic Viral Variants Through Longitudinal Wastewater Surveillance',
    venue: 'BSSF-RIS 2026',
    url: 'https://doi.org/10.13140/RG.2.2.10397.17125',
  },
  {
    year: '2026',
    type: 'Conference',
    title: 'NeuroAI Conclave',
    venue: 'IIT Gandhinagar (Jan 30, 2026)',
    url: null,
  },
  {
    year: '2025',
    type: 'Poster',
    title: 'Understanding the Prevalence of Enteric and Respiratory Viruses through Community-Driven Wastewater Surveillance',
    venue: 'VIROCON-2025, ICMR–NIV',
    url: 'https://doi.org/10.13140/RG.2.2.13752.61443',
  },
  {
    year: '2024',
    type: 'Organizing Committee',
    title: '48th Annual Meeting & International Conference of the Indian Society of Human Genetics (ISHG)',
    venue: 'Institute of Human Genetics & GBRC, Ahmedabad (Jan 2024)',
    url: null,
  },
  {
    year: '2024',
    type: 'Workshop',
    title: 'GATK 3-Day Workshop by the Broad Institute',
    venue: 'IIT Gandhinagar (Jan 2024)',
    url: null,
  },
  {
    year: '2023',
    type: 'Poster',
    title: 'Interplay of Gene Expression and Regulators under Salinity Stress in Gill of Labeo rohita',
    venue: 'Vibrant Gujarat – Bhartiya Vigyan Sammelan, Science City Ahmedabad (Dec 2023)',
    url: null,
  },
];

export const skillsData = [
  {
    category: 'Languages & Workflows',
    items: 'R, Bash, Python, Go (CLI scripts), Docker, Git, GitHub, HPC Job Parallelization, conda/mamba, renv',
  },
  {
    category: 'Model Training & Inference (Learning)',
    items: 'PyTorch fundamentals, small character-level autoregressive DNA transformers (HAV-TinyDNA-LM), CPU training & inference scripts, Hugging Face Hub, GWAS & polygenic score evaluation',
  },
  {
    category: 'Sequencing & Platforms',
    items: 'WGS/WES, RNA-Seq, Metagenomics, Microarray, Illumina (MiSeq, NextSeq, NovaSeq), DRAGEN, BaseSpace, ThermoFisher S5/S5 Plus, Twist Comprehensive Viral Research Panel',
  },
  {
    category: 'Bioinformatics & Statistics',
    items: 'GATK, bcftools, samtools, BWA, STAR, Trinity, SPAdes, MEGAHIT, miRDeep2, MIXCR, Freyja, EsViritu, Nextstrain (Augur/Auspice), DIAMOND, MEGAN6, Cytoscape, PLINK2, DESeq2, EdgeR, GSEA, WGCNA',
  },
];
