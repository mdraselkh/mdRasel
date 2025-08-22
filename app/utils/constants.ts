const services = [
  {
    title: "Web Developer",
    icon: "/web.png",
  },
  {
    title: "Frontend Developer",
    icon: "/frontend.png",
  },
  {
    title: "Backend Developer",
    icon: "/backend.png",
  },
  {
    title: "Content Creator",
    icon: "/creative-writing.png",
  },
];

const experiences = [
  {
    title: "Frontend Developer (Remote, Project-Based)",
    company_name: "Radyan Corporation",
    icon: "/radyan.png",
    iconBg: "#E6DEDD",
    date: "January 2025 – April 2025",
    points: [
      "Built responsive UI using Next.js with TypeScript, Tailwind CSS, ShadCN UI.",
      "Integrated REST APIs and handled dynamic state using Redux and Context API.",
      "Collaborated closely with backend team using NestJS (microservices architecture), PostgreSQL, and Prisma ORM.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Sirajganj Dairy",
    icon: "/company.png",
    iconBg: "#383E56",
    date: "August 2024 – October 2024",
    points: [
      "Developed a scalable e-commerce website using Next.js, Prisma ORM, and PostgreSQL.",
      "Worked with a software engineering team to optimize frontend and backend features for performance and usability.",
    ],
  },
  {
    title: "Digital Marketing Manager",
    company_name: "Fiverr · Freelance",
    icon: "/fiverr.png",
    iconBg: "#F5A623", // Fiverr orange-ish
    date: "January 2021 – November 2021",
    points: [
      "Managed social media campaigns and digital marketing projects for multiple clients.",
      "Created engaging content strategies to increase online presence and brand visibility.",
      "Analyzed performance metrics to optimize campaigns and maximize ROI.",
    ],
  },
];

const projects = [
  {
    name: "LearnCraft",
    description:
      "Full-stack LMS with Modern UI, Stripe payments, role-based dashboard (admin, instructor, student), course progress tracking, and single active session per user.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "express", color: "blue-text-gradient" },
      { name: "jwt-auth", color: "pink-text-gradient" },
    ],
    image: "/lms.png", // replace with actual project image if needed
    live_link: "https://learning-management-frontend.vercel.app/",
    github: "https://github.com/mdraselkh/Learning-Management-Frontend",
  },
  {
    name: "Sovefi (Client)",
    description:
      "Developed a responsive lending platform connecting lenders and borrowers for seamless investment and loan requests. Includes interactive dashboards and admin panel integration.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
    ],
    image: "/sovefi.png",
    live_link: "https://www.sovefi.com/",
    github: "https://github.com/mdraselkh/sovefi-client-",
  },
  {
    name: "FreshBiteHaven",
    description:
      "An intuitive online grocery store with cash-on-delivery, discount features, and a modern UI. Includes admin dashboard for stock and inventory management.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "prisma", color: "pink-text-gradient" },
    ],
    image: "/fresh.png",
    live_link: "https://freshbitehaven-shop.vercel.app/",
    github: "https://github.com/mdraselkh/freshbitehaven",
  },
  {
    name: "BizMentorAI (OnGoing)",
    description:
      "Ongoing project: A smart AI-powered business mentor platform that provides entrepreneurs with personalized recommendations, analytics, and interactive AI chat. Features include role-based dashboards, social logins, cloud-based image handling, and real-time insights powered by Gemini AI.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "zustand", color: "blue-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "prisma", color: "pink-text-gradient" },
      { name: "gemini-ai", color: "green-text-gradient" },
    ],
    image: "/bizmentorai.png", // replace with your actual BizMentorAI preview
    live_link: "#", // placeholder, since it's ongoing
    github: "https://github.com/mdraselkh/bizMentorAI", // update with actual repo later
  },
];

export { services, experiences, projects };
