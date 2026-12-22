export const personalInfo = {
  name: "Ujjwal Bajpai",
  role: "Java Full Stack Developer | CSE Student | Programmer",
  subtitles: [
    "Java Full Stack Developer",
    "Problem Solver",
    "Frontend Developer",
    "Software Engineer",
  ],
  college: "Institute of Technology and Management (ITM), Gwalior",
  degree: "B.Tech in Computer Science & Engineering",
  graduation: "2028",
  location: "Gwalior, Madhya Pradesh, India",
  email: "ujjwalbajpai916@gmail.com",
  github: "https://github.com/ujjwalbajpai916-creator",
  linkedin: "https://linkedin.com/in/ujjwal-bajpai",
  twitter: "https://twitter.com/ujjwal_bajpai",
  bio: "I build modern, scalable and interactive web applications by combining creative frontend experiences with powerful backend technologies.",
  aboutDetailed: `I am a Computer Science Engineering undergraduate at ITM Gwalior with a passion for software craftsmanship. My focus lies at the intersection of robust backend engineering with Java & Spring Boot, modern responsive frontend architectures with React and Tailwind CSS, and algorithmic problem-solving. Constantly exploring distributed systems, modern web standards, and intelligent AI-driven applications.`,
  careerGoal: "Aspiring to architect resilient, enterprise-scale web architectures and distributed systems while contributing to high-impact open-source and technological innovations.",
  stats: [
    { label: "Full Stack Projects", value: "15+", suffix: "", description: "Built & deployed across web ecosystems" },
    { label: "Git Commits", value: "500+", suffix: "", description: "Consistent open-source & private version history" },
    { label: "DSA Problems Solved", value: "350+", suffix: "", description: "Solved across LeetCode, HackerRank & GFG" },
    { label: "Expected Graduation", value: "2028", suffix: "", description: "B.Tech CSE at ITM Gwalior" },
  ],
  interests: ["Full Stack Development", "Data Structures & Algorithms", "AI / Machine Learning", "Software Engineering", "Cloud Computing"]
};

export const skillsData = [
  {
    category: "Programming",
    description: "Core algorithmic thinking and object-oriented programming languages",
    skills: [
      { name: "Java", level: 90, experience: "Primary Stack", icon: "Coffee", color: "from-amber-500 to-orange-600" },
      { name: "C++", level: 85, experience: "DSA & Core", icon: "Terminal", color: "from-blue-600 to-cyan-500" },
      { name: "Python", level: 80, experience: "Scripting & AI", icon: "Code2", color: "from-emerald-500 to-teal-600" },
      { name: "JavaScript", level: 88, experience: "ES6+ Modern", icon: "FileCode", color: "from-yellow-400 to-amber-500" },
    ]
  },
  {
    category: "Frontend",
    description: "Building responsive, modern, and accessible user interfaces",
    skills: [
      { name: "React.js", level: 88, experience: "SPA & Hooks", icon: "Atom", color: "from-cyan-400 to-blue-500" },
      { name: "Tailwind CSS", level: 92, experience: "Utility-first", icon: "Palette", color: "from-sky-400 to-indigo-500" },
      { name: "HTML5", level: 95, experience: "Semantic UI", icon: "Layout", color: "from-orange-500 to-red-500" },
      { name: "CSS3", level: 90, experience: "Flexbox, Grid & Anim", icon: "Layers", color: "from-blue-400 to-indigo-600" },
    ]
  },
  {
    category: "Backend",
    description: "Architecting high-throughput REST APIs, server logic & microservices",
    skills: [
      { name: "Spring Boot", level: 86, experience: "Enterprise Java", icon: "Cpu", color: "from-emerald-400 to-green-600" },
      { name: "Node.js", level: 84, experience: "Async I/O", icon: "Server", color: "from-green-500 to-emerald-600" },
      { name: "Express.js", level: 85, experience: "REST Framework", icon: "Zap", color: "from-gray-300 to-slate-500" },
    ]
  },
  {
    category: "Database",
    description: "Relational modeling, document storage, indexing and querying",
    skills: [
      { name: "MySQL", level: 85, experience: "Relational DB", icon: "Database", color: "from-blue-500 to-cyan-600" },
      { name: "MongoDB", level: 82, experience: "NoSQL Document", icon: "HardDrive", color: "from-emerald-500 to-green-700" },
    ]
  },
  {
    category: "Tools & DevOps",
    description: "Version control, workflow efficiency, and developer productivity",
    skills: [
      { name: "Git", level: 90, experience: "Branching & CI", icon: "GitBranch", color: "from-red-500 to-orange-500" },
      { name: "GitHub", level: 90, experience: "Collaboration", icon: "Github", color: "from-purple-500 to-indigo-600" },
      { name: "VS Code", level: 95, experience: "Daily Driver", icon: "Laptop", color: "from-blue-500 to-sky-400" },
      { name: "Postman", level: 86, experience: "API Testing", icon: "Send", color: "from-orange-500 to-amber-600" },
    ]
  }
];

