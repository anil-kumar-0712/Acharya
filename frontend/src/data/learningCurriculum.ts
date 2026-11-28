import { TargetDomain } from '../types';
import { CYBERSECURITY_MODULES } from './curriculum/cybersecurity';
import { AIML_MODULES } from './curriculum/aiml';
import { FULLSTACK_MODULES } from './curriculum/fullstack';
import { DEVOPS_MODULES } from './curriculum/devops';
import { PRODUCT_MANAGEMENT_MODULES } from './curriculum/productManagement';
import { UIUX_MODULES } from './curriculum/uiux';

export interface ConceptPointSection {
  heading: string;
  points: string[];
  codeSnippet?: string;
}

export interface LearningModule {
  id: string;
  phaseNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  keyConcepts: string[];
  codeOrCommandSnippet?: string;
  practicalExercise: string;
  quizFocus: string;
  isFinalCertification?: boolean;
  isMockInterviewModule?: boolean;
  detailedPointToPoint?: ConceptPointSection[];
}

export interface DomainCurriculum {
  domain: TargetDomain;
  modules: LearningModule[];
}

export const DOMAIN_CURRICULUM: Record<TargetDomain, DomainCurriculum> = {
  'Cybersecurity & Ethical Hacking': {
    domain: 'Cybersecurity & Ethical Hacking',
    modules: CYBERSECURITY_MODULES
  },
  'Artificial Intelligence & Machine Learning': {
    domain: 'Artificial Intelligence & Machine Learning',
    modules: AIML_MODULES
  },
  'Fullstack Web Development': {
    domain: 'Fullstack Web Development',
    modules: FULLSTACK_MODULES
  },
  'Cloud & DevOps Architecture': {
    domain: 'Cloud & DevOps Architecture',
    modules: DEVOPS_MODULES
  },
  'Product Management & Strategy': {
    domain: 'Product Management & Strategy',
    modules: PRODUCT_MANAGEMENT_MODULES
  },
  'UI/UX & Interactive Design': {
    domain: 'UI/UX & Interactive Design',
    modules: UIUX_MODULES
  }
};
