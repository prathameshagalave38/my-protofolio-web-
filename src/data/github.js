/**
 * Centralized GitHub Profile and Statistics Data
 * Ready for future GitHub API integrations
 */
export const githubProfile = {
  username: 'prathameshagalave',
  name: 'Prathamesh Agalave',
  avatarUrl: 'https://avatars.githubusercontent.com/u/104193393?v=4', // High-res direct link or beautiful geometric avatar
  bio: 'Computer Engineering Student | Python AI/ML Intern. Crafting production-grade Full Stack Web Applications, scalable REST APIs, and intelligent Machine Learning pipelines.',
  location: 'Pune, Maharashtra, India',
  website: 'prathameshagalave.dev',
  repositoriesCount: 34,
  followersCount: 156,
  followingCount: 64,
  starsCount: 48,
  commitsCount: 842,
  contributionsCount: 1284,
  
  // Custom languages breakdown derived from stats
  topLanguages: [
    { name: 'Python', percentage: 45, color: '#3572A5' },
    { name: 'JavaScript', percentage: 30, color: '#f1e05a' },
    { name: 'React / Vue', percentage: 12, color: '#61dafb' },
    { name: 'FastAPI', percentage: 8, color: '#009688' },
    { name: 'MongoDB / SQL', percentage: 5, color: '#439743' }
  ],

  // 12-month activity grid placeholder block (53 weeks * 7 days)
  // Generates consistent elegant grid cells
  activityWeeks: Array.from({ length: 53 }, (_, weekIdx) => {
    return Array.from({ length: 7 }, (_, dayIdx) => {
      // Create some nice mock green density variations for the activity preview grid
      const randValue = Math.random();
      let level = 0; // 0: empty, 1: low, 2: medium, 3: high, 4: very high
      if (randValue > 0.85) level = 4;
      else if (randValue > 0.65) level = 3;
      else if (randValue > 0.45) level = 2;
      else if (randValue > 0.25) level = 1;
      return {
        level,
        count: level * 2 + Math.floor(Math.random() * 2)
      };
    });
  })
};
