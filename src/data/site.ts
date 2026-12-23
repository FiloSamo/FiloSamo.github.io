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
  title: 'Filippo Samorì — Automation Engineer',
  shortTitle: 'Filippo Samorì',
  tagline: 'Automation Engineer',
  description:
    'Portfolio of Filippo Samorì, Automation Engineer specializing in robotics, human-robot collaboration, ROS 2, computer vision, and control systems.',
  url: 'https://filipposamori.me',
  email: 'filippo.samori@outlook.it',
  cvUrl: '/filippo_samori_cv.pdf',
  location: {
    city: 'Forlì',
    country: 'Italy',
    label: 'Forlì, Italy',
    popup: '<b>Forlì</b><br>Currently here!',
    lat: 44.222006944665544,
    lng: 12.040636507700208,
    zoom: 7,
  },
  about:
    "My name is Filippo Samorì. I hold a Master's degree in Automation Engineering from the University of Bologna, with a strong passion for robotics, human-robot collaboration, and autonomous systems. I'm always looking for new opportunities to apply my knowledge and skills to real-world engineering challenges.",
  heroSummary:
    'Automation Engineering graduate from the University of Bologna focused on robotics, reactive motion planning, ROS 2, and computer vision.',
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
      items: ['C', 'C++', 'Python', 'Matlab'],
    },
    {
      label: 'Robotics & Automation',
      items: ['ROS 2', 'MoveIt', 'Linux'],
    },
    {
      label: 'AI & Computer Vision',
      items: ['TensorFlow', 'OpenCV'],
    },
    {
      label: 'Hardware & Design',
      items: ['CAD (Creo Parametric)', '3D Printing'],
    },
  ] satisfies SkillGroup[],
} as const;
