// All text on the site lives here. Edit this file to update the portfolio.
export const me = {
  name: "Harichandran CM",
  first: "Harichandran",
  role: "Full-Stack Developer",
  stack: "MERN, TypeScript and AI integration",
  location: "Kerala, India",
  email: "builtwithhari@gmail.com",
  phone: "+91 7510300210",
  linkedin: "https://www.linkedin.com/in/harichandrancm/",
  github: "https://github.com/harichandran8",
  leetcode: "", // add your profile URL to show the link
  resume: "", // put resume.pdf in /public and set "/resume.pdf" to show the buttons
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export type Project = {
  id: string; title: string; full: string; status: string; live: boolean;
  category?: "website";
  summary: string; problem: string; solution: string; role: string;
  stack: string[]; built: string[]; planned: string[]; decisions: string[];
  flow: { name: string; detail: string }[];
  links: { label: string; href: string }[];
  preview?: { src: string; alt: string };
  screenshots: { src: string; alt: string }[]; // add files under /public/images
  challenges: { problem: string; fix: string }[]; // shown once you add real ones
};

export const projects: Project[] = [
  {
    id: "rpms",
    title: "R&PMS",
    full: "Recruitment & Placement Management System",
    status: "In development",
    live: false,
    summary: "One platform where candidates, recruiters and administrators run the whole placement process.",
    problem: "Recruitment has three sides with different jobs: candidates keeping profiles and resumes, recruiters posting roles for a company, and administrators keeping it all trustworthy.",
    solution: "A single role-based platform, so each side gets its own workflows on top of shared data.",
    role: "I am building it: the React front end, the REST API and the data layer.",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "AWS S3", "Zod", "JWT", "Multer", "Clean Architecture"],
    built: [
      "Authentication and role-based access",
      "Candidate profiles: education, experience, skills, projects, certifications",
      "Resume upload, replacement and deletion on AWS S3",
      "Recruiter and company profiles",
      "Recruiter verification workflow",
      "Job creation and management",
      "Candidate dashboard workflows",
    ],
    planned: ["AI resume analysis", "Job matching and recommendations", "AI-assisted applications", "Interview assistance"],
    decisions: [
      "Backend modules follow Clean Architecture, keeping business rules apart from the framework.",
      "MongoDB is reached through structured data-access layers.",
      "Requests are validated before they reach the business logic.",
      "Resume files live in AWS S3.",
    ],
    flow: [
      { name: "React app", detail: "Candidate, recruiter and admin views" },
      { name: "REST API", detail: "Express, JWT, role checks, Zod" },
      { name: "Use cases", detail: "Business rules" },
      { name: "Data access", detail: "MongoDB with Mongoose, files in S3" },
    ],
    links: [
      { label: "Backend code", href: "https://github.com/Recruitment-Placement-Management-System/recruitment-placement-management-system-backend" },
      { label: "Frontend code", href: "https://github.com/Recruitment-Placement-Management-System/recruitment-placement-management-system-frontend" },
    ],
    screenshots: [],
    challenges: [],
  },
  {
    id: "lmark",
    title: "L.MARK",
    full: "Full-stack e-commerce application",
    status: "Built and deployed",
    live: true,
    summary: "An online store with its own admin dashboard, from product pages to payments and returns.",
    problem: "A shop needs two products in one: a smooth path to buy for customers, and control over stock, orders and offers for the owner.",
    solution: "A storefront and an admin dashboard on one Node.js application, with payments through Razorpay.",
    role: "I developed the customer features, the admin side and the deployment.",
    stack: ["Node.js", "Express.js", "MongoDB", "JavaScript", "EJS", "Razorpay", "Cloudinary", "AWS EC2", "Nginx", "PM2"],
    built: [
      "Sign-up, sign-in and user management",
      "Product discovery, cart and wishlist",
      "Checkout, Razorpay payments and wallet",
      "Orders, cancellations and returns",
      "Coupons with validation rules",
      "Admin dashboard with sales analytics and reports",
    ],
    planned: [],
    decisions: [
      "MVC structure with server-rendered EJS views.",
      "Stock and blocked-product checks, and limits on cash on delivery.",
      "Product images stored and managed in Cloudinary.",
      "Deployed on AWS EC2 behind Nginx, with PM2 managing the process.",
    ],
    flow: [
      { name: "Browser", detail: "Server-rendered EJS pages" },
      { name: "Nginx", detail: "On AWS EC2" },
      { name: "Express app", detail: "MVC, run by PM2" },
      { name: "Services", detail: "MongoDB, Razorpay, Cloudinary" },
    ],
    links: [{ label: "GitHub profile", href: "https://github.com/harichandran8" }],
    screenshots: [],
    challenges: [],
  },
  {
    id: "elara",
    title: "ELARA",
    category: "website",
    full: "Fictional coastal resort website concept",
    status: "Completed and deployed · Fictional concept",
    live: true,
    summary: "A polished, responsive resort concept that pairs a cinematic coastal story with considered interactions and motion.",
    problem: "A resort website needs to create a sense of place while making stays, experiences and enquiries easy to explore across screen sizes.",
    solution: "A complete editorial-style resort concept with a cinematic hero, accommodation details, scroll-led experiences, a photo journal, dining and destination sections, and enquiry calls to action.",
    role: "I designed and built the responsive frontend, section layouts, interactions and animation system.",
    stack: ["Next.js", "React", "TypeScript", "Sass", "GSAP", "Lenis", "Framer Motion", "Vercel"],
    built: [
      "Responsive, image-led layouts for desktop and mobile",
      "Accommodation detail dialogs and an interactive photo journal",
      "Scroll-based experience storytelling and parallax image reveals",
      "Smooth scrolling, entrance transitions and reduced-motion support",
      "Destination, dining and enquiry sections in a complete homepage",
    ],
    planned: [],
    decisions: [
      "Local display and body fonts support the resort’s editorial visual identity.",
      "Next.js image handling serves responsive, optimized imagery.",
      "GSAP and ScrollTrigger coordinate scroll-led transitions; Lenis provides smooth scrolling.",
      "The project is a fictional design concept, not a real resort or client engagement.",
    ],
    flow: [
      { name: "The stay", detail: "Accommodation stories" },
      { name: "Experiences", detail: "Scroll-led moments" },
      { name: "The journal", detail: "Interactive photo gallery" },
      { name: "The destination", detail: "Varkala and enquiry" },
    ],
    links: [
      { label: "Live website", href: "https://elara-resort.vercel.app/" },
      { label: "GitHub repository", href: "https://github.com/harichandran8/elara-resort" },
    ],
    preview: { src: "/images/elara-homepage.webp", alt: "Screenshot of the ELARA coastal resort concept homepage, with its navigation and sunset coast hero" },
    screenshots: [{ src: "/images/elara-homepage.webp", alt: "ELARA homepage captured from the deployed website" }],
    challenges: [],
  },
  {
    id: "formstate",
    title: "FORMSTATE",
    full: "Performance Club · Fictional fitness brand concept",
    category: "website",
    status: "Completed and deployed · Fictional concept",
    live: true,
    summary: "An immersive digital experience for a fictional premium fitness and athletic performance club, with bold editorial design, responsive layouts and considered frontend animation.",
    problem: "A performance club needs a strong digital identity that helps visitors understand its training, coaches and membership options without losing the energy of the brand.",
    solution: "A responsive brand experience that brings together training programs, facilities, trainer profiles, a timetable, membership plans, testimonials and an enquiry section.",
    role: "I designed and built the frontend, responsive layouts and interactions for this personal portfolio concept.",
    stack: ["Next.js", "React", "TypeScript", "SCSS Modules", "GSAP", "Framer Motion", "Lenis"],
    built: [
      "Responsive editorial layouts and an image-led training-club identity",
      "Programs, facilities, trainer profiles and weekly timetable sections",
      "Interactive membership plans, testimonials and enquiry form",
      "GSAP and ScrollTrigger reveals, Framer Motion interactions and Lenis smooth scrolling",
      "Reduced-motion support across the animation system",
    ],
    planned: [],
    decisions: [
      "Next.js Image handles the project’s local photography and responsive delivery.",
      "GSAP and ScrollTrigger handle hero and scroll reveals; Framer Motion handles interactive section state.",
      "Lenis is connected to the GSAP ticker and is disabled for reduced-motion preferences.",
      "Brand, people, prices and testimonials are fictional; the enquiry form is a demo when no WhatsApp number is configured.",
    ],
    flow: [
      { name: "Programs", detail: "Training paths and facilities" },
      { name: "Coaches", detail: "Trainer profiles" },
      { name: "Timetable", detail: "Weekly sessions" },
      { name: "Membership", detail: "Plans and enquiry" },
    ],
    links: [
      { label: "Live website", href: "https://formstate-performance-club.vercel.app/" },
      { label: "GitHub repository", href: "https://github.com/harichandran8/formstate-performance-club" },
    ],
    preview: { src: "/images/formstate-homepage.webp", alt: "Screenshot of the FORMSTATE Performance Club homepage, with navigation, bold editorial headline and athlete photography" },
    screenshots: [{ src: "/images/formstate-homepage.webp", alt: "FORMSTATE homepage captured from the deployed website" }],
    challenges: [],
  },
];

