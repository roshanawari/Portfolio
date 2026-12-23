export interface TimelineMilestone {
  year: string;
  title: string;
  organization: string;
  stat?: string;
  type: string;
}

export const educationData = {
  sectionId: 'education',
  headingLead: 'The',
  headingAccent: 'path',
  headingTail: 'so far.',
  desktopHint: 'Scroll to explore journey →',
  mobileHint: 'Swipe →',
  milestones: [
    {
      year: '2024 - 2028',
      title: 'B.Tech in Computer Science & Engineering (AI & ML)',
      organization: 'Yeshwantrao Chavan College of Engineering, Nagpur',
      stat: 'CGPA: 8.82 · Semester Topper (SGPA: 9.08)',
      type: 'Education · Current',
    },
    {
      year: '2023 - 2024',
      title: 'Higher Secondary Certificate (12th)',
      organization: 'Janata Jr. College, Chandrapur',
      stat: 'Percentage: 87.17%',
      type: 'Education',
    },
    {
      year: '2021 - 2022',
      title: 'Secondary School Certificate (10th)',
      organization: 'Janata High School, Wani',
      stat: 'Percentage: 85.40%',
      type: 'Education',
    },
  ] satisfies TimelineMilestone[],
} as const;
