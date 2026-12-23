import type { HeadingWord } from './common';
import { site } from './common';

export const aboutData = {
  headingWords: [
    { t: "Who's" },
    { t: 'behind', serif: true },
    { t: 'the' },
    { t: 'code' },
  ] satisfies HeadingWord[],
  description:
    'An engineering student from Nagpur building intelligent systems with Python, PyTorch, and modern web technologies.',
  paragraphs: [
    'I am an AI and Machine Learning enthusiast and an engineering student at Yeshwantrao Chavan College of Engineering (YCCE), Nagpur. I have a strong foundation in Data Structures and Algorithms, along with hands-on experience in machine learning and data analysis.',
    'I am passionate about building intelligent and scalable systems using Python and modern ML techniques—from comparing CNN and RNN architectures on MNIST and forecasting power plant energy with PyTorch ANNs to developing voice-powered AI interview coaches and multilingual wellness chatbots.',
    'I enjoy writing clean, efficient code and applying analytical thinking to solve real-world problems in AI, data science, and software engineering.',
  ],
  portraitImage: '/profile-nobg.png',
  portraitAlt: `Portrait of ${site.name}`,
} as const;
