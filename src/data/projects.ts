import type { ImageMetadata } from 'astro';
import ecommerce from '../assets/ecommerce.png';
import phytophil from '../assets/phytophil.png';

export interface FeaturedProject {
  name: string;
  summary: string;
  url: string;
  image: ImageMetadata;
  imageAlt: string;
  color: string;
}

export interface Project {
  name: string;
  summary: string;
  tools: string;
  url: string;
}

export const elifive = {
  name: 'elifive.fyi',
  status: 'In progress.',
  role: 'My own product. I’m the founder and the only developer.',
  summary:
    'Elifive turns your question into a simple explanation and a short animated video, with voice and captions.',
  // Set this to the waitlist address once that page is live, and the link appears.
  waitlistUrl: undefined as string | undefined,
};

export const featured: FeaturedProject[] = [
  {
    name: 'Phytophil',
    summary:
      'An Android app, built for a client, for looking up medicinal plants by name, use and part. Ionic, Angular, Firebase.',
    url: 'https://github.com/davebanguilan/stuart-search',
    image: phytophil,
    imageAlt: 'Phytophil screens on four phones',
    color: '#55dc9d',
  },
  {
    name: 'E-Commerce',
    summary: 'An online store with cart and checkout. React, Commerce.js, Stripe.',
    url: 'https://github.com/davebanguilan/Project_Website_ECommerce',
    image: ecommerce,
    imageAlt: 'Online store with cart and payment screens',
    color: '#ffcf26',
  },
];

const github = 'https://github.com';

export const projects: Project[] = [
  {
    name: 'PSGC API',
    summary: 'Open-source API for every Philippine region, province, city and barangay. Contributor.',
    tools: 'Node.js, MongoDB, Express',
    url: `${github}/wareneutron/psgc-api`,
  },
  {
    name: 'Bug Tracker',
    summary: 'Finds, assigns and follows bugs across a team.',
    tools: 'React, Node.js, MongoDB',
    url: `${github}/davebanguilan/Project_Website_BugTracker_FE`,
  },
  {
    name: 'Stack',
    summary: 'Full-stack app with its own login and Google sign-in.',
    tools: 'React, Redux, Node.js',
    url: `${github}/davebanguilan/Project_Website_Stack_FE`,
  },
  {
    name: 'Chat App',
    summary: 'Group chat on the ChatEngine API.',
    tools: 'React, ChatEngine.io',
    url: `${github}/davebanguilan/Project_Website_ChatApp`,
  },
  {
    name: 'Weather App',
    summary: 'Current weather for any city you type.',
    tools: 'React, OpenWeatherMap',
    url: `${github}/davebanguilan/Project_Website_WeatherApp`,
  },
  {
    name: 'Soil Monitor',
    summary: 'Two microcontrollers that read soil moisture and send it on.',
    tools: 'Arduino, Firebase',
    url: `${github}/davebanguilan/Project_ArduinoIoT`,
  },
];