export const experiments = ["MERN user management (JWT, bcrypt, Redux Toolkit)", "Zudio front end", "Starbucks front end", "MyKopiko clone", "Node login", "Netflix clone", "OLX clone"];

export const toolkit: { group: string; items: [string, string][] }[] = [
  { group: "Frontend", items: [["React", "R&PMS and the user management app"], ["TypeScript", "R&PMS"], ["JavaScript", "L.MARK and most of my work"], ["Redux Toolkit", "User management app"], ["EJS", "L.MARK storefront and admin"], ["HTML and CSS", "Responsive pages and front-end clones"]] },
  { group: "Backend", items: [["Node.js", "L.MARK and R&PMS"], ["Express.js", "L.MARK and R&PMS"], ["REST APIs", "R&PMS"], ["JWT", "Authentication and protected routes"], ["Zod", "Request validation"], ["Multer", "File uploads"]] },
  { group: "Data", items: [["MongoDB", "L.MARK and R&PMS"], ["Mongoose", "Schemas and data access"], ["SQL", "Practised through problem solving"]] },
  { group: "Cloud", items: [["AWS EC2", "Hosting L.MARK"], ["AWS S3", "Resume storage in R&PMS"], ["Nginx", "Serving L.MARK"], ["PM2", "Process management"], ["Cloudinary", "Product images"], ["Vercel", "Deployment"]] },
  { group: "Engineering", items: [["Clean Architecture", "R&PMS"], ["MVC", "L.MARK"], ["OOP", "Code structure"], ["DSA", "400+ LeetCode problems"], ["Git and GitHub", "Version control"], ["Postman", "API testing"]] },
];

export const journey = [
  { when: "2024", title: "Computer Science at school", text: "Finished senior secondary at Kendriya Vidyalaya." },
  { when: "October 2024", title: "Joined Brototype", text: "Project-based full-stack training in Trivandrum: code reviews, research, peer discussions. Named Best Public Speaker in communication training." },
  { when: "Then", title: "Shipped L.MARK", text: "A full e-commerce application, deployed on AWS EC2 with Nginx and PM2." },
  { when: "December 2025", title: "Started on Generative AI", text: "Completed AWS Introduction to Generative AI: Art of the Possible." },
  { when: "Now", title: "Building R&PMS", text: "TypeScript and Clean Architecture, with AI features planned." },
  { when: "Next", title: "Your team", text: "Looking for full-time full-stack or software engineering work." },
];
