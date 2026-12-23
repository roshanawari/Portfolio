import type { HeadingWord } from './common';

export interface StackCategory {
  id: string;
  title: string;
  skills: string[];
}

export const skillsData = {
  headingWords: [
    { t: 'Tools' },
    { t: '&' },
    { t: 'Technologies', serif: true },
  ] satisfies HeadingWord[],
  description:
    'Core technologies, frameworks, and tools across AI, data science, and engineering.',
  filterOptions: [
    { id: 'all', label: 'All Categories' },
    { id: 'ai-ml', label: 'AI & ML' },
    { id: 'genai-nlp-cv', label: 'GenAI & CV' },
    { id: 'data-science', label: 'Data Science' },
    { id: 'databases', label: 'Databases' },
    { id: 'web', label: 'Web Dev' },
    { id: 'tools', label: 'Programming' },
  ],
  sections: [
    {
      id: 'ai-ml',
      title: 'Artificial Intelligence & Machine Learning',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'PyTorch',
        'Scikit-Learn',
        'Reinforcement Learning',
        'Feature Engineering',
        'Model Evaluation',
      ],
    },
    {
      id: 'genai-nlp-cv',
      title: 'Generative AI, NLP & Computer Vision',
      skills: [
        'LLMs',
        'Prompt Engineering',
        'OpenAI API',
        'Natural Language Processing',
        'Computer Vision',
        'CNNs',
        'Image Processing',
      ],
    },
    {
      id: 'data-science',
      title: 'Data Science & Analytics',
      skills: [
        'Pandas',
        'NumPy',
        'Exploratory Data Analysis (EDA)',
        'Data Cleaning',
        'Matplotlib',
        'Seaborn',
        'Statistical Analysis',
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data Engineering',
      skills: [
        'SQL',
        'MySQL',
        'Database Design',
        'REST APIs',
        'Web Scraping',
        'BeautifulSoup',
        'JSON Processing',
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Node.js'],
    },
    {
      id: 'tools',
      title: 'Programming & Tools',
      skills: ['Python', 'Java', 'C', 'C++', 'Git', 'GitHub', 'Jupyter Notebook'],
    },
  ] satisfies StackCategory[],
} as const;
