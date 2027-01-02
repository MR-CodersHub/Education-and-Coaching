/* ============================================================================
   ANTIXOR ACADEMY — SEEDED DEMO DATA LAYER
   Phase 2: Homepage (shared across all 14 public pages & Admin Dashboard)
   Persists to LocalStorage via AX.storage for frontend demonstration CRUD.
   ============================================================================ */

(function (window) {
  "use strict";

  const AX = (window.AX = window.AX || {});

  const SEED_COURSES = [
    {
      id: "crs_cs_it",
      title: "Computer Science & IT",
      category: "Undergraduate",
      difficulty: "Beginner",
      level: "B.Sc. / B.Tech · 4 Years",
      duration: "4 Years",
      fee: "$2,800 / yr",
      seats: 120,
      status: "Open",
      featured: true,
      icon: "bi-cpu",
      image: "assets/img/course-coding-dark.jpg",
      eligibility: "High school completion (10+2) with Mathematics & minimum 60% aggregate.",
      summary: "Build innovative software, AI systems, and cloud solutions for a connected world.",
      syllabus: ["Programming Foundations, Data Structures & Algorithms", "Operating Systems, Databases & Cloud Architecture", "Applied AI, Cybersecurity & Industry Capstone Studio"],
      outcomes: ["Full-stack software & cloud engineering readiness", "Portfolio of 4+ deployed real-world projects", "Direct campus placement interviews with tech recruiters"]
    },
    {
      id: "crs_business",
      title: "Business Administration",
      category: "Undergraduate",
      difficulty: "Beginner",
      level: "BBA · 3 Years",
      duration: "3 Years",
      fee: "$2,400 / yr",
      seats: 90,
      status: "Open",
      featured: true,
      icon: "bi-briefcase",
      image: "assets/img/course-business.jpg",
      eligibility: "High school completion (10+2) in any stream with minimum 55% aggregate.",
      summary: "Develop strategic leadership, financial literacy, and modern business acumen.",
      syllabus: ["Financial Accounting, Economics & Quantitative Methods", "Marketing Analytics, Operations & People Leadership", "Corporate Strategy Simulation & Entrepreneurship Lab"],
      outcomes: ["Executive communication and data-backed decision making", "Real startup and case-study consulting experience", "Prepared for corporate roles or MBA progression"]
    },
    {
      id: "crs_engineering",
      title: "Engineering & Robotics",
      category: "Postgraduate",
      difficulty: "Advanced",
      level: "M.Tech · 2 Years",
      duration: "2 Years",
      fee: "$3,200 / yr",
      seats: 60,
      status: "Open",
      featured: true,
      icon: "bi-gear-wide-connected",
      image: "assets/img/program-engineering.jpg",
      eligibility: "B.E. / B.Tech in Mechanical, ECE, EEE, or CS with minimum 60% score.",
      summary: "Turn practical ideas into real-world hardware, automation, and sustainable systems.",
      syllabus: ["Embedded Control Systems, Sensors & Actuators", "Autonomous Kinematics, CAD & ROS Simulation", "Smart Manufacturing Prototype & Research Thesis"],
      outcomes: ["End-to-end hardware prototyping & PLC automation skills", "Published applied robotics capstone showcase", "Career pathways in automotive, IoT, and R&D labs"]
    },
    {
      id: "crs_arts_design",
      title: "Arts & Digital Design",
      category: "Diploma & Certificate",
      difficulty: "Beginner",
      level: "Diploma · 1 Year",
      duration: "1 Year",
      fee: "$1,450",
      seats: 50,
      status: "Open",
      featured: true,
      icon: "bi-palette",
      image: "assets/img/course-arts-studio.jpg",
      eligibility: "Open to 10+2 graduates, creatives, and career switchers. No coding required.",
      summary: "Express visual creativity, sharpen UI craft, and build a studio-ready portfolio.",
      syllabus: ["Typography, Color Theory & Visual Storytelling", "UI/UX Design Systems, Prototyping & Accessibility", "Brand Identity Sprint & Live Client Critique"],
      outcomes: ["Publishable 3-case-study digital design portfolio", "Fluency in modern layout, wireframe, and prototyping tools", "Readiness for UI, product, and visual media teams"]
    },
    {
      id: "crs_health_sci",
      title: "Health & Life Sciences",
      category: "Postgraduate",
      difficulty: "Advanced",
      level: "M.Sc. · 2 Years",
      duration: "2 Years",
      fee: "$3,050 / yr",
      seats: 45,
      status: "Open",
      featured: true,
      icon: "bi-heart-pulse",
      image: "assets/img/program-health.jpg",
      eligibility: "B.Sc. in Biology, Biotechnology, Biochemistry, or Life Sciences (60%+).",
      summary: "Advance clinical research, biotechnology fundamentals, and community healthcare.",
      syllabus: ["Molecular Diagnostics, Genomics & Bio-Ethics", "Clinical Trial Design & Biostatistics Analysis", "Wet-Lab Research Practicum & Healthcare Capstone"],
      outcomes: ["Certified bench-lab and clinical documentation discipline", "Prepared for biotech, pharma, and research fellowships", "Mentored academic publication opportunities"]
    },
    {
      id: "crs_social_sci",
      title: "Social Sciences & Policy",
      category: "Online Learning",
      difficulty: "Intermediate",
      level: "Certificate · 6 Months",
      duration: "6 Months",
      fee: "$890",
      seats: 150,
      status: "Open",
      featured: true,
      icon: "bi-globe2",
      image: "assets/img/course-social-books.jpg",
      eligibility: "Undergraduate students, graduates, or public-sector aspirants.",
      summary: "Understand people, global governance, economics, and sustainable social change.",
      syllabus: ["Public Policy Analysis & Global Governance Models", "Applied Development Economics & Field Surveys", "Sustainability Briefs & Stakeholder Writing"],
      outcomes: ["Structured policy memo and research synthesis capability", "Cross-disciplinary lens for NGO, media, and civil exams", "Live faculty critique on applied impact reports"]
    },
    {
      id: "crs_data_ai",
      title: "Applied Data Science & AI",
      category: "Postgraduate",
      difficulty: "Advanced",
      level: "PG Diploma · 1 Year",
      duration: "1 Year",
      fee: "$2,100",
      seats: 60,
      status: "Open",
      featured: false,
      icon: "bi-bar-chart-line",
      image: "assets/img/course-cs-web.jpg",
      eligibility: "Bachelor's degree in STEM, Commerce, or Economics with basic math skills.",
      summary: "Master Python analytics, machine learning pipelines, and responsible deployment.",
      syllabus: ["Python Analytics, SQL & Statistical Inference", "Supervised ML, Deep Learning & Evaluation Metrics", "MLOps Deployment, BI Dashboards & AI Ethics"],
      outcomes: ["Production-ready ML & analytics portfolio on real datasets", "Executive storytelling with dashboard visualizations", "Dedicated mock interviews for data analyst & ML roles"]
    },
    {
      id: "crs_cloud_web",
      title: "Full-Stack Web Engineering",
      category: "Online Learning",
      difficulty: "Intermediate",
      level: "Live Cohort · 24 Weeks",
      duration: "24 Weeks",
      fee: "$760",
      seats: 80,
      status: "Open",
      featured: false,
      icon: "bi-code-slash",
      image: "assets/img/course-dev-desk.jpg",
      eligibility: "Basic HTML/CSS familiarity recommended; laptop & reliable internet required.",
      summary: "Project-driven frontend, backend API, and cloud hosting training with mentors.",
      syllabus: ["Responsive UI Architecture & Modern JavaScript", "REST APIs, Relational Databases & Auth Security", "CI/CD Pipelines, Testing & Cloud Deployment"],
      outcomes: ["Ship 3 full-stack production web apps on GitHub", "Master debugging, performance tuning, and teamwork", "Interview prep for junior & mid-level developer roles"]
    },
    {
      id: "crs_neet_coach",
      title: "Medical Entrance Coaching",
      category: "Diploma & Certificate",
      difficulty: "Intermediate",
      level: "Intensive Batch · 1 Year",
      duration: "1 Year",
      fee: "$1,350",
      seats: 100,
      status: "Open",
      featured: false,
      icon: "bi-clipboard2-pulse",
      image: "assets/img/course-science-lab.jpg",
      eligibility: "Class 11, Class 12, or repeaters aiming for national medical entrance exams.",
      summary: "Structured biology, chemistry, and physics mastery with weekly mock test reviews.",
      syllabus: ["NCERT Line-by-Line Biology & High-Yield Diagrams", "Organic, Inorganic & Physical Chemistry Drills", "Physics Numericals & Full Timed Mock Test Series"],
      outcomes: ["Accurate speed-to-precision exam temperament", "Bi-weekly score diagnostics and error-log mentoring", "Consistent parent progress briefs and doubt clinics"]
    },
    {
      id: "crs_jee_coach",
      title: "Engineering Entrance Coaching",
      category: "Diploma & Certificate",
      difficulty: "Intermediate",
      level: "Foundation · 1–2 Years",
      duration: "1–2 Years",
      fee: "$1,400",
      seats: 100,
      status: "Open",
      featured: false,
      icon: "bi-calculator",
      image: "assets/img/course-jee-study.jpg",
      eligibility: "Class 10–12 students pursuing top engineering entrance ranks.",
      summary: "Problem-solving labs, Olympiad prep, and 1-on-1 faculty doubt-clearing clinics.",
      syllabus: ["Calculus, Algebra, Vectors & Coordinate Mastery", "Mechanics, Electromagnetism & Modern Physics Labs", "Multi-Concept Problem Sets & CBT Mock Simulations"],
      outcomes: ["Deep analytical stamina for JEE Main & Advanced patterns", "Daily mentor doubt-desk support without backlog", "Scholarship readiness for Olympiad & top NIT/IIT tracks"]
    },
    {
      id: "crs_finance_cert",
      title: "Financial Analytics & Fintech",
      category: "Online Learning",
      difficulty: "Intermediate",
      level: "Certificate · 16 Weeks",
      duration: "16 Weeks",
      fee: "$680",
      seats: 70,
      status: "Open",
      featured: false,
      icon: "bi-graph-up-arrow",
      image: "assets/img/course-finance.jpg",
      eligibility: "Commerce, economics, business students, or early-career professionals.",
      summary: "Build Excel modeling, risk evaluation, and digital banking competency.",
      syllabus: ["Financial Statement Modeling & Valuation Basics", "Credit Risk Analytics & Fintech Payments Stack", "Live Portfolio Risk Case Study & Visualization"],
      outcomes: ["Job-ready spreadsheet & financial dashboard skills", "Understanding of digital lending, UPI & compliance", "Verified Antixor Finance micro-credential"]
    },
    {
      id: "crs_ielts_prep",
      title: "IELTS & Communication Mastery",
      category: "Online Learning",
      difficulty: "Beginner",
      level: "Coaching · 10 Weeks",
      duration: "10 Weeks",
      fee: "$420",
      seats: 50,
      status: "Waitlist",
      featured: false,
      icon: "bi-chat-square-text",
      image: "assets/img/course-ielts-notes.jpg",
      eligibility: "Open to all students and working applicants targeting Band 7.0+.",
      summary: "Speaking clinics, academic essay feedback, and timed full-length band simulations.",
      syllabus: ["Listening & Reading Speed-Annotation Strategies", "Task 1 & Task 2 Essay Structure with Line Edits", "1-on-1 Speaking Interviews & Pronunciation Lab"],
      outcomes: ["Target-band confidence across all four exam modules", "Personalized weekly writing rubrics from trainers", "Real computer-delivered mock test readiness"]
    }
  ];

  const SEED_PROGRAMMES = [
    { id: "prg_bsc_cs",  name: "B.Sc. Computer Science",       department: "Computing & AI",  level: "Undergraduate", duration: "3 Years", semesters: 6, credits: "120 Credits", schedule: "Mon – Fri · 9:00 AM – 2:30 PM", eligibility: "10+2 with Mathematics (60%+)",           intake: "August 2026",    fee: "$2,600 / yr", status: "Active" },
    { id: "prg_btech",   name: "B.Tech Robotics & Systems",    department: "Engineering",     level: "Undergraduate", duration: "4 Years", semesters: 8, credits: "160 Credits", schedule: "Mon – Fri · 8:45 AM – 3:30 PM", eligibility: "10+2 Physics, Chem & Math (65%+)",       intake: "August 2026",    fee: "$3,400 / yr", status: "Active" },
    { id: "prg_bba",     name: "BBA Leadership & Strategy",    department: "Business School", level: "Undergraduate", duration: "3 Years", semesters: 6, credits: "118 Credits", schedule: "Mon – Fri · 9:30 AM – 2:15 PM", eligibility: "10+2 in any discipline (55%+)",          intake: "August 2026",    fee: "$2,400 / yr", status: "Active" },
    { id: "prg_msc_ai",  name: "M.Sc. Data Science & AI",      department: "Computing & AI",  level: "Postgraduate",  duration: "2 Years", semesters: 4, credits: "84 Credits",  schedule: "Mon – Fri · 10:00 AM – 4:00 PM",eligibility: "Bachelor's in STEM/CS/Stats (60%+)",     intake: "September 2026", fee: "$3,500 / yr", status: "Active" },
    { id: "prg_mba",     name: "MBA Global Management",        department: "Business School", level: "Postgraduate",  duration: "2 Years", semesters: 4, credits: "90 Credits",  schedule: "Mon – Sat · Hybrid Executive",  eligibility: "Any Bachelor's + Interview (55%+)",      intake: "September 2026", fee: "$3,900 / yr", status: "Active" },
    { id: "prg_msc_bio", name: "M.Sc. Biotechnology Research", department: "Life Sciences",   level: "Postgraduate",  duration: "2 Years", semesters: 4, credits: "86 Credits",  schedule: "Mon – Fri · 9:00 AM – 3:45 PM", eligibility: "B.Sc. Life Sciences/Bio (60%+)",         intake: "September 2026", fee: "$3,100 / yr", status: "Active" }
  ];

  const SEED_FACULTY = [
    { id: "fac_01", name: "Dr. Arvind Krishnan", role: "Dean of Computing & AI",       department: "Computing & AI",  experience: "16 Years", qualification: "Ph.D., Computer Science",  image: "assets/img/avatar-2.jpg",  bio: "Leads applied AI curriculum, industry capstone studios, and research mentorship.", approach: "Project-first learning pairing algorithm theory with weekly code reviews.", achievements: "Published 28 peer-reviewed papers and mentored 140+ engineering capstones.", mentorship: "Holds weekly AI office hours and thesis planning clinics." },
    { id: "fac_02", name: "Dr. Meera Raghavan",  role: "Professor of Management",      department: "Business School", experience: "14 Years", qualification: "Ph.D., Strategic Finance", image: "assets/img/avatar-3.jpg",  bio: "Advises future entrepreneurs and corporate strategy cohorts across Asia.", approach: "Harvard-style live case debates grounded in emerging market data.", achievements: "Awarded Best Case Educator (2024) and advisor to 9 student startups.", mentorship: "Guides pitch-deck labs and MBA placement mock interviews." },
    { id: "fac_03", name: "Prof. Daniel Joseph", role: "Head of Engineering Labs",     department: "Engineering",     experience: "12 Years", qualification: "M.Tech, Robotics Systems", image: "assets/img/faculty-1.jpg", bio: "Designs hands-on prototyping workshops and national robotics competitions.", approach: "Build-test-iterate studio cycles in fully equipped lab benches.", achievements: "Coached 4 national robotics finalist teams between 2022 and 2026.", mentorship: "Supervises open maker-lab hours every Tuesday and Thursday." },
    { id: "fac_04", name: "Dr. Priya Natarajan", role: "Director, Coaching Division",  department: "Coaching",        experience: "15 Years", qualification: "Ph.D., Applied Physics",   image: "assets/img/faculty-4.jpg", bio: "Mentored over 2,400 top-rankers across competitive entrance examinations.", approach: "Diagnostic mock analytics paired with calm, structured revision sprints.", achievements: "Guided 140+ top-100 national entrance ranks over the past decade.", mentorship: "Conducts 1-on-1 study plan resets and parent progress briefs." },
    { id: "fac_05", name: "Prof. Kavya Menon",   role: "Senior Design & Media Mentor", department: "Arts & Design",   experience: "10 Years", qualification: "M.Des, Visual Systems",    image: "assets/img/faculty-6.jpg", bio: "Guides UI design portfolios, visual storytelling, and studio critiques.", approach: "Iterative critique circles replicating real product design agencies.", achievements: "Led student cohorts winning international UX and sustainability awards.", mentorship: "Offers bi-weekly portfolio line reviews before internship season." },
    { id: "fac_06", name: "Dr. Siddharth Rao",   role: "Chair, Life & Health Sciences",department: "Life Sciences",   experience: "13 Years", qualification: "Ph.D., Molecular Biology", image: "assets/img/faculty-5.jpg", bio: "Directs wet-lab fellowships and clinical research ethics seminars.", approach: "Inquiry-driven lab experimentation with rigorous scientific documentation.", achievements: "PI on 3 community biotech grants supporting undergraduate fellows.", mentorship: "Advises postgraduate research fellowships and conference abstracts." }
  ];

  const SEED_EVENTS = [
    {
      id: "evt_01",
      title: "Career Fair 2026",
      day: "22",
      month: "JUN",
      date: "2026-06-22",
      time: "9:00 AM – 4:00 PM",
      venue: "Campus Courtyard",
      category: "Career",
      status: "Upcoming",
      image: "assets/img/event-career-fair.jpg",
      summary: "Meet 45+ global recruiters, alumni founders, and hiring engineers on campus."
    },
    {
      id: "evt_02",
      title: "Tech & Innovation Workshop",
      day: "28",
      month: "JUN",
      date: "2026-06-28",
      time: "10:00 AM – 3:00 PM",
      venue: "Workshop Lab 2",
      category: "Workshop",
      status: "Upcoming",
      image: "assets/img/event-speaker.jpg",
      summary: "Hands-on AI prototyping and cloud architecture sprint guided by senior faculty."
    },
    {
      id: "evt_03",
      title: "International Student Meet-up",
      day: "05",
      month: "JUL",
      date: "2026-07-05",
      time: "2:00 PM – 5:00 PM",
      venue: "Atrium Hall",
      category: "Community",
      status: "Upcoming",
      image: "assets/img/event-meetup.jpg",
      summary: "Cultural exchange, peer mentorship circles, and global scholarship Q&A."
    },
    {
      id: "evt_04",
      title: "National Mock Exam Bootcamp",
      day: "14",
      month: "JUL",
      date: "2026-07-14",
      time: "8:30 AM – 1:30 PM",
      venue: "Auditorium B",
      category: "Coaching",
      status: "Upcoming",
      image: "assets/img/event-bootcamp.jpg",
      summary: "Full-length timed exam simulation with same-day mentor score diagnostics."
    },
    {
      id: "evt_05",
      title: "Campus Open House & Tour",
      day: "25",
      month: "JUL",
      date: "2026-07-25",
      time: "9:30 AM – 2:00 PM",
      venue: "Main Gate Lobby",
      category: "Admissions",
      status: "Upcoming",
      image: "assets/img/event-open-house.jpg",
      summary: "Explore labs, smart classrooms, library spaces, and speak with admissions."
    },
    {
      id: "evt_06",
      title: "Design Portfolio Critique Day",
      day: "08",
      month: "AUG",
      date: "2026-08-08",
      time: "11:00 AM – 4:00 PM",
      venue: "Creative Studio",
      category: "Workshop",
      status: "Upcoming",
      image: "assets/img/event-portfolio.jpg",
      summary: "Receive individualized feedback on digital design projects from studio leads."
    }
  ];

  const SEED_TESTIMONIALS = [
    {
      id: "tst_01",
      name: "Aishwarya Rahman",
      role: "Computer Science · Class of 2026",
      category: "Students",
      rating: 5,
      featured: true,
      avatar: "assets/img/tst-avatar-1.jpg",
      quote: "Antixor Academy gave me the confidence and practical skills to achieve my dream career. The mentorship from faculty and peers is unmatched."
    },
    {
      id: "tst_02",
      name: "Rafiul Islam",
      role: "Business Administration · Class of 2025",
      category: "Alumni",
      rating: 5,
      featured: true,
      avatar: "assets/img/tst-avatar-2.jpg",
      quote: "The hands-on learning approach and modern facilities made all the difference in my academic journey. I am proud to be an Antixor graduate."
    },
    {
      id: "tst_03",
      name: "Nusrat Jahan",
      role: "Engineering & Coaching · Class of 2026",
      category: "Coaching",
      rating: 5,
      featured: true,
      avatar: "assets/img/tst-avatar-3.jpg",
      quote: "The global exposure and focused exam coaching helped me grow both academically and personally into a confident problem solver."
    },
    {
      id: "tst_04",
      name: "Karthik Sundaram",
      role: "Data Science PG Diploma · 2025",
      category: "Alumni",
      rating: 5,
      featured: true,
      avatar: "assets/img/tst-avatar-4.jpg",
      quote: "Weekly capstone reviews and real datasets prepared me seamlessly for my analytics role within four weeks of graduation."
    },
    {
      id: "tst_05",
      name: "Divya Krishnan",
      role: "Parent of Foundation Scholar",
      category: "Parents",
      rating: 5,
      featured: true,
      avatar: "assets/img/tst-avatar-5.jpg",
      quote: "Transparent progress updates, caring mentors, and a calm green campus make Antixor Academy a wonderful environment for young learners."
    },
    {
      id: "tst_06",
      name: "Sneha Iyer",
      role: "Arts & Digital Design · Class of 2026",
      category: "Students",
      rating: 5,
      featured: true,
      avatar: "assets/img/tst-avatar-6.jpg",
      quote: "Every studio critique pushed my craft higher. The faculty genuinely invest time into helping you discover your unique direction."
    }
  ];

  const SEED_ACHIEVEMENTS = [
    { id: "ach_01", student: "Rohan Deshmukh",  title: "All-India Top 25 Engineering Rank",     category: "Ranks",       year: "2026", highlight: "AIR 18" },
    { id: "ach_02", student: "Meghna Pillai",   title: "Global AI Youth Hackathon Winner",      category: "Awards",      year: "2026", highlight: "1st Place" },
    { id: "ach_03", student: "Harish Kumar",    title: "International Merit Research Fellowship", category: "Scholarships",year: "2025", highlight: "$18,000 Grant" },
    { id: "ach_04", student: "Farah Siddiqui",  title: "Campus Software Engineering Placement", category: "Placements",  year: "2026", highlight: "Top Package" },
    { id: "ach_05", student: "Nikhil Varma",    title: "National Medical Entrance Scholar",     category: "Ranks",       year: "2025", highlight: "99.8%ile" },
    { id: "ach_06", student: "Anjali Thomas",   title: "Sustainable Architecture Design Prize", category: "Awards",      year: "2026", highlight: "Gold Honor" }
  ];

  const SEED_ADMISSIONS = [
    { id: "adm_1001", applicant: "Kavin Raj",       email: "kavin.raj@example.com",     phone: "+91 98401 11220", programme: "Computer Science & IT",      intake: "Aug 2026", status: "Approved",    submitted: "2026-06-02" },
    { id: "adm_1002", applicant: "Shruti Menon",    email: "shruti.m@example.com",      phone: "+91 98402 44810", programme: "Business Administration",    intake: "Aug 2026", status: "Under Review",submitted: "2026-06-06" },
    { id: "adm_1003", applicant: "Aditya Verma",    email: "aditya.v@example.com",      phone: "+91 98403 66301", programme: "Engineering Entrance Coaching",intake: "Jul 2026", status: "Approved",  submitted: "2026-06-09" },
    { id: "adm_1004", applicant: "Lakshmi Priya",   email: "lakshmi.p@example.com",     phone: "+91 98404 99812", programme: "Health & Life Sciences",     intake: "Sep 2026", status: "Waitlisted",  submitted: "2026-06-11" },
    { id: "adm_1005", applicant: "Zaid Ahmed",      email: "zaid.ahmed@example.com",    phone: "+91 98405 71024", programme: "Applied Data Science & AI",  intake: "Sep 2026", status: "Pending",     submitted: "2026-06-14" }
  ];

  const SEED_ENQUIRIES = [
    { id: "enq_201", name: "Deepak Kumar",   email: "deepak.k@example.com",   subject: "Scholarship Eligibility",     message: "Would like details on merit waivers for B.Sc. Computer Science.",   status: "New",       date: "2026-06-12" },
    { id: "enq_202", name: "Revathi S.",     email: "revathi.s@example.com",  subject: "Hostel & Campus Facilities",  message: "Are single-occupancy rooms available for postgraduate entrants?",    status: "Responded", date: "2026-06-11" },
    { id: "enq_203", name: "Imran Khan",     email: "imran.k@example.com",    subject: "Weekend Coaching Schedule",   message: "Do you offer evening or weekend batches for working learners?",     status: "New",       date: "2026-06-10" },
    { id: "enq_204", name: "Nandini Bose",   email: "nandini.b@example.com",  subject: "Campus Tour Booking",         message: "Requesting a guided visit next Friday morning with my parents.",    status: "Scheduled", date: "2026-06-08" },
    { id: "enq_205", name: "Surya Prakash",  email: "surya.p@example.com",    subject: "IELTS Coaching Fee Structure",message: "Please share installment options for the 10-week IELTS batch.",     status: "Closed",    date: "2026-06-05" }
  ];

  const SEED_CONTENT = {
    heroEyebrow: "Learn · Grow · Build Your Future",
    heroTitlePrefix: "Your Dream Education Starts",
    heroTitleHighlight: "Here",
    heroSubtitle: "Antixor Academy provides world-class education, structured coaching classes, modern learning environments, and a supportive community to help you achieve your goals.",
    heroScript: "More Than Just Education",
    aboutEyebrow: "About Antixor Academy",
    aboutHeading: "A Place to Learn, Grow and Belong",
    aboutBody: "At Antixor Academy, we believe education is more than a degree — it is a journey of discovery, discipline, and purpose. Our diverse community, expert faculty, and modern facilities create the right environment for lasting success.",
    bannerHeading: "Find the Right Path for Your Future",
    bannerBody: "Flexible learning options, expert coaching guidance, and industry-relevant curricula designed to help you thrive.",
    spiritHeading: "Explore. Learn. Achieve.",
    spiritSubtitle: "Join a vibrant learning community that believes in your potential."
  };

  /* Static Editorial Collections */
  const DISCIPLINES = [
    { icon: "bi-cpu",               title: "Computer Science & Technology", desc: "Build the digital future.",         href: "courses.html?category=Undergraduate" },
    { icon: "bi-briefcase",         title: "Business & Management",         desc: "Lead with strategic clarity.",      href: "courses.html?category=Undergraduate" },
    { icon: "bi-gear",              title: "Engineering",                   desc: "Design a smarter tomorrow.",        href: "academic-programmes.html" },
    { icon: "bi-palette",           title: "Arts & Humanities",             desc: "Explore, create, express.",         href: "courses.html?category=Diploma+%26+Certificate" },
    { icon: "bi-heart-pulse",       title: "Health & Life Sciences",        desc: "Advance human wellbeing.",          href: "courses.html?category=Postgraduate" }
  ];

  const BLOG_POSTS = [
    {
      id: "blg_01",
      date: "JUNE 12, 2026",
      category: "Campus News",
      title: "Antixor Academy Launches New AI & Data Science Program",
      excerpt: "An interdisciplinary track blending applied machine learning, ethics, and live industry studio projects.",
      image: "assets/img/blog-ai-launch.jpg",
      readTime: "4 min read",
      body: [
        "Antixor Academy has officially inaugurated its 2026 Applied AI & Data Science degree track alongside a dedicated 60-seat GPU computing studio.",
        "Students will pair Python analytics, statistical inference, and responsible AI governance with weekly real-world client briefs reviewed by practicing machine learning leads.",
        "Merit scholarship applications remain open through August 2026 for undergraduate and postgraduate entrants."
      ],
      materials: ["AI Curriculum Overview Packet", "Sample Capstone Project Briefs"]
    },
    {
      id: "blg_02",
      date: "JUNE 04, 2026",
      category: "Global",
      title: "International Student Exchange Program Opens for 2026",
      excerpt: "Semester-abroad fellowships and collaborative research labs across twelve partner institutions.",
      image: "assets/img/blog-exchange.jpg",
      readTime: "5 min read",
      body: [
        "Undergraduate and postgraduate scholars in good academic standing can now apply for one-semester exchanges across partner universities in Asia and Europe.",
        "Selected fellows earn transferable credits while collaborating on cross-border sustainability, design, and computing research teams.",
        "Pre-departure language coaching and visa mentoring clinics are hosted directly by our Global Opportunities Office."
      ],
      materials: ["Partner University Eligibility Guide", "Exchange Travel Fellowship Checklist"]
    },
    {
      id: "blg_03",
      date: "MAY 26, 2026",
      category: "Careers",
      title: "Annual Career Fair Connects Students With Global Employers",
      excerpt: "More than 45 technology, healthcare, and consulting teams interviewed graduating scholars on campus.",
      image: "assets/img/blog-library-shelves.jpg",
      readTime: "3 min read",
      body: [
        "Our annual Career Fair brought together engineering leads, healthcare researchers, product studios, and management recruiters across two full days of networking.",
        "Graduating cohorts attended live technical mock panels, portfolio critique booths, and fast-track internship scheduling directly in the Campus Courtyard.",
        "Over 78% of final-year attendees received follow-up interview invites within two weeks."
      ],
      materials: ["Recruiter Q&A Playbook", "Portfolio & Resume Review Rubric"]
    },
    {
      id: "blg_04",
      date: "MAY 18, 2026",
      category: "Study Tips",
      title: "How Spaced Recall Doubles Exam Retention in Six Weeks",
      excerpt: "Evidence-backed revision calendars shared by our competitive coaching faculty mentors.",
      image: "assets/img/blog-modern-lib.jpg",
      readTime: "6 min read",
      body: [
        "Passive re-reading creates the illusion of mastery, while active recall spaced across Days 1, 3, 7, and 14 strengthens durable exam memory.",
        "Our coaching division recommends pairing 45-minute focused study blocks with closed-book micro-quizzes and a running mistake journal.",
        "Reviewing missed concepts once every Sunday cuts pre-exam cramming stress drastically while lifting mock test consistency."
      ],
      materials: ["6-Week Spaced Recall Calendar", "Mistake Log Template"]
    },
    {
      id: "blg_05",
      date: "MAY 09, 2026",
      category: "Coaching",
      title: "Balancing Board Exams Alongside Entrance Test Preparation",
      excerpt: "A calm weekly routine to stay consistent without burnout during peak exam season.",
      image: "assets/img/course-arch-draft.jpg",
      readTime: "5 min read",
      body: [
        "Preparing simultaneously for school boards and competitive entrance tests works best when both rely on the same core concept map instead of separate study silos.",
        "Dedicate mornings to high-weight theory derivations, afternoons to timed MCQ practice, and evenings to restorative breaks and sleep hygiene.",
        "Bi-weekly mentor check-ins help students recalibrate priorities whenever school internal exams approach."
      ],
      materials: ["Dual-Track Weekly Timetable", "Exam-Week Stress Reset Checklist"]
    },
    {
      id: "blg_06",
      date: "APRIL 29, 2026",
      category: "Design",
      title: "Building a Standout Student Portfolio Before Graduation",
      excerpt: "What hiring leads look for in case studies, live prototypes, and collaborative projects.",
      image: "assets/img/course-data-group.jpg",
      readTime: "4 min read",
      body: [
        "Hiring panels remember clarity of thought over quantity of slides. Aim for three deep case studies documenting the problem, constraints, iterations, and measurable results.",
        "Include interactive prototypes or live GitHub deployments so reviewers can verify real craftsmanship quickly.",
        "Bring early drafts to Friday Studio Critique sessions for concrete, encouraging feedback from mentors and peers."
      ],
      materials: ["Case Study Storytelling Framework", "UI/Tech Portfolio Pre-Flight List"]
    }
  ];

  const FACILITIES = [
    { title: "Central Digital Library", category: "Academics", image: "assets/img/fac-grand-library.jpg", desc: "65,000+ print and digital volumes, silent reading bays, and collaborative pods." },
    { title: "Modern Campus Courtyard", category: "Campus",    image: "assets/img/fac-courtyard.jpg", desc: "Barrier-free shaded walkways linking lecture halls, labs, and student lounges." },
    { title: "Innovation & Seminar Studios", category: "Labs", image: "assets/img/fac-lecture-room.jpg", desc: "Contemporary lecture studios designed for workshops, critiques, and career prep." },
    { title: "Collaborative Study Bays", category: "Student Life", image: "assets/img/fac-group-study.jpg", desc: "Dedicated group study spaces built for focused discussions and peer mentoring." },
    { title: "Engineering & Science Lab", category: "Labs",    image: "assets/img/fac-robotics-lab.jpg", desc: "Modern optical, wet-lab, and applied science benches with mentor supervision." },
    { title: "AI & Computing Suites", category: "Labs",        image: "assets/img/fac-ai-suite.jpg", desc: "Sunlit high-speed workstations equipped for cloud engineering and machine learning." },
    { title: "Smart Digital Classrooms", category: "Academics", image: "assets/img/course-classroom.jpg", desc: "Interactive lecture displays, hybrid streaming rigs, and acoustic-treated seating." }
  ];

  const FAQS = [
    { category: "Courses",     q: "How do I choose between Beginner, Intermediate, and Advanced courses?", a: "Each course card lists its recommended level and prerequisites. Beginner tracks require no prior domain experience, while Intermediate and Advanced pathways build on foundational skills or a bachelor's degree." },
    { category: "Courses",     q: "What is the difference between Academic Programmes and Coaching Classes?", a: "Academic Programmes offer credit-based undergraduate, postgraduate, and diploma curricula. Coaching Classes provide targeted entrance exam preparation, mock test series, and 1-on-1 doubt clinics." },
    { category: "Admissions",  q: "How do I apply for an academic programme or coaching batch?", a: "Complete the online application on the Admissions page with student and parent details. Our counsellors schedule a guidance call within 24 hours to finalize eligibility and intake dates." },
    { category: "Admissions",  q: "Are scholarships or merit fee waivers available?", a: "Yes. Merit scholarships covering 15% to 50% of tuition are awarded based on prior board grades, national entrance percentiles, Olympiad honors, and creative portfolios." },
    { category: "Fees",        q: "Are flexible semester or monthly installment plans offered?", a: "Yes. Tuition may be paid annually, per semester, or via zero-interest quarterly installment plans approved during enrolment. Supported options include bank transfer, UPI, and card payments." },
    { category: "Fees",        q: "What is included in the programme tuition fee?", a: "Tuition covers live instruction, lab studio access, digital library resources, printed coaching booklets, bi-weekly mock tests, and career placement mentoring." },
    { category: "Schedules",   q: "Can I attend courses in hybrid, weekend, or online mode?", a: "Yes. Selected diplomas, postgraduate cohorts, and coaching tracks offer morning, evening, weekend, and live-online schedules with recorded revision libraries." },
    { category: "Schedules",   q: "How often are mock tests conducted in coaching batches?", a: "Weekly topic drills and bi-weekly full-length timed mock exams are included, followed by personalized score diagnostics and 1-on-1 error reviews with faculty." },
    { category: "Certificates & Placement", q: "Will I receive a verified certificate upon completion?", a: "Every completed degree, diploma, certificate, and coaching bootcamp issues a verified Antixor Academy academic credential alongside capstone project evaluation feedback." },
    { category: "Certificates & Placement", q: "What placement and career support do students receive?", a: "Final-year learners receive portfolio critiques, technical and HR mock interviews, resume clinics, and direct introductions to our 45+ global hiring partners." },
    { category: "Support",     q: "How do parents track student progress and attendance?", a: "Coaching and foundation students receive transparent monthly progress briefs, mock percentile trends, and optional parent-mentor check-in calls." },
    { category: "Support",     q: "Can prospective families book a guided campus tour?", a: "Yes. Open House visits run every month, or you can book a private weekday tour via Contact Us, direct phone call, or our WhatsApp enquiry desk." },
    { category: "Demo",        q: "Where is my form or dashboard data stored in this site?", a: "This website runs as a frontend demonstration. All submitted enquiries, applications, and Admin Dashboard edits persist locally in your browser's LocalStorage." }
  ];

  const COACHING_SUBJECTS = [
    { icon: "bi-calculator",       title: "Mathematics",          detail: "Calculus, algebra, probability, Olympiad problem-solving & speed drills." },
    { icon: "bi-lightning-charge", title: "Physics",              detail: "Mechanics, electromagnetism, optics, numerical mastery & lab intuition." },
    { icon: "bi-droplet-half",     title: "Chemistry",            detail: "Organic mechanisms, physical equilibrium, NCERT inorganic retention." },
    { icon: "bi-heart-pulse",      title: "Biology",              detail: "Cell biology, genetics, human physiology & high-yield diagram mastery." },
    { icon: "bi-code-square",      title: "Computing & Logic",    detail: "Algorithmic thinking, Python fundamentals & quantitative aptitude." },
    { icon: "bi-chat-left-text",   title: "English & Global Tests",detail: "IELTS/GRE verbal reasoning, essay critiques & speaking clinics." }
  ];

  const VIDEO_TESTIMONIALS = [
    { name: "Aishwarya Rahman", role: "B.Sc. Computer Science · Placed at CloudTech", duration: "0:19", title: "How Capstone Labs Prepared Me for My First Engineering Role", videoSrc: "assets/video/story-aishwarya.mp4", poster: "assets/img/course-coding-dark.jpg", points: ["Mentored portfolio sprints every Friday", "Mock technical panels with hiring engineers", "Scholarship waived 40% of first-year tuition"] },
    { name: "Rohan Deshmukh",   role: "Engineering Entrance · AIR 18 Scholar",       duration: "0:17", title: "Inside Our Daily Routine, Mock Analytics & Doubt Clinics",  videoSrc: "assets/video/story-rohan.mp4", poster: "assets/img/course-jee-study.jpg", points: ["Small 28-student batch with personal error logs", "Bi-weekly full timed CBT simulations", "Calm evening doubt-clearing desks before boards"] },
    { name: "Divya Krishnan",   role: "Parent of Foundation Cohort Scholar",         duration: "0:18", title: "Why Our Family Chose Antixor Academy for Structured Growth",videoSrc: "assets/video/story-divya.mp4", poster: "assets/img/hero-campus.jpg", points: ["Transparent monthly score and attendance briefs", "Safe green campus with late-evening digital library", "Responsive mentors on phone and WhatsApp"] }
  ];

  function seedAll() {
    if (!AX.storage) return;
    const savedVer = AX.storage.isAvailable ? window.localStorage.getItem(AX.config.storageKeys.version) : null;
    if (AX.storage.isAvailable && savedVer !== AX.config.storageVersion) {
      AX.storage.clearAll();
      window.localStorage.setItem(AX.config.storageKeys.version, AX.config.storageVersion);
    }
    AX.storage.seedIfEmpty("courses", SEED_COURSES);
    AX.storage.seedIfEmpty("programmes", SEED_PROGRAMMES);
    AX.storage.seedIfEmpty("faculty", SEED_FACULTY);
    AX.storage.seedIfEmpty("events", SEED_EVENTS);
    AX.storage.seedIfEmpty("testimonials", SEED_TESTIMONIALS);
    AX.storage.seedIfEmpty("achievements", SEED_ACHIEVEMENTS);
    AX.storage.seedIfEmpty("admissions", SEED_ADMISSIONS);
    AX.storage.seedIfEmpty("enquiries", SEED_ENQUIRIES);
    AX.storage.seedIfEmpty("content", SEED_CONTENT);
  }

  AX.data = {
    seedAll: seedAll,
    resetToDefaults: function () {
      AX.storage.clearAll();
      AX.storage.ensureVersion();
      seedAll();
    },
    seeds: {
      courses: SEED_COURSES,
      programmes: SEED_PROGRAMMES,
      faculty: SEED_FACULTY,
      events: SEED_EVENTS,
      testimonials: SEED_TESTIMONIALS,
      achievements: SEED_ACHIEVEMENTS,
      admissions: SEED_ADMISSIONS,
      enquiries: SEED_ENQUIRIES,
      content: SEED_CONTENT
    },
    static: {
      disciplines: DISCIPLINES,
      blogPosts: BLOG_POSTS,
      facilities: FACILITIES,
      faqs: FAQS,
      coachingSubjects: COACHING_SUBJECTS,
      videoTestimonials: VIDEO_TESTIMONIALS
    }
  };

  seedAll();
})(window);