export const projectsData = [
  {
    id: "airflow",
    title: "AirFlow – Airline Management System",
    category: "Full Stack",
    tagline: "Comprehensive Airline Booking & Flight Operations Suite",
    description: "A production-grade airline reservation and flight management platform featuring live flight lookups, interactive seat selection, secure authentication, role-based admin controls, and resilient backend data pipelines.",
    longDescription: "AirFlow streamlines complex airline booking workflows with real-time flight schedules, fare calculation, user booking history, passenger manifest management, and automated ticketing. Built with a decoupled architecture ensuring snappy client rendering and secure transactional backend processing.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    tags: ["React.js", "Node.js", "Spring Boot", "MongoDB", "Tailwind CSS", "REST APIs"],
    features: [
      "Real-time flight search and filter by departure, destination, and date",
      "Interactive seat selection grid with live availability status",
      "Secure JWT authentication and role-based access for passengers & admins",
      "Dynamic booking confirmation and PDF ticket generation",
      "Deployed and running in production on Render cloud"
    ],
    liveDemo: "https://airflow-fullstack-lupf.onrender.com",
    github: "https://github.com/ujjwalbajpai916-creator/airflow-fullstack",
    featured: true,
    accent: "from-cyan-500 to-blue-600",
  },
  {
    id: "car-rental",
    title: "Car Rental Portal",
    category: "Full Stack",
    tagline: "End-to-End Automobile Reservation & Fleet System",
    description: "A modern automotive rental web application providing seamless vehicle search, dynamic price calculation, availability scheduling, customer reservations, and robust relational database integration.",
    longDescription: "Engineered to offer vehicle rental operations a turnkey digital portal. Features vehicle cataloging across luxury, sedan, and SUV categories, automated rental quote calculators, real-time booking status, and an intuitive administrative inventory management dashboard.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "Tailwind CSS"],
    features: [
      "Multi-criteria vehicle search with category and pricing filters",
      "Booking scheduler with collision avoidance and date validation",
      "Customer profile management and booking history tracking",
      "Admin fleet management: add, edit, or decommission vehicles",
      "Relational MySQL schema optimized for transactional integrity"
    ],
    liveDemo: "https://github.com/ujjwalbajpai916-creator",
    github: "https://github.com/ujjwalbajpai916-creator",
    featured: true,
    accent: "from-purple-500 to-indigo-600",
  },
  {
    id: "digital-clock",
    title: "Digital Clock & Productivity Hub",
    category: "Frontend",
    tagline: "Futuristic Real-Time Chronometer & Productivity Tool",
    description: "A sleek, highly customized digital chronometer and productivity suite with real-time precision ticking, 12/24-hour toggles, multi-timezone world clock, Pomodoro focus timer, and cyberpunk theme personalization.",
    longDescription: "Crafted to explore advanced JavaScript event loops, high-frequency DOM repaints, CSS animation performance, and modern responsive design. Includes millisecond-accurate stopwatch counters, customizable visual themes, and local storage state persistence.",
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=1200&auto=format&fit=crop",
    tags: ["JavaScript (ES6+)", "React.js", "CSS3 Animations", "Web Audio API", "LocalStorage"],
    features: [
      "Precise real-time digital clock display with smooth animation frames",
      "Dynamic 12-hour AM/PM and 24-hour military time switching",
      "Integrated Pomodoro technique timer with work/break audio alerts",
      "Cyberpunk, Neon Dark, and Clean Light custom theme customization",
      "Zero-latency reactive UI with offline local persistence"
    ],
    liveDemo: "https://github.com/ujjwalbajpai916-creator",
    github: "https://github.com/ujjwalbajpai916-creator",
    featured: true,
    accent: "from-pink-500 to-rose-600",
  },
  {
    id: "devpulse",
    title: "DevPulse – Microservices API Gateway",
    category: "Backend",
    tagline: "High-Performance Java & Spring Boot API Orchestrator",
    description: "A resilient backend service architecture implementing Spring Cloud Gateway, rate-limiting, JWT authentication filters, and centralized MySQL/MongoDB data pipelines for distributed systems.",
    longDescription: "Designed to showcase enterprise-level backend capabilities. Features rate limiting with bucket algorithms, service health telemetry, distributed tracing, and connection pool optimization under concurrent request loads.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    tags: ["Java", "Spring Boot", "Microservices", "MySQL", "JWT", "Postman"],
    features: [
      "Decoupled microservice architecture with API routing",
      "Token-based stateless authentication & security filters",
      "Centralized logging, error handling and actuator metrics",
      "RESTful CRUD contracts with strict OpenAPI/Swagger specs"
    ],
    liveDemo: "https://github.com/ujjwalbajpai916-creator",
    github: "https://github.com/ujjwalbajpai916-creator",
    featured: false,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "algovisual",
    title: "AlgoVisual – Interactive DSA Visualizer",
    category: "Frontend",
    tagline: "Step-by-Step Visualizer for Sorting & Pathfinding Algorithms",
    description: "An interactive educational tool that visualizes core computer science algorithms in real-time. Features step-by-step playback, speed throttling, and visual state tracking for algorithms like QuickSort, MergeSort, Dijkstra, and A*.",
    longDescription: "Created to deepen algorithmic intuition and provide a visual teaching medium for fellow CSE students. Bridges mathematical theory with visual UI rendering through controlled asynchronous generator loops.",
    image: "https://images.unsplash.com/photo-1516116211227-bbc0623a9e40?q=80&w=1200&auto=format&fit=crop",
    tags: ["C++", "JavaScript", "React.js", "Algorithms", "Data Structures"],
    features: [
      "Interactive sorting visualizer: Bubble, Merge, Quick, and Heap Sort",
      "Pathfinding visualizer on 2D grid: Dijkstra & Breadth-First Search",
      "Adjustable execution speed, array sizes, and step-through debugger",
      "Time & space complexity breakdown for each active algorithm"
    ],
    liveDemo: "https://github.com/ujjwalbajpai916-creator",
    github: "https://github.com/ujjwalbajpai916-creator",
    featured: false,
    accent: "from-amber-500 to-orange-500",
  }
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Institute of Technology and Management (ITM), Gwalior",
    duration: "2024 – 2028",
    status: "Currently Pursuing (Expected Graduation: 2028)",
    description: "Rigorous curriculum encompassing Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks.",
    highlights: [
      "Core focus on Java Enterprise Stack & Software Engineering Methodologies",
      "Active participant in technical coding symposiums & open-source events",
      "Strong foundation in algorithmic complexity and system design"
    ],
    badge: "Undergraduate Program"
  },
  {
    degree: "Senior Secondary Education (Class XII)",
    institution: "Central Board of Secondary Education (CBSE)",
    duration: "2022 – 2024",
    status: "Completed with Distinction",
    description: "Majored in Physics, Chemistry, and Mathematics with Computer Science. Developed foundational programming knowledge in C++ and Python.",
    highlights: [
      "High academic standing in STEM disciplines",
      "Formed strong foundations in analytical mathematics and logic building"
    ],
    badge: "Higher Secondary"
  }
];

