export type AchievementCategory = 'Achievement' | 'Completion' | 'Participation';

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  date: string;
  image: string;
  description: string;
  category: AchievementCategory;
}

export const achievements: Achievement[] = [
  // Achievements
  {
    id: 'ach-15',
    title: 'Winner - Sherlock Ohms (Technical Treasure Hunt)',
    issuer: 'YCCE (YASH 26.0)',
    year: '2026',
    date: 'February 26, 2026',
    image: '/Certificates/15.jpeg',
    description:
      "Emerged as the undisputed Winner in 'Sherlock Ohms', a highly competitive Technical Treasure Hunt organized during YASH 26.0, Central India's biggest National Techno-Cultural Fest, by the IEEE PELS Student Chapter at YCCE, Nagpur.",
    category: 'Achievement',
  },
  {
    id: 'ach-10',
    title: 'Semester Topper - B.Tech CSE (AIML)',
    issuer: 'YCCE',
    year: '2025',
    date: 'November 2025',
    image: '/Certificates/10.jpg',
    description:
      'Secured 7th position among the top 10 students in B.Tech II Semester examinations for CSE (AIML). Awarded the Semester Topper Certificate by Yeshwantrao Chavan College of Engineering with an SGPA of 9.08.',
    category: 'Achievement',
  },
  {
    id: 'ach-5',
    title: '2nd Position - Cipher-Chase',
    issuer: 'YCCE Techfest (Upsurge 2K25)',
    year: '2025',
    date: 'August 2025',
    image: '/Certificates/5.jpg',
    description:
      "Secured 2nd Position in 'Cipher-Chase', a rigorous coding and logic-based competition during Upsurge 2K25 at YCCE, competing as 'Team 4-bit' under significant competitive pressure.",
    category: 'Achievement',
  },

  // Completions
  {
    id: 'ach-20-forage',
    title: 'Software Engineering Job Simulation',
    issuer: 'Quantium & Co. via Forage',
    year: '2026',
    date: 'March 31, 2026',
    image: '/Certificates/20.jpeg',
    description:
      'Completed practical tasks including local development setup, data processing, building and improving a Dash application, testing functionality, and automating the test suite.',
    category: 'Completion',
  },
  {
    id: 'ach-19',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata Group via Forage',
    year: '2026',
    date: 'March 31, 2026',
    image: '/Certificates/19.jpeg',
    description:
      'Completed practical tasks in exploratory data analysis, risk profiling, delinquency prediction using AI, business reporting, data storytelling, and AI-driven collections strategies.',
    category: 'Completion',
  },
  {
    id: 'ach-17',
    title: 'Quantitative Research Job Simulation',
    issuer: 'JPMorgan Chase & Co. via Forage',
    year: '2026',
    date: 'March 5, 2026',
    image: '/Certificates/17.jpeg',
    description:
      'Analyzed price data, priced commodity storage contracts, performed credit risk analysis, and bucketized FICO scores for quantitative finance workflows.',
    category: 'Completion',
  },
  {
    id: 'ach-12',
    title: 'IT Career Roadmap Certification',
    issuer: 'SkillEcted',
    year: '2025',
    date: 'December 4, 2025',
    image: '/Certificates/12.jpg',
    description:
      'Completed a comprehensive IT Career Roadmap Session covering the modern technology landscape, emerging software engineering paradigms, and strategic continuous learning paths.',
    category: 'Completion',
  },
  {
    id: 'ach-11',
    title: 'Data Structure Essentials',
    issuer: 'YCCE',
    year: '2025',
    date: 'November 2025',
    image: '/Certificates/11.jpg',
    description:
      'Completed an intensive Value Added Course offered by the Department of CSE (AIML) at YCCE covering fundamental and advanced data structures, algorithmic complexities, and memory optimization.',
    category: 'Completion',
  },
  {
    id: 'ach-8',
    title: 'SQL for Data Analysis',
    issuer: 'Simplilearn / SkillUP',
    year: '2025',
    date: 'August 2025',
    image: '/Certificates/8.jpg',
    description:
      'Earned a certification exploring relational database management, complex query formulation, data manipulation, and analytical SQL operations.',
    category: 'Completion',
  },
  {
    id: 'ach-7',
    title: 'Basics of Data Structures and Algorithms',
    issuer: 'Simplilearn / SkillUP',
    year: '2025',
    date: 'August 2025',
    image: '/Certificates/7.jpg',
    description:
      'Acquired a certification covering core programmatic constructs, problem-solving methodologies, and algorithm design principles.',
    category: 'Completion',
  },
  {
    id: 'ach-4',
    title: 'Introduction to Image Generation',
    issuer: 'Google Cloud & Simplilearn',
    year: '2025',
    date: 'July 2025',
    image: '/Certificates/4.jpg',
    description:
      'Explored foundational concepts of generative AI, diffusion models, and AI-driven image synthesis powered by Google Cloud.',
    category: 'Completion',
  },
  {
    id: 'ach-3',
    title: 'Essential Lightroom Course for Beginner to Advanced',
    issuer: 'Udemy',
    year: '2025',
    date: 'July 2025',
    image: '/Certificates/3.jpg',
    description:
      'Completed hands-on training in Adobe Lightroom covering color grading, exposure correction, structural enhancements, and visual composition.',
    category: 'Completion',
  },
  {
    id: 'ach-2',
    title: 'Retrieval-Augmented Generation (RAG)',
    issuer: 'IBM SkillsBuild',
    year: '2025',
    date: 'January 2025',
    image: '/Certificates/2.png',
    description:
      'Awarded a digital badge from IBM SkillsBuild covering how RAG frameworks enhance LLMs with external knowledge bases to reduce hallucinations and improve accuracy.',
    category: 'Completion',
  },

  // Participation
  {
    id: 'ach-20',
    title: 'Participant - VIBE-A-THON 2026',
    issuer: 'YCCE Nagpur & Engineering India',
    year: '2026',
    date: 'April 9, 2026',
    image: '/Certificates/21.jpg',
    description:
      'Participated in VIBE-A-THON 2026 at YCCE Nagpur organized by Engineering India YCCE in collaboration with ACM Student Chapter YCCE, focused on AI-powered development.',
    category: 'Participation',
  },
  {
    id: 'ach-18',
    title: 'Participant - Internship Common Aptitude Test (LCAT)',
    issuer: 'Labmentix',
    year: '2026',
    date: 'March 21, 2026',
    image: '/Certificates/18.jpeg',
    description:
      'Appeared in the Internship Common Aptitude Test (LCAT) conducted by Labmentix evaluating aptitude, analytical thinking, and internship readiness.',
    category: 'Participation',
  },
  {
    id: 'ach-16',
    title: 'Participant - Hackathonix 2.0',
    issuer: 'KDK College of Engineering, Nagpur',
    year: '2026',
    date: 'March 9, 2026',
    image: '/Certificates/16.jpeg',
    description:
      "Participated in 'Hackathonix 2.0', a 12-hour hackathon organized by the Coding Club, CSE Department at KDK College of Engineering, Nagpur.",
    category: 'Participation',
  },
  {
    id: 'ach-14',
    title: 'Hackathon Participant - Enkryptia 2k26',
    issuer: 'Government Polytechnic Nagpur',
    year: '2026',
    date: 'February 18, 2026',
    image: '/Certificates/14.jpeg',
    description:
      'Participated in the intensive Hackathon at Enkryptia 2k26 organized by the Departments of AIML and IT at Government Polytechnic Nagpur.',
    category: 'Participation',
  },
  {
    id: 'ach-13',
    title: 'Hackathon Participant - Abhyudaya 2025',
    issuer: 'IIIT Nagpur & Engineering India',
    year: '2026',
    date: 'February 1, 2026',
    image: '/Certificates/13.jpeg',
    description:
      'Competed in the flagship Hackathon during Abhyudaya 2025 hosted at IIIT Nagpur, developing technology-driven solutions for socioeconomic challenges.',
    category: 'Participation',
  },
  {
    id: 'ach-9',
    title: 'Smart India Hackathon 2025 (Internal)',
    issuer: 'YCCE & SIH',
    year: '2025',
    date: 'September 2025',
    image: '/Certificates/9.jpg',
    description:
      'Contributed to rapid prototyping and innovative digital solutions during the Smart India Hackathon (SIH) 2025 Internal Hackathon at YCCE.',
    category: 'Participation',
  },
  {
    id: 'ach-6',
    title: 'Java Programming Excellence',
    issuer: 'CodeAlpha',
    year: '2025',
    date: 'August 2025',
    image: '/Certificates/6.jpg',
    description:
      'Achieved a high score of 58 out of 70 in the global Java Programming Quiz conducted by CodeAlpha, demonstrating strong OOP and core Java proficiency.',
    category: 'Participation',
  },
];
