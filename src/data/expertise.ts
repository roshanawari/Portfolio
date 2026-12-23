import type { HeadingWord } from './common';
import { socials } from './common';

export interface ExpertiseItem {
  id: string;
  title: string;
  aside: string;
  description: string;
  items: string[];
  cta?: {
    label: string;
    hoverLabel: string;
    href: string;
  };
}

export const expertiseData = {
  headingWords: [
    { t: 'How' },
    { t: 'I' },
    { t: 'work', serif: true },
  ] satisfies HeadingWord[],
  description:
    'I combine machine learning, data analytics, and full-stack engineering to turn raw data and ideas into intelligent, usable applications.',
  items: [
    {
      id: '01',
      title: 'AI & Machine Learning',
      aside: 'Models built to learn, generalize, and ship.',
      description:
        'From preprocessing and feature engineering to deep learning with PyTorch, I design end-to-end pipelines that solve real classification, regression, and clustering problems.',
      items: [
        'PyTorch ANNs, CNNs, and RNNs for vision & tabular data',
        'Scikit-Learn ensembles, PCA, and hyperparameter tuning',
        'Model evaluation, residual analysis, and checkpoint export',
      ],
    },
    {
      id: '02',
      title: 'Generative AI & Data Analytics',
      aside: 'Turning messy datasets into clear decisions.',
      description:
        'I extract actionable insights through exploratory data analysis and statistical visualization, while integrating LLMs, speech-to-text, and multilingual AI into real products.',
      items: [
        'LLM integration, OpenAI API, RAG & prompt engineering',
        'Pandas, NumPy, Matplotlib & Seaborn EDA workflows',
        'SQL, MySQL, web scraping & JSON data pipelines',
      ],
    },
    {
      id: '03',
      title: 'Full-Stack AI Applications',
      aside: 'Intelligence wrapped in a fast interface.',
      description:
        'I pair ML backends and APIs with responsive React, Next.js, and Tailwind CSS frontends—making models accessible through clean, interactive web experiences.',
      items: [
        'React.js, Next.js, TypeScript & Tailwind CSS interfaces',
        'FastAPI, Node.js, REST APIs & Supabase Edge Functions',
        'Interactive Streamlit dashboards for real-time inference',
      ],
    },
    {
      id: '04',
      title: 'Data Structures & Algorithms',
      aside: '350+ problems solved. Sharp logic.',
      description:
        'I have solved 350+ questions on LeetCode across Java, C, and Python—focusing on clean time/space complexity, core data structures, and consistent competitive programming discipline.',
      items: [
        '350+ questions solved on LeetCode',
        'Arrays, Trees, Graphs, Dynamic Programming & Greedy',
        'Time & space complexity optimization across Java, C & Python',
      ],
      cta: {
        label: 'LEETCODE PROFILE',
        hoverLabel: 'SOLVE & VIEW ↗',
        href: socials.leetcode.href,
      },
    },
  ] satisfies ExpertiseItem[],
} as const;
