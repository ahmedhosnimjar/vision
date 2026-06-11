import {
  AcademicCapIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import TwitterIcon from '../components/Icon/TwitterIcon';

// Image imports matching your local filenames
import heroImage from '../images/backg.png.jpg'; 
import porfolioImage1 from '../images/portfolio/project1.jpg';
import porfolioImage2 from '../images/portfolio/project2.jpg';
import profilepic from '../images/selfie.jpg'; 
import testimonialImage from '../images/testimonial.webp';

import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TestimonialSection,
  TimelineItem,
} from './dataDef';

export const homePageMeta: HomepageMeta = {
  title: 'Ahmed Hosni - Portfolio',
  description: "Personal engineering and systems portfolio built with React",
};

export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Resume: 'resume',
  Skills: 'skills',
  Portfolio: 'portfolio',
  Quiz: 'quiz',
  Blog: 'blog',
  Testimonials: 'testimonials',
  Contact: 'contact',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

// ==========================================
// ENGLISH DATA (DEFAULT)
// ==========================================

export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Ahmed Hosni.`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I am a Tunisian-based Engineering Student specializing in mechanical systems, advanced fluid dynamics, and automotive mechanics. 
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        Currently, I am developing my academic Final Year Project (PFA) optimizing energy recovery systems, focusing on hydrokinetic configurations and fluid performance.
      </p>
    </>
  ),
  actions: [
    {
      href: `#${SectionId.Resume}`, 
      text: 'View CV Online',
      primary: true,
      Icon: DocumentTextIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `I am an analytical and hands-on engineering student with a deep interest in mechanical systems design, industrial electrical grounding frameworks, and internal combustion engine optimization. I love diving deep into technical problem-solving, structural diagnostics, and fluid dynamics analysis.`,
  aboutItems: [
    {label: 'Location', text: 'Tunisia', Icon: MapIcon},
    {label: 'Age', text: '23', Icon: CalendarIcon},
    {label: 'Nationality', text: 'Tunisian', Icon: FlagIcon},
    {label: 'Interests', text: 'Automotive Design, Fluid Dynamics, Football Analytics', Icon: SparklesIcon},
    {label: 'Study', text: 'Mechanical / Systems Engineering', Icon: AcademicCapIcon},
    {label: 'Employment', text: 'Engineering Specialist', Icon: BuildingOffice2Icon},
  ],
};

export const skills: SkillGroup[] = [
  {
    name: 'Spoken languages',
    skills: [
      {name: 'Arabic', level: 10},
      {name: 'French', level: 9},
      {name: 'English', level: 8.5},
      {name: 'German', level: 4},
      {name: 'Turkish', level: 4},
      {name: 'Italian', level: 4},
    ],
  },
  {
    name: 'Engineering & Design',
    skills: [
      {name: 'SolidWorks', level: 8.5}, 
      {name: 'Mechanical Diagnostics & Maintenance', level: 8},
      {name: 'Fluid Dynamics & Hydrokinetics', level: 7.5},
    ],
  },
  {
    name: 'Systems & Technical',
    skills: [
      {name: 'Electrical Grounding (TT Systems)', level: 8},
      {name: 'Embedded Systems / Arduino', level: 7},
      {name: 'Technical Data Analysis', level: 7.5},
    ],
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Hydrokinetic Wake Recovery System',
    description: 'Optimization and schematic analysis of a wave-based energy recovery system.',
    url: 'https://github.com/ahmedhosnimjar/vision',
    image: porfolioImage1,
  },
  {
    title: 'Automotive Powertrain Optimization',
    description: 'Analysis and mechanical diagnostics of diesel internal combustion engines.',
    url: 'https://github.com/ahmedhosnimjar/vision',
    image: porfolioImage2,
  },
];

