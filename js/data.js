// ─────────────────────────────────────────────────────────────────────────────
// data.js — All resource data for OpenStudentStack
// To add a new resource, follow the same object format below and submit a PR!
//
// Schema:
// {
//   title: "Resource Name",
//   desc:  "One or two sentence description.",
//   cat:   "coding" | "ai" | "ece" | "design" | "tools" | "internship" | "hackathon",
//   link:  "https://...",
//   badge: "Short label e.g. Free, Beginner, India"
// }
// ─────────────────────────────────────────────────────────────────────────────

const resources = [

  // ── CODING ────────────────────────────────────────────────────────────────
  {
    title: "The Odin Project",
    desc: "Full-stack web dev curriculum, completely free and open source. From HTML basics to React and Node.",
    cat: "coding",
    link: "https://www.theodinproject.com",
    badge: "Interactive"
  },
  {
    title: "freeCodeCamp",
    desc: "Learn to code for free. Earn certifications in web dev, data viz, machine learning and more.",
    cat: "coding",
    link: "https://www.freecodecamp.org",
    badge: "Certifications"
  },
  {
    title: "CS50 by Harvard",
    desc: "Harvard's legendary intro to computer science. Free on edX. Covers C, Python, SQL, web and more.",
    cat: "coding",
    link: "https://cs50.harvard.edu",
    badge: "Top Rated"
  },
  {
    title: "Exercism",
    desc: "Practice coding in 60+ languages with mentorship from real humans. 100% free.",
    cat: "coding",
    link: "https://exercism.org",
    badge: "Mentored"
  },
  {
    title: "Codecademy (Free)",
    desc: "Interactive coding lessons for beginners in Python, JavaScript, SQL and more.",
    cat: "coding",
    link: "https://www.codecademy.com",
    badge: "Beginner"
  },
  {
    title: "LeetCode Free Tier",
    desc: "Practice DSA problems and prepare for coding interviews. Free access to 2000+ problems.",
    cat: "coding",
    link: "https://leetcode.com",
    badge: "DSA"
  },

  // ── AI / ML ───────────────────────────────────────────────────────────────
  {
    title: "fast.ai",
    desc: "Practical deep learning for coders. Top-down, hands-on approach to ML. Completely free.",
    cat: "ai",
    link: "https://www.fast.ai",
    badge: "Practical"
  },
  {
    title: "Kaggle Learn",
    desc: "Free micro-courses in Python, ML, deep learning, NLP and more. Includes datasets to practice.",
    cat: "ai",
    link: "https://www.kaggle.com/learn",
    badge: "Datasets"
  },
  {
    title: "Google ML Crash Course",
    desc: "Google's free machine learning course with TensorFlow APIs. Great for beginners.",
    cat: "ai",
    link: "https://developers.google.com/machine-learning/crash-course",
    badge: "Google"
  },
  {
    title: "Andrej Karpathy's NN Course",
    desc: "Build neural networks from scratch in Python. Zero to hero series — brilliant and free.",
    cat: "ai",
    link: "https://karpathy.ai/zero-to-hero.html",
    badge: "From Scratch"
  },

  // ── ECE ───────────────────────────────────────────────────────────────────
  {
    title: "NPTEL ECE Courses",
    desc: "High-quality ECE lectures from IIT professors covering circuits, signals, VLSI and embedded systems.",
    cat: "ece",
    link: "https://nptel.ac.in",
    badge: "IIT Faculty"
  },
  {
    title: "MIT OpenCourseWare — EE",
    desc: "Full MIT electrical engineering course materials: lectures, problem sets, exams — all free.",
    cat: "ece",
    link: "https://ocw.mit.edu/courses/electrical-engineering-and-computer-science",
    badge: "MIT"
  },
  {
    title: "Nand2Tetris",
    desc: "Build a computer from first principles — logic gates all the way to an OS. Legendary course.",
    cat: "ece",
    link: "https://www.nand2tetris.org",
    badge: "Hardware"
  },
  {
    title: "All About Circuits",
    desc: "Free textbooks and community for electronics engineers. Covers AC/DC, semiconductors and more.",
    cat: "ece",
    link: "https://www.allaboutcircuits.com",
    badge: "Textbooks"
  },

  // ── DESIGN ────────────────────────────────────────────────────────────────
  {
    title: "Figma Education",
    desc: "Free Figma Pro for students and educators. Industry-standard UI design and prototyping tool.",
    cat: "design",
    link: "https://www.figma.com/education",
    badge: "Free Pro"
  },
  {
    title: "Refactoring UI",
    desc: "Practical UI design tips from the creators of Tailwind CSS. Free articles and tips available.",
    cat: "design",
    link: "https://www.refactoringui.com",
    badge: "UI Tips"
  },
  {
    title: "Google Fonts",
    desc: "1000+ free open-source fonts ready for web and print projects. No attribution required.",
    cat: "design",
    link: "https://fonts.google.com",
    badge: "Open Source"
  },
  {
    title: "Dribbble (Browse Free)",
    desc: "Browse design inspiration for free. UI, mobile, branding, illustration and more.",
    cat: "design",
    link: "https://dribbble.com",
    badge: "Inspiration"
  },

  // ── TOOLS ─────────────────────────────────────────────────────────────────
  {
    title: "GitHub Student Pack",
    desc: "100+ free developer tools for verified students. GitHub Pro, domains, cloud credits and more.",
    cat: "tools",
    link: "https://education.github.com/pack",
    badge: "100+ Tools"
  },
  {
    title: "VS Code",
    desc: "Free, open-source code editor by Microsoft. Extensions for every language and framework.",
    cat: "tools",
    link: "https://code.visualstudio.com",
    badge: "Editor"
  },
  {
    title: "Vercel (Hobby)",
    desc: "Deploy frontend projects for free. Instant SSL, global CDN, automatic GitHub deploys.",
    cat: "tools",
    link: "https://vercel.com",
    badge: "Hosting"
  },
  {
    title: "Supabase (Free Tier)",
    desc: "Open source Firebase alternative. Postgres DB, auth, storage — free tier for projects.",
    cat: "tools",
    link: "https://supabase.com",
    badge: "Database"
  },
  {
    title: "Railway (Starter)",
    desc: "Deploy full-stack apps, databases, and cron jobs. Free starter tier for student projects.",
    cat: "tools",
    link: "https://railway.app",
    badge: "Cloud"
  },
  {
    title: "Postman (Free)",
    desc: "API testing and development. Free for individuals. Essential tool for backend developers.",
    cat: "tools",
    link: "https://www.postman.com",
    badge: "API"
  },

  // ── INTERNSHIPS ───────────────────────────────────────────────────────────
  {
    title: "LinkedIn Jobs",
    desc: "Filter by 'internship' to find thousands of opportunities. Many companies also accept cold DMs.",
    cat: "internship",
    link: "https://www.linkedin.com/jobs",
    badge: "Popular"
  },
  {
    title: "Internshala",
    desc: "India's largest internship portal. Filter by field, stipend, duration, and work-from-home.",
    cat: "internship",
    link: "https://internshala.com",
    badge: "India"
  },
  {
    title: "AngelList / Wellfound",
    desc: "Startup internships and jobs. Many remote roles. Apply directly to founders.",
    cat: "internship",
    link: "https://wellfound.com",
    badge: "Startups"
  },
  {
    title: "GitHub Externship",
    desc: "Virtual externship programs run by GitHub for students in tech. Check their site for cycles.",
    cat: "internship",
    link: "https://github.com",
    badge: "GitHub"
  },
  {
    title: "Google STEP Internship",
    desc: "Google's internship for first and second-year CS students from underrepresented groups.",
    cat: "internship",
    link: "https://buildyourfuture.withgoogle.com/programs/step",
    badge: "Google"
  },

  // ── HACKATHONS ────────────────────────────────────────────────────────────
  {
    title: "MLH (Major League Hacking)",
    desc: "World's largest hackathon league. 200+ official hackathons per year globally. Free to attend.",
    cat: "hackathon",
    link: "https://mlh.io",
    badge: "Global"
  },
  {
    title: "Devfolio",
    desc: "India's leading hackathon platform. Find and apply to 500+ hackathons easily.",
    cat: "hackathon",
    link: "https://devfolio.co",
    badge: "India"
  },
  {
    title: "Devpost",
    desc: "Discover hackathons worldwide. Many virtual and cash-prize hackathons for students.",
    cat: "hackathon",
    link: "https://devpost.com",
    badge: "Prizes"
  },
  {
    title: "Smart India Hackathon",
    desc: "Government of India's flagship hackathon. Open to all Indian college students annually.",
    cat: "hackathon",
    link: "https://sih.gov.in",
    badge: "Govt. India"
  },

];