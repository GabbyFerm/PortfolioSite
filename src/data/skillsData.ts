import {
  HiPaintBrush,
  HiCpuChip,
  HiCircleStack,
  HiPuzzlePiece,
  HiUserGroup,
  HiGlobeAlt,
} from 'react-icons/hi2';
import type { SkillGroup } from '../types';

// Skill groups in the order they appear on the page.
// To add or reorder skills, only this file needs to change.
export const skillGroups: SkillGroup[] = [
  {
    label: 'Design & Visual',
    icon: HiPaintBrush,
    lines: [
      'Figma, Photoshop, Illustrator, InDesign, Affinity, Canva',
      'Graphic Design, Visual Identity, Branding, Layout, UI Design',
    ],
  },
  {
    label: 'Development',
    icon: HiCpuChip,
    lines: [
      'C#, .NET, ASP.NET Core, .NET MAUI',
      'React, TypeScript, HTML, CSS, Tailwind CSS, Next.js',
    ],
  },
  {
    label: 'Data & Development Tools',
    icon: HiCircleStack,
    lines: ['SQL Server, SQLite, Entity Framework Core', 'GitHub, Visual Studio, VS Code, Postman'],
  },
  {
    label: 'Ways of Working',
    icon: HiPuzzlePiece,
    lines: ['Agile, Scrum, Clean Architecture, API Integration, Git/GitHub'],
  },
  {
    label: 'People & Communication',
    icon: HiUserGroup,
    lines: ['Customer Communication, B2B Sales, Needs Assessment, Problem Solving, Collaboration'],
  },
  {
    label: 'Languages',
    icon: HiGlobeAlt,
    lines: ['Swedish · Native', 'English · Fluent'],
  },
];