export const education: TimelineItem[] = [
  {
    date: '2023 - Present',
    location: 'Engineering Institution',
    title: 'Degree in Mechanical / Systems Engineering',
    content: (
      <ul className="list-disc pl-4 space-y-1 text-stone-400">
        <li>Specialized course tracks in industrial fluid installations, engineering diagnostics, and electrical networks.</li>
        <li>Advanced applications in SolidWorks design validation and machinery diagnostics.</li>
      </ul>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'May 2026 - Present',
    location: 'Technical Engineering Sector',
    title: 'Engineering Specialist',
    content: (
      <p className="text-stone-400">
        Applying technical analysis and operations diagnostics within industrial environments, managing machinery workflows and equipment compliance.
      </p>
    ),
  },
  {
    date: 'Academic Term 2026',
    location: 'Academic Division',
    title: 'Final Year Project (PFA Developer)',
    content: (
      <div className="text-stone-400 space-y-2">
        <p>
          Designed and optimized a technical renewable energy project addressing complex non-conformity parameters.
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>Constructed precise technical diagrams for hydrokinetic systems involving wake energy configurations.</li>
          <li>Applied advanced fluid mechanics and component workflows to maximize performance outputs.</li>
        </ul>
      </div>
    ),
  },
];

export const testimonial: TestimonialSection = {
  imageSrc: testimonialImage,
  testimonials: [
    {
      name: 'Academic Department',
      text: 'Demonstrates a robust capacity for tackling dense, complex engineering documentation and turning theoretical design into localized mechanical applications.',
      image: 'https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/169.jpg',
    },
  ],
};

export const contact: ContactSection = {
  headerText: 'Get in touch.',
  description: 'Feel free to reach out for professional inquiries, technical collaborations, or engineering projects.',
  items: [
    {
      type: ContactType.Location,
      text: 'Tunisia',
      href: 'https://maps.google.com',
    },
    {
      type: ContactType.Email,
      text: 'ahmedmjar7@gmail.com',
      href: 'mailto:ahmedmjar7@gmail.com',
    },
  ],
};

export const socialLinks: Social[] = [
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/your-profile-username'},
  {label: 'X (Twitter)', Icon: TwitterIcon, href: 'https://x.com/your-username'},
  {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/your-username'},
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/ahmedhosnimjar'},
];

// ==========================================
// TRANSLATION VARIANTS (PLACED SAFELY AT BOTTOM)
// ==========================================

export const heroDataAr: Hero = {
  imageSrc: heroImage,
  name: 'أنا أحمد حسني.',
  description: (
    <div dir="rtl" className="text-right flex flex-col gap-y-3 font-sans">
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg leading-relaxed">
        أنا طالب هندسة مقيم في تونس، متخصص في الأنظمة الميكانيكية، الديناميكا المتقدمة للسوائل، وميكانيكا السيارات.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg leading-relaxed">
        أعمل حالياً على تطوير مشروع التخرج الخاص بي (PFA) لتحسين أنظمة استرجاع الطاقة، مع التركيز على تكوينات الطاقة الحركية المائية وأداء السوائل.
      </p>
    </div>
  ),
  actions: [
    {
      href: `#${SectionId.Resume}`,
      text: 'عرض السيرة الذاتية',
      primary: true,
      Icon: DocumentTextIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'اتصل بي',
      primary: false,
    },
  ],
};

export const heroDataFr: Hero = {
  imageSrc: heroImage,
  name: "Je suis Ahmed Hosni.",
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        Je suis un étudiant en ingénierie basé en Tunisie, spécialisé dans les systèmes mécaniques, la dynamique des fluides avancée et la mécanique automobile.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        Actuellement, je développe mon projet de fin d'année (PFA) optimisant les systèmes de récupération d'énergie, en me concentrant sur les configurations hydrocinétiques et la performance des fluides.
      </p>
    </>
  ),
  actions: [
    {
      href: `#${SectionId.Resume}`,
      text: 'Voir le CV en ligne',
      primary: true,
      Icon: DocumentTextIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};