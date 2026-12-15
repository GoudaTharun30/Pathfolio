/**
 * Shared constants for Career Roadmaps, branches, categories, and validation.
 */

const BRANCHES = [
  'CSE',
  'IT',
  'ECE',
  'EEE',
  'Mechanical',
  'Civil',
  'Chemical',
  'Biomedical',
  'Aerospace'
];

const BRANCH_LABELS = {
  CSE: 'CSE — Computer Science Engineering',
  IT: 'IT — Information Technology',
  ECE: 'ECE — Electronics & Communication',
  EEE: 'EEE — Electrical & Electronics',
  Mechanical: 'Mechanical Engineering',
  Civil: 'Civil Engineering',
  Chemical: 'Chemical Engineering',
  Biomedical: 'Biomedical Engineering',
  Aerospace: 'Aerospace Engineering'
};

const CATEGORIES = [
  'Software Development',
  'Cloud & DevOps',
  'Data & AI',
  'Cybersecurity',
  'Embedded Systems',
  'VLSI & Semiconductor',
  'Electrical & Power',
  'Automation & Robotics',
  'Design & CAD',
  'Civil & Construction',
  'Telecom & RF',
  'Manufacturing & Automotive',
  'Chemical & Process',
  'Biomedical & Healthcare',
  'Aerospace & Defence',
  'Career Prep & Higher Studies'
];

const IMPORTANCE_LEVELS = ['essential', 'important', 'advanced', 'optional'];
const DIFFICULTY_LEVELS = ['beginner', 'intermediate', 'advanced'];
const PROJECT_DIFFICULTIES = ['easy', 'easy', 'medium', 'medium', 'hard'];

const BRANCH_SYNONYMS = {
  'computer science': 'CSE',
  'computer science and engineering': 'CSE',
  'cse': 'CSE',
  'cs': 'CSE',
  'information technology': 'IT',
  'it': 'IT',
  'electronics': 'ECE',
  'electronics and communication': 'ECE',
  'ece': 'ECE',
  'electrical': 'EEE',
  'electrical and electronics': 'EEE',
  'eee': 'EEE',
  'mechanical': 'Mechanical',
  'mech': 'Mechanical',
  'civil': 'Civil',
  'chemical': 'Chemical',
  'biomedical': 'Biomedical',
  'aerospace': 'Aerospace',
  'aeronautical': 'Aerospace'
};

module.exports = {
  BRANCHES,
  BRANCH_LABELS,
  CATEGORIES,
  IMPORTANCE_LEVELS,
  DIFFICULTY_LEVELS,
  PROJECT_DIFFICULTIES,
  BRANCH_SYNONYMS
};
