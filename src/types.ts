/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon reference
  techTags: string[];
  category: 'engineering' | 'design' | 'strategy';
  featured: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  techTags: string[];
  stats: {
    label: string;
    value: string;
  }[];
  year: string;
}

export type ProjectCategory = 'saas' | 'mobile' | 'ai-ml' | 'e-commerce' | 'enterprise';

export interface GeneratedProposal {
  title: string;
  recommendedArchitecture: string[];
  estimatedCostRange: string;
  estimatedTimeline: string;
  phases: {
    name: string;
    duration: string;
    deliverables: string[];
  }[];
  suggestedStack: string[];
  maintenanceRecommendation: string;
}
