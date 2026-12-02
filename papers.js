/* ============================================================
   Publications Metadata — Chronological Order (Newest → Oldest)
   Uniform Schema: slug, category, title, authors, venue, status,
                   statusClass, summary, hasWebpage, page, video,
                   poster, links, bibtexNote
   ============================================================ */
window.PAPERS = [
  {
    slug: 'sage-au',
    category: ['main', 'vision'],
    title: 'SAGE-AU: Spatially Anchored Grounding for Action Units in Facial Expression Recognition',
    authors: 'Duong Huu Anh Ta*, <strong>Dang Nha Nguyen*</strong>, Ba Hung Ngo, &amp; Tae Jong Choi<sup>&dagger;</sup>',
    venue: 'Expert Systems with Applications (ESWA, Q1)',
    status: 'Under Review',
    statusClass: 'under-review',
    summary: 'Detector-free single-pass CLIP Action Unit grounding (+3.15M params) using double-margin relational query separation and confidence-weighted anatomical pseudo-targets.',
    hasWebpage: true,
    page: 'papers/sage-au.html',
    video: 'statics/media/sage_au_teaser.mp4',
    poster: 'statics/media/sage_au_teaser_poster.png',
    links: [
      { label: 'Project Page', url: 'papers/sage-au.html', primary: true, internal: true }
    ],
    bibtexNote: '% Manuscript under peer review at Expert Systems with Applications (ESWA, Q1).\n% Official DOI and citation will be updated upon publication.\n@unpublished{ta2026sageau,\n  title  = {SAGE-AU: Spatially Anchored Grounding for Action Units in Facial Expression Recognition},\n  author = {Ta, Duong Huu Anh and Nguyen, Dang Nha and Ngo, Ba Hung and Choi, Tae Jong},\n  note   = {Under review at Expert Systems with Applications (ESWA)},\n  year   = {2026}\n}'
  },
  {
    slug: 'marvis',
    category: ['vision', 'other'],
    title: 'MARVIS: Multi-Cue and Agent-Assisted Retrieval for Video Information Search',
    authors: 'Duc-Thinh Le*, Ninh Tran Khanh*, Minh Nguyen Nhat*, Dat Tran Xuan*, Hoang-Gia Nguyen*, &amp; <strong>Dang-Nha Nguyen</strong> (Mentor)',
    venue: 'International Symposium on Information and Communication Technology (SOICT 2027)',
    status: 'Accepted',
    statusClass: 'accepted',
    summary: 'Interactive video retrieval system combining Multi-Cue temporal window aggregation over SigLIP2 keyframes with asynchronous weighted RRF agent search.',
    hasWebpage: false,
    page: null,
    video: 'statics/media/marvis_teaser.mp4',
    poster: 'statics/media/marvis_teaser_poster.png',
    links: [],
    bibtexNote: '% Accepted at SOICT 2027 (Proceedings to appear).\n@inproceedings{le2027marvis,\n  title     = {MARVIS: Multi-Cue and Agent-Assisted Retrieval for Video Information Search},\n  author    = {Le, Duc-Thinh and Tran Khanh, Ninh and Nguyen Nhat, Minh and Tran Xuan, Dat and Nguyen, Hoang-Gia and Nguyen, Dang-Nha},\n  booktitle = {Proceedings of SOICT 2027},\n  note      = {Accepted, to appear},\n  year      = {2027}\n}'
  },
  {
    slug: 'ima',
    category: ['main', 'ts-opt'],
    title: 'IMA: An Imputation-based Mixup Augmentation Using SSL for Time Series Data',
    authors: '<strong>Dang Nha Nguyen</strong>, Hai-Dang Nguyen, &amp; Khoa Tho Anh Nguyen',
    venue: 'AAAI 2025 Workshop on AI for Time Series (AI4TS)',
    status: 'Accepted · 2025',
    statusClass: 'accepted',
    summary: 'Two-stage self-supervised temporal imputation and manifold Mixup framework preserving periodic phase structures across 22/24 long-sequence forecasting benchmarks.',
    hasWebpage: true,
    page: 'papers/ima.html',
    video: 'statics/media/ima_teaser.mp4',
    poster: 'statics/media/ima_teaser_poster.png',
    links: [
      { label: 'Project Page', url: 'papers/ima.html', primary: true, internal: true },
      { label: 'arXiv', url: 'https://arxiv.org/pdf/2511.07930v1' },
      { label: 'Code', url: 'https://github.com/dangnha/IMA' }
    ],
    bibtexNote: '@inproceedings{nguyen2025ima,\n  title     = {IBMA: An Imputation-Based Mixup Augmentation Using Self-Supervised Learning for Time Series Data},\n  author    = {Nguyen, Dang Nha and Nguyen, Hai-Dang and Nguyen, Khoa Tho Anh},\n  booktitle = {AAAI 2025 Workshop on AI for Time Series (AI4TS)},\n  year      = {2025},\n  url       = {https://arxiv.org/abs/2511.07930}\n}'
  },
  {
    slug: 'optimization',
    category: ['main', 'ts-opt'],
    title: 'Multi-Objective Metaheuristics for Hub Location Problem: A Case Study of Rail Network Planning',
    authors: 'Nam Pham-Van, <strong>Nha Nguyen-Dang</strong>, Ornurai Sangsawang, &amp; Sunarin Chanta<sup>&dagger;</sup>',
    venue: 'Journal of Industrial Engineering and Management (JIEM, Q2)',
    status: 'Published · 2025',
    statusClass: 'published',
    summary: 'Formulates bi-objective capacitated railway hub location (total cost vs. max travel time) and benchmarks Multi-Objective Tabu Search (MOTS) against NSGA-II on Thailand’s 54-station northern rail line.',
    hasWebpage: true,
    page: 'papers/optimization.html',
    video: 'statics/media/optimization_teaser.mp4',
    poster: 'statics/media/optimization_teaser_poster.png',
    links: [
      { label: 'Project Page', url: 'papers/optimization.html', primary: true, internal: true },
      { label: 'DOI', url: 'https://doi.org/10.3926/jiem.8938' },
      { label: 'Code', url: 'https://github.com/dangnha/TabuSearch-USApHMP-.git' }
    ],
    bibtexNote: '@article{phamvan2025multiobjective,\n  title   = {Multi-objective metaheuristics for hub location problem: A case study of rail network planning},\n  author  = {Pham-Van, Nam and Nguyen-Dang, Nha and Sangsawang, Ornurai and Chanta, Sunarin},\n  journal = {Journal of Industrial Engineering and Management},\n  volume  = {18},\n  number  = {3},\n  pages   = {577--593},\n  year    = {2025},\n  doi     = {10.3926/jiem.8938}\n}'
  },
  {
    slug: 'inmaps',
    category: ['other'],
    title: 'Toward an Intelligent Maps Construction Framework: A Case-study of VKU Campus Map',
    authors: 'Nguyen Van Thanh Vinh, <strong>Nguyen Dang Nha</strong>, Le Kim Hoang Trung, &amp; Nguyen Thanh Tuan<sup>&dagger;</sup>',
    venue: 'Conference on Information Technology and Its Applications (CITA 2023)',
    status: 'Published · 2023',
    statusClass: 'published',
    summary: 'Proposes InMaps, an intelligent web-mapping framework integrating 2D/3D building geometry, indoor positioning, and real-time IoT data layers for the VKU campus.',
    hasWebpage: false,
    page: null,
    video: 'statics/media/inmaps_teaser.mp4',
    poster: 'statics/media/inmaps_teaser_poster.png',
    links: [
      { label: 'Paper PDF', url: 'https://elib.vku.udn.vn/bitstream/123456789/2677/1/B.21.220-230.pdf', primary: true },
      { label: 'VKU eLib', url: 'https://elib.vku.udn.vn/handle/123456789/2677' },
      { label: 'Scholar', url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=f7u1FeUAAAAJ&citation_for_view=f7u1FeUAAAAJ:u5HHmVD_uO8C' }
    ],
    bibtexNote: '@inproceedings{vinh2023inmaps,\n  title     = {Toward an Intelligent Maps Construction Framework: A Case-study of VKU Campus Map},\n  author    = {Vinh, Nguyen Van Thanh and Nha, Nguyen Dang and Trung, Le Kim Hoang and Tuan, Nguyen Thanh},\n  booktitle = {Proceedings of the 12th Conference on Information Technology and Its Applications (CITA 2023)},\n  pages     = {220--230},\n  year      = {2023},\n  isbn      = {978-604-80-8083-9},\n  url       = {https://elib.vku.udn.vn/handle/123456789/2677}\n}'
  }
];