export const certificationsData = [
  {
    title: "Java Full Stack Development",
    issuer: "Industry Credential",
    date: "2024",
    credentialId: "JFS-91684-2024",
    skills: ["Java", "Spring Boot", "React.js", "REST APIs"],
    link: "https://github.com/ujjwalbajpai916-creator"
  },
  {
    title: "HackerRank Problem Solving & Java",
    issuer: "HackerRank",
    date: "2024",
    credentialId: "HR-JAVA-GOLD",
    skills: ["Data Structures", "Java OOP", "Algorithms"],
    link: "https://www.hackerrank.com"
  },
  {
    title: "Full Stack Web Development & Modern React",
    issuer: "Tech Academy Credential",
    date: "2024",
    credentialId: "REACT-DEV-440",
    skills: ["React.js", "Tailwind CSS", "JavaScript ES6+", "Node.js"],
    link: "https://github.com/ujjwalbajpai916-creator"
  },
  {
    title: "Relational Database Design & MySQL",
    issuer: "Database Consortium",
    date: "2024",
    credentialId: "SQL-DB-881",
    skills: ["MySQL", "Schema Normalization", "Query Optimization"],
    link: "https://github.com/ujjwalbajpai916-creator"
  }
];

export const journeyMilestones = [
  {
    phase: "01",
    title: "Programming Fundamentals & Logic",
    period: "Foundational Phase",
    description: "Embarked on the coding journey with C++ and Java. Mastered core algorithmic logic, loops, memory concepts, and foundational Object-Oriented Programming (OOP) principles.",
    skillsAcquired: ["C++", "Java Basics", "OOP Principles", "Control Structures"],
    status: "Completed",
    icon: "BookOpen"
  },
  {
    phase: "02",
    title: "Frontend Engineering & Modern UI",
    period: "Interactive Development",
    description: "Expanded into web technologies. Built responsive interfaces using semantic HTML5, modern CSS3, responsive Tailwind CSS layouts, and modern ES6+ JavaScript.",
    skillsAcquired: ["HTML5", "CSS3", "JavaScript ES6+", "Tailwind CSS", "DOM Manipulation"],
    status: "Completed",
    icon: "Layout"
  },
  {
    phase: "03",
    title: "Backend Development & Server Logic",
    period: "Server-Side Architecture",
    description: "Dove deep into backend architectures. Engineered robust RESTful APIs, handled routing and middleware with Node.js & Express, and built enterprise microservices with Java Spring Boot.",
    skillsAcquired: ["Spring Boot", "Node.js", "Express.js", "REST APIs", "MVC Pattern"],
    status: "Completed",
    icon: "Server"
  },
  {
    phase: "04",
    title: "Full Stack Integration & Production Deployments",
    period: "End-to-End Application Engineering",
    description: "Integrated frontend client single-page apps with persistent databases (MySQL & MongoDB). Delivered production systems like AirFlow Airline Management System on Render cloud.",
    skillsAcquired: ["Full Stack Architecture", "MySQL", "MongoDB", "Render Cloud", "Git CI/CD"],
    status: "Active & Expanding",
    icon: "Layers"
  },
  {
    phase: "05",
    title: "DSA Mastery & AI/ML Exploration",
    period: "Algorithmic Growth & Emerging Tech",
    description: "Consistent problem solving on Data Structures & Algorithms (Trees, Graphs, Dynamic Programming). Exploring machine learning primitives and AI-assisted workflows in modern software engineering.",
    skillsAcquired: ["Advanced DSA", "LeetCode Solutions", "Python for AI", "Machine Learning Intro"],
    status: "In Progress",
    icon: "Cpu"
  },
  {
    phase: "06",
    title: "Industry Readiness & Career Launch",
    period: "2025 – 2028 Horizon",
    description: "Preparing for high-impact software engineering roles and top-tier tech opportunities. Designing distributed systems, contributing to open-source, and building mission-critical platforms.",
    skillsAcquired: ["Distributed Systems", "Cloud Native", "System Design", "Engineering Excellence"],
    status: "Future Horizon",
    icon: "Compass"
  }
];
