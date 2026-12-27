import {
  Gamepad2,
  Globe,
  ShieldCheck,
  Sparkles,
  Wifi,
  type LucideIcon,
  Box,
} from "lucide-react";

type Project = {
  number: string;
  title: string;
  description: string;
  category: string;
  type: string;
  icon: LucideIcon;
  technologies: string[];
  featured?: boolean;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "DLP Chrome Extension",
    description:
      "A browser-based Data Loss Prevention extension that monitors network requests and user input to detect and prevent sensitive data from leaving protected environments.",
    category: "Browser Security",
    type: "Chrome Extension",
    icon: ShieldCheck,
    technologies: [
      "JavaScript",
      "Chrome APIs",
      "Manifest V3",
      "XHR / Fetch",
      "chrome.storage",
    ],
    featured: true,
  },
  {
    number: "02",
    title: "Rent a Friend",
    description:
      "A full-stack social marketplace concept connecting people through configurable profiles and interaction workflows with a modern responsive interface.",
    category: "Full Stack",
    type: "Web Application",
    icon: Sparkles,
    technologies: [
      "React",
      "ShadCN",
      "Tailwind CSS",
      "Express.js",
      "REST APIs",
    ],
    featured: true,
    github: "https://github.com/zaid-sinpie/rent_a_friend",
  },
  {
    number: "03",
    title: "Otaku Tab",
    description:
      "A highly customized new-tab experience with wallpapers, bookmarks, music controls, animated particles, color customization and canvas-based visual effects.",
    category: "Browser Experience",
    type: "Chrome Extension",
    icon: Globe,
    technologies: [
      "JavaScript",
      "Chrome APIs",
      "Canvas",
      "Animations",
      "YouTube API",
    ],
    github: "https://github.com/zaid-sinpie/OtakuTab",
  },
  {
    number: "04",
    title: "ESP32 Wi-Fi Repeater",
    description:
      "A wireless networking project that configures an ESP32 as a Wi-Fi repeater, extending an existing network and providing connectivity through a dedicated ESP32 access point.",
    category: "Embedded Systems",
    type: "IoT / Hardware",
    icon: Wifi,
    technologies: ["ESP32", "Arduino", "C++", "Wi-Fi", "Embedded Systems"],
    github: "https://github.com/zaid-sinpie/wifi_repeater_esp32",
  },
  {
    number: "05",
    title: "Nexus Shoes",
    description:
      "A 3D web-based shoe configurator that allows users to customize and visualize shoes in real-time.",
    category: "Product Visualization",
    type: "Web Application",
    icon: Box,
    technologies: [
      "React 19",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "React Three Drei",
      "GSAP",
      "Motion",
      "Lenis",
      "Vite",
      "Tailwind CSS 4",
      "Lucide React",
    ],
    featured: true,
    github: "https://github.com/zaid-sinpie/nexusShoe",
    live: "https://nexusshoe.netlify.app/",
  },
];

export const technologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Electron",
  "Chrome Extensions",
  "Manifest V3",
  "OAuth 2.0",
  "PKCE",
  "REST APIs",
  "Tailwind CSS",
  "shadcn/ui",
  // "Vite",
  // "Docker",
  // "Semgrep",
];
