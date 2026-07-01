import resume from "../assets/projects/ai-resume.png";
import ums from "../assets/projects/ums.png";
import parking from "../assets/projects/parking.png";

const projects = [
  {
    id: 1,

    title: "AI Resume Analyzer",

    image: resume,

    featured: true,

    category: "Full Stack + AI",

    description:
      "An AI-powered resume analyzer that evaluates resumes using Google's Gemini API. Features secure JWT authentication, ATS-style scoring, skill analysis, resume upload, and personalized improvement suggestions.",

    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini API",
      "JWT",
      "Tailwind CSS",
    ],

    github: "#",

    live: "#",

    status: "Completed",
  },

  {
    id: 2,

    title: "University Management System",

    image: ums,

    featured: true,

    category: "MERN Stack",

    description:
      "Complete University ERP developed using MERN Stack with authentication, student management, faculty dashboard, attendance, notices, and role-based access control.",

    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],

    github: "#",

    live: "#",

    status: "Completed",
  },

  {
    id: 3,

    title: "Smart Parking System",

    image: parking,

    featured: false,

    category: "IoT",

    description:
      "IoT-based Smart Parking solution using ESP8266 and Flutter for real-time parking slot monitoring with database integration.",

    technologies: [
      "Flutter",
      "ESP8266",
      "NodeMCU",
      "Firebase",
      "MySQL",
    ],

    github: "#",

    live: "#",

    status: "Completed",
  },
];

export default projects;