/**
 * Centralized Statistics Data
 * Drives the Animated Counter Stats grid.
 */
export const statisticsData = [
  {
    id: 'projects',
    value: 8, // Target value for animation
    suffix: '+',
    iconName: 'Folder',
    labelKey: 'home.stats.projectsCompleted',
    descKey: 'home.stats.projectsDesc',
  },
  {
    id: 'technologies',
    value: 15,
    suffix: '+',
    iconName: 'Code',
    labelKey: 'home.stats.technologiesLearned',
    descKey: 'home.stats.technologiesDesc',
  },
  {
    id: 'internship',
    value: 3,
    suffix: ' Months',
    iconName: 'GraduationCap',
    labelKey: 'home.stats.internshipExperience',
    descKey: 'home.stats.internshipDesc',
  },
  {
    id: 'github',
    value: 12,
    suffix: '+',
    iconName: 'GitBranch',
    labelKey: 'home.stats.githubRepositories',
    descKey: 'home.stats.githubDesc',
  },
  {
    id: 'certificates',
    value: 5,
    suffix: '+',
    iconName: 'Award',
    labelKey: 'home.stats.certificates',
    descKey: 'home.stats.certificatesDesc',
  },
  {
    id: 'journey',
    value: 2,
    suffix: '+ Years',
    iconName: 'Clock',
    labelKey: 'home.stats.codingJourney',
    descKey: 'home.stats.journeyDesc',
  },
];
