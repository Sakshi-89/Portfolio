
import React from 'react';

export interface Project {
  id: number;
  title: string;
  summary: string;
  link: string;
  image: string;
}

export interface Skill {
  name: string;
  // Added React import to resolve React namespace error for ReactNode
  icon: React.ReactNode;
}
