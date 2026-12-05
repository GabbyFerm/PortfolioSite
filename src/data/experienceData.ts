import { HiWrench, HiPaintBrush } from 'react-icons/hi2';
import type { Experience } from '../types';

// Work experience, newest first.
// To add a job or change a bullet, only this file needs to change.
export const experiences: Experience[] = [
  {
    company: 'Code4Value, Jonsered',
    role: 'System Developer – LIA Internship',
    period: 'March – June 2026',
    icon: HiWrench,
    highlights: [
      'Worked closely with clients on requirements, rapid prototyping and UI improvements using AI-assisted tools',
      'Built a C# background worker processing assignments from an Azure queue, running jobs in a Docker cluster and reporting results to Supabase',
      'Worked with third-party APIs, GitHub workflows and client-facing applications',
      'Combined development, UX thinking and direct client collaboration in a small development team',
    ],
  },
  {
    company: 'InFiNetCode AB, Göteborg',
    role: '.NET / Full-Stack Developer – LIA Internship',
    period: 'September – November 2025',
    icon: HiWrench,
    highlights: [
      'Contributed to the Dojo learning platform in an agile team using C#, ASP.NET Core, EF Core, React, TypeScript and Next.js',
      'Worked with authentication and identity, including GitHub, Google, refresh tokens and role-based access',
      "Integrated third-party APIs and Stripe's payment solution",
      'Combined development with UI design in Figma, translating visual ideas into functional interfaces',
    ],
  },
  {
    company: 'Mercus Workwear, Göteborg',
    role: 'Sales Advisor',
    period: '2017 – Present',
    icon: HiWrench,
    highlights: [
      'Advise business and private customers on workwear, PPE, footwear and branded products',
      'Handle enquiries, quotes, orders and complaints through in-store, email and phone contact',
      'Work with branded products, including quotes and visual mockups, and support the external sales representative with customer-related work',
      'Support purchasing, deliveries and stock handling when needed, with previous experience in department responsibility and temporary store management',
    ],
  },
  {
    company: 'GF Design, Göteborg',
    role: 'Freelance Graphic Designer',
    period: '2006 – 2016',
    icon: HiPaintBrush,
    highlights: [
      'Ran my own graphic design business, working directly with clients from initial ideas to finished materials',
      'Created visual identities, logos, websites and other digital design for a variety of clients',
      'Designed print materials, including brochures, promotional materials, album artwork and merchandise',
      'Worked hands-on with layout, typography, image editing and print-ready production',
    ],
  },
];
