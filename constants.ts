import { EventData } from './types';

export const EVENTS: EventData[] = [
  {
    id: '1',
    title: 'Memory Quiz',
    type: 'Individual',
    price: 100,
    description: 'Test your cognitive agility across three intense rounds: Logo Identification, Spot the Difference, and the ultimate Final Quiz.',
    rules: [
      'Round 1: Identify logos within 10 seconds.',
      'Round 2: Spot 5 differences in 30 seconds.',
      'Round 3: Rapid fire general tech trivia.',
      'No electronic devices allowed during the quiz.',
      'Decision of the quiz master is final.'
    ],
    iconName: 'BrainCircuit',
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Debugging',
    type: 'Individual',
    price: 100,
    description: 'Hunt down bugs in complex code snippets. Speed and accuracy are your best weapons.',
    rules: [
      'Languages allowed: C++, Java, Python.',
      'Internet access is restricted.',
      '30 minutes to solve 5 distinct bugs.',
      'Code must compile and run with provided test cases.'
    ],
    iconName: 'Bug',
    imageUrl: 'https://images.unsplash.com/photo-1515879433151-3fc2f42aac3d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Web Designing',
    type: 'Individual',
    price: 100,
    description: 'Craft stunning, responsive web interfaces. Show off your HTML, CSS, and creativity.',
    rules: [
      'Theme will be provided on the spot.',
      'Time limit: 2 hours.',
      'Use of AI generation tools is prohibited.',
      'Judging based on responsiveness, aesthetics, and code quality.'
    ],
    iconName: 'Layout',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Reels Making',
    type: 'Individual',
    price: 100,
    description: 'Create engaging short-form video content that captures the essence of technology.',
    rules: [
      'Video duration: 30-60 seconds.',
      'Must be original content shot within the campus.',
      'Editing tools allowed.',
      'Submission deadline: 2 PM on event day.'
    ],
    iconName: 'Video',
    imageUrl: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    title: 'Poster Designing',
    type: 'Individual',
    price: 100,
    description: 'Visualize concepts through digital art. Design a poster that speaks louder than words.',
    rules: [
      'Software: Photoshop, Illustrator, or Canva.',
      'Theme announced 15 mins prior.',
      'Original assets only or royalty-free stock.',
      'Submission in JPG/PNG format.'
    ],
    iconName: 'Palette',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799314346d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    title: 'Ghost Room',
    type: 'Individual',
    price: 100,
    description: 'Enter if you dare. A spine-chilling immersive experience solving puzzles in the dark.',
    rules: [
      'Do not touch the actors/props heavily.',
      'Flashlights are provided.',
      'Complete the objective within 10 minutes to win.',
      'Not for the faint-hearted.'
    ],
    iconName: 'Ghost',
    imageUrl: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '7',
    title: 'Sudoku',
    type: 'Individual',
    price: 100,
    description: 'The classic logic-based number-placement puzzle. Race against time.',
    rules: [
      'Standard 9x9 grid rules apply.',
      'Time limit: 20 minutes.',
      'First to finish correctly wins.',
      'Incomplete grids are not scored.'
    ],
    iconName: 'Grid3X3',
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '8',
    title: 'AI Prompt',
    type: 'Individual',
    price: 100,
    description: 'Master the machine. Generate the most accurate images/text from vague descriptions.',
    rules: [
      'Platform: Midjourney or ChatGPT (provided).',
      '3 Challenges of increasing difficulty.',
      'Judged on relevance and creativity of the output.',
      'Prompt limits apply.'
    ],
    iconName: 'Bot',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '9',
    title: 'Project Ideas',
    type: 'Team',
    price: 200,
    description: 'Showcase your innovative solutions to real-world problems. Pitch your idea to the panel.',
    participants: '2-4 members',
    rules: [
      'Presentation time: 10 minutes.',
      'Prototype or working model earns bonus points.',
      'Q&A session with judges follows.',
      'Plagiarism leads to immediate disqualification.'
    ],
    iconName: 'Lightbulb',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '10',
    title: 'Treasure Hunt',
    type: 'Team',
    price: 200,
    description: 'A campus-wide scavenger hunt decoding technical clues to find the hidden treasure.',
    participants: '2-4 members',
    rules: [
      'Clues are riddles based on tech history and logic.',
      'Do not damage campus property.',
      'Teams must stay together.',
      'First team to reach the final spot wins.'
    ],
    iconName: 'Map',
    imageUrl: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&q=80&w=800'
  }
];