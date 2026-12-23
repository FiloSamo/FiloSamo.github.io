export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  href: string;
  ariaLabel: string;
  external?: boolean;
}

export const SITE = {
  title: 'Filippo Samorì — PhD Student & Automation Engineer',
  shortTitle: 'Filippo Samorì',
  tagline: 'PhD Student',
  description:
    'Portfolio of Filippo Samorì, PhD Student at the University of Bologna and Automation Engineer specializing in robotics, Edge AI, neuromorphic architectures, continual learning, ROS 2, and computer vision.',
  url: 'https://filipposamori.me',
  email: 'filippo.samori@outlook.it',
  cvUrl: '/filippo_samori_cv.pdf',
  lab: {
    name: 'Efficient Computing System Laboratory',
    shortName: 'ECS Lab',
    url: 'https://ecs.dei.unibo.it',
  },
  location: {
    city: 'Bologna',
    country: 'Italy',
    label: 'Bologna, Italy',
    popup: '<b>Bologna</b><br>Currently here!',
    lat: 44.494887,
    lng: 11.3426163,
    zoom: 7,
  },
  about:
    "My name is Filippo Samorì. I am a PhD student at the University of Bologna and hold a Master's degree in Automation Engineering. My research focuses on Edge AI applied to perception tasks for robotics, neuromorphic architectures, and neuromorphic continual learning, combining hands-on experience in embedded systems, autonomous robotics, and control algorithms.",
  heroSummary:
    'PhD Student at the University of Bologna and Automation Engineering graduate focused on robotics, Edge AI for perception, neuromorphic architectures, and continual learning.',
  navLinks: [
    { label: 'About', href: '/#about' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Projects', href: '/#projects' },
  ],
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/filippo-samor%C3%AC-9bbaa4174/',
      ariaLabel: 'LinkedIn',
      external: true,
    },
    {
      name: 'GitHub',
      href: 'https://github.com/FiloSamo',
      ariaLabel: 'GitHub',
      external: true,
    },
    {
      name: 'Email',
      href: 'mailto:filippo.samori@outlook.it',
      ariaLabel: 'Email',
      external: false,
    },
  ] satisfies SocialLink[],
  skillGroups: [
    {
      label: 'Programming',
      items: ['Python', 'C', 'C++', 'Matlab', 'PLC (B&R Automation Studio)'],
    },
    {
      label: 'AI & Computer Vision',
      items: [
        'Deep Learning',
        'PyTorch',
        'TensorFlow',
        'Edge AI',
        'Neuromorphic Architectures',
        'OpenCV',
      ],
    },
    {
      label: 'Robotics & Tools',
      items: ['ROS 2', 'MoveIt', 'Linux', 'Docker', 'Git', 'GitHub'],
    },
    {
      label: 'Hardware & Design',
      items: ['CAD (Creo Parametric)', '3D Printing'],
    },
  ] satisfies SkillGroup[],
} as const;
