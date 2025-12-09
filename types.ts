// Fix: Import React to resolve "Cannot find namespace 'React'" error when using React.ReactNode
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

export interface SocialLink {
  name: string;
  icon: React.ReactNode;
  url: string;
}