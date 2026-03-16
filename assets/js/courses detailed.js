// Full course data for all 15 courses
const courses = [
  {
    id: 1,
    title: "Complete Python Programming Masterclass",
    sectionTitle: "Section 1: Introduction to Python",
    description: "Master Python from basics to advanced with hands-on projects and real-world applications.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=450&fit=crop",
    price: "₹89.99", rating: 4.8, duration: "40 hours", level: "Beginner",
    students: "12,845", instructor: "Dr. Sarah Johnson", instructorImg: "https://i.pravatar.cc/120?img=1",
    instructorThumb: "https://i.pravatar.cc/60?img=1",
    overview: [
      "This comprehensive Python programming course is designed to take you from a complete beginner to an advanced Python developer. Whether you're starting your programming journey or looking to enhance your existing skills, this course provides everything you need.",
      "Throughout this course, you'll learn Python through hands-on projects and real-world examples. We'll cover everything from basic syntax to advanced topics like web development, data analysis, and automation.",
      "The course is structured to provide a balanced mix of theory and practice, with each concept reinforced through coding exercises and projects. You'll have access to a supportive community of fellow learners and instructors."
    ],
    learn: ["Python basics and syntax", "Object-Oriented Programming", "Working with APIs", "Building real projects", "File handling and exceptions", "Data structures in Python"],
    curriculumMeta: "12 sections • 120 lectures • 40h total length",
    curriculum: [
      { title: "Section 1: Introduction to Python", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Welcome to the Course", time: "5:30" }, { icon: "play-circle", name: "Installing Python and Setting up IDE", time: "15:45" }, { icon: "play-circle", name: "Your First Python Program", time: "12:20" }, { icon: "file-text", name: "Python Basics Cheat Sheet", time: "PDF" }] },
      { title: "Section 2: Python Fundamentals", meta: "15 lectures • 5h 20m", lectures: [{ icon: "play-circle", name: "Variables and Data Types", time: "18:30" }, { icon: "play-circle", name: "Operators and Expressions", time: "22:15" }, { icon: "play-circle", name: "Control Flow: If-Else Statements", time: "25:40" }] },
      { title: "Section 3: Data Structures", meta: "12 lectures • 4h 15m", lectures: [{ icon: "play-circle", name: "Lists and Tuples", time: "28:30" }, { icon: "play-circle", name: "Dictionaries and Sets", time: "32:20" }] },
      { title: "Section 4: Object-Oriented Programming", meta: "14 lectures • 5h 10m", lectures: [{ icon: "play-circle", name: "Introduction to OOP", time: "25:30" }, { icon: "play-circle", name: "Classes and Objects", time: "30:00" }] }
    ],
    instructorTitle: "Senior Software Engineer & Educator",
    instructorRating: "4.9 Instructor Rating", instructorStudents: "45,230 Students", instructorCourses: "12 Courses",
    instructorBio: "Dr. Sarah Johnson is a passionate educator and senior software engineer with over 15 years of experience in Python development. She holds a Ph.D. in Computer Science and has worked with leading tech companies including Google and Microsoft.",
    reviewScore: "4.8",
    ratingBreakdown: [{ stars: "5 stars", pct: 75 }, { stars: "4 stars", pct: 18 }, { stars: "3 stars", pct: 5 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=15", name: "Michael Brown", stars: 5, time: "2 weeks ago", text: "Absolutely fantastic course! Dr. Johnson explains complex Python concepts in an easy-to-understand way. The hands-on projects really helped solidify my understanding." },
      { img: "https://i.pravatar.cc/50?img=20", name: "Emily Davis", stars: 5, time: "1 month ago", text: "This course exceeded my expectations. I went from zero programming knowledge to building my own Python applications. Worth every penny!" },
      { img: "https://i.pravatar.cc/50?img=25", name: "David Wilson", stars: 4, time: "2 months ago", text: "Great course overall. The content is comprehensive and the examples are practical. Highly recommended for anyone starting with Python." }
    ]
  },
  {
    id: 2,
    title: "Data Analytics with Excel & Power BI",
    sectionTitle: "Section 1: Introduction to Data Analytics",
    description: "Master data analytics using Excel and Power BI to analyze, visualize, and present data insights effectively.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop",
    price: "₹79.99", rating: 5.0, duration: "35 hours", level: "Intermediate",
    students: "9,320", instructor: "Michael Chen", instructorImg: "https://i.pravatar.cc/120?img=5",
    instructorThumb: "https://i.pravatar.cc/60?img=5",
    overview: [
      "This course equips you with the essential skills to analyze and interpret data using Microsoft Excel and Power BI — two of the most in-demand tools in the business world today.",
      "You'll learn how to clean raw data, create dynamic pivot tables, build stunning dashboards, and tell compelling data stories that drive business decisions.",
      "By the end of this course, you'll be job-ready as a data analyst and capable of turning complex datasets into clear, actionable insights for any organization."
    ],
    learn: ["Excel formulas and pivot tables", "Power BI dashboards", "Data cleaning techniques", "Visual storytelling with data", "Business intelligence concepts", "Reporting and presentations"],
    curriculumMeta: "10 sections • 95 lectures • 35h total length",
    curriculum: [
      { title: "Section 1: Introduction to Data Analytics", meta: "8 lectures • 2h 45m", lectures: [{ icon: "play-circle", name: "What is Data Analytics?", time: "8:00" }, { icon: "play-circle", name: "Setting Up Excel and Power BI", time: "12:30" }, { icon: "play-circle", name: "Understanding Data Types", time: "18:00" }] },
      { title: "Section 2: Excel Fundamentals", meta: "14 lectures • 4h 20m", lectures: [{ icon: "play-circle", name: "Essential Excel Formulas", time: "22:15" }, { icon: "play-circle", name: "VLOOKUP and XLOOKUP", time: "25:40" }, { icon: "play-circle", name: "Pivot Tables Masterclass", time: "30:00" }] },
      { title: "Section 3: Power BI Basics", meta: "12 lectures • 3h 50m", lectures: [{ icon: "play-circle", name: "Power BI Interface Tour", time: "15:00" }, { icon: "play-circle", name: "Connecting to Data Sources", time: "20:30" }] },
      { title: "Section 4: Building Dashboards", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Dashboard Design Principles", time: "18:00" }, { icon: "play-circle", name: "Interactive Filters & Slicers", time: "24:00" }] }
    ],
    instructorTitle: "Data Analytics Lead & Business Intelligence Expert",
    instructorRating: "5.0 Instructor Rating", instructorStudents: "28,500 Students", instructorCourses: "8 Courses",
    instructorBio: "Michael Chen is a data analytics lead with 12 years of experience helping businesses make data-driven decisions. He has consulted for Fortune 500 companies and specializes in transforming complex data into intuitive visualizations using Excel and Power BI.",
    reviewScore: "5.0",
    ratingBreakdown: [{ stars: "5 stars", pct: 88 }, { stars: "4 stars", pct: 9 }, { stars: "3 stars", pct: 2 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 0 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=30", name: "Priya Sharma", stars: 5, time: "1 week ago", text: "Michael's teaching style is exceptional. I could immediately apply what I learned at my job. The Power BI dashboards section alone was worth the price!" },
      { img: "https://i.pravatar.cc/50?img=33", name: "James Lee", stars: 5, time: "3 weeks ago", text: "Best analytics course I've found online. Goes from basics to advanced in a very structured way. My manager was impressed with my new reporting skills." },
      { img: "https://i.pravatar.cc/50?img=36", name: "Ananya Patel", stars: 5, time: "2 months ago", text: "Incredible value! The hands-on projects with real business datasets made everything click. I got a promotion after completing this course." }
    ]
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    sectionTitle: "Section 1: Design Thinking",
    description: "Learn the principles of UI/UX design and create beautiful, user-friendly interfaces from wireframes to prototypes.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop",
    price: "₹69.99", rating: 4.6, duration: "28 hours", level: "Beginner",
    students: "7,410", instructor: "Emily Rodriguez", instructorImg: "https://i.pravatar.cc/120?img=9",
    instructorThumb: "https://i.pravatar.cc/60?img=9",
    overview: [
      "This course introduces you to the world of UI/UX design — from understanding user psychology to crafting pixel-perfect interfaces. No prior design experience needed.",
      "You'll master the design process from research and wireframing to building interactive prototypes in Figma. Learn how to conduct user research, create personas, and validate your designs.",
      "By the end, you'll have a complete design portfolio project and the skills to land your first UI/UX role or freelance project with confidence."
    ],
    learn: ["Design thinking principles", "Wireframing and prototyping", "Color theory and typography", "User research methods", "Figma essentials", "Usability testing"],
    curriculumMeta: "9 sections • 80 lectures • 28h total length",
    curriculum: [
      { title: "Section 1: Design Thinking", meta: "6 lectures • 2h 00m", lectures: [{ icon: "play-circle", name: "What is UI/UX Design?", time: "10:00" }, { icon: "play-circle", name: "The Design Thinking Process", time: "18:30" }, { icon: "play-circle", name: "User Research Methods", time: "22:00" }] },
      { title: "Section 2: Visual Design Principles", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Color Theory for Designers", time: "20:00" }, { icon: "play-circle", name: "Typography Fundamentals", time: "25:15" }, { icon: "play-circle", name: "Layout and Grid Systems", time: "28:00" }] },
      { title: "Section 3: Figma Essentials", meta: "14 lectures • 4h 45m", lectures: [{ icon: "play-circle", name: "Getting Started with Figma", time: "15:00" }, { icon: "play-circle", name: "Creating Wireframes", time: "30:00" }] },
      { title: "Section 4: Prototyping & Testing", meta: "8 lectures • 2h 30m", lectures: [{ icon: "play-circle", name: "Building Interactive Prototypes", time: "35:00" }, { icon: "play-circle", name: "Usability Testing Basics", time: "20:00" }] }
    ],
    instructorTitle: "Senior UI/UX Designer & Design Educator",
    instructorRating: "4.7 Instructor Rating", instructorStudents: "19,800 Students", instructorCourses: "6 Courses",
    instructorBio: "Emily Rodriguez is a senior UI/UX designer with 10 years of experience working with startups and global brands. She has designed products used by millions of users and is passionate about teaching the next generation of designers through practical, project-based learning.",
    reviewScore: "4.6",
    ratingBreakdown: [{ stars: "5 stars", pct: 68 }, { stars: "4 stars", pct: 22 }, { stars: "3 stars", pct: 7 }, { stars: "2 stars", pct: 2 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=40", name: "Sofia Kim", stars: 5, time: "3 weeks ago", text: "Emily's course completely changed how I think about design. The Figma sections are super practical and I now have a real portfolio piece to show employers." },
      { img: "https://i.pravatar.cc/50?img=43", name: "Rahul Mehta", stars: 4, time: "1 month ago", text: "Great beginner course. The design thinking modules were eye-opening. I wish there was more content on advanced interactions, but overall very solid." },
      { img: "https://i.pravatar.cc/50?img=46", name: "Laura Chen", stars: 5, time: "2 months ago", text: "Perfect course for complete beginners! Emily explains everything clearly and the projects are fun. I landed my first freelance design gig after finishing!" }
    ]
  },
  {
    id: 4,
    title: "Strategic Business Management",
    sectionTitle: "Section 1: Business Strategy Foundations",
    description: "Develop advanced business management skills and strategic thinking to lead organizations and drive growth.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=450&fit=crop",
    price: "₹99.99", rating: 4.7, duration: "50 hours", level: "Advanced",
    students: "5,630", instructor: "Prof. David Miller", instructorImg: "https://i.pravatar.cc/120?img=12",
    instructorThumb: "https://i.pravatar.cc/60?img=12",
    overview: [
      "This advanced course is designed for professionals and aspiring leaders who want to master strategic business management. Learn how top executives think, plan, and execute winning strategies.",
      "You'll explore frameworks like SWOT analysis, Porter's Five Forces, and the Balanced Scorecard, while also developing leadership, financial acumen, and change management skills.",
      "By the end, you'll be equipped to lead teams, set strategic direction, manage organizational change, and make confident data-driven business decisions."
    ],
    learn: ["Strategic planning frameworks", "Leadership and team management", "Financial decision-making", "Market analysis techniques", "Change management", "Business communication"],
    curriculumMeta: "14 sections • 140 lectures • 50h total length",
    curriculum: [
      { title: "Section 1: Business Strategy Foundations", meta: "10 lectures • 4h 00m", lectures: [{ icon: "play-circle", name: "Introduction to Strategic Management", time: "15:00" }, { icon: "play-circle", name: "SWOT Analysis Deep Dive", time: "28:00" }, { icon: "play-circle", name: "Porter's Five Forces", time: "32:00" }] },
      { title: "Section 2: Leadership & Teams", meta: "12 lectures • 4h 30m", lectures: [{ icon: "play-circle", name: "Leadership Styles & Effectiveness", time: "25:00" }, { icon: "play-circle", name: "Building High-Performance Teams", time: "30:00" }] },
      { title: "Section 3: Financial Management", meta: "11 lectures • 3h 50m", lectures: [{ icon: "play-circle", name: "Reading Financial Statements", time: "35:00" }, { icon: "play-circle", name: "Budgeting & Forecasting", time: "28:00" }] },
      { title: "Section 4: Change Management", meta: "9 lectures • 3h 20m", lectures: [{ icon: "play-circle", name: "Managing Organizational Change", time: "30:00" }, { icon: "play-circle", name: "Stakeholder Communication", time: "22:00" }] }
    ],
    instructorTitle: "Business Professor & Management Consultant",
    instructorRating: "4.8 Instructor Rating", instructorStudents: "22,100 Students", instructorCourses: "9 Courses",
    instructorBio: "Prof. David Miller has over 20 years of experience in business strategy and management consulting. He has advised CEOs of multinational corporations, taught MBA programs at top universities, and authored several books on strategic leadership and organizational design.",
    reviewScore: "4.7",
    ratingBreakdown: [{ stars: "5 stars", pct: 72 }, { stars: "4 stars", pct: 19 }, { stars: "3 stars", pct: 6 }, { stars: "2 stars", pct: 2 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=50", name: "Vikram Singh", stars: 5, time: "2 weeks ago", text: "Prof. Miller brings real-world business strategy to life. The case studies from global companies are incredibly insightful. Essential for any aspiring manager." },
      { img: "https://i.pravatar.cc/50?img=53", name: "Claire Dubois", stars: 4, time: "1 month ago", text: "Very comprehensive course. The financial management section was particularly valuable. I applied the concepts directly in my work within the first week." },
      { img: "https://i.pravatar.cc/50?img=56", name: "Arjun Nair", stars: 5, time: "3 months ago", text: "One of the best business courses online. Prof. Miller has a gift for making complex strategic concepts easy to grasp and apply." }
    ]
  },
  {
    id: 5,
    title: "Full Stack Web Development",
    sectionTitle: "Section 1: HTML & CSS Foundations",
    description: "Become a full stack web developer — learn front-end and back-end technologies to build complete web applications.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=450&fit=crop",
    price: "₹119.99", rating: 4.9, duration: "60 hours", level: "Intermediate",
    students: "18,200", instructor: "Alex Thompson", instructorImg: "https://i.pravatar.cc/120?img=3",
    instructorThumb: "https://i.pravatar.cc/60?img=3",
    overview: [
      "This is the most comprehensive full stack web development course available. Learn to build fully functional web applications using the latest technologies including React, Node.js, and MongoDB.",
      "You'll master both front-end and back-end development — from crafting beautiful responsive UIs to building secure REST APIs and managing databases in the cloud.",
      "By the end, you'll have built multiple real-world projects to add to your portfolio and the skills to apply for full stack developer roles or launch your own web products."
    ],
    learn: ["HTML, CSS & JavaScript", "React.js framework", "Node.js & Express backend", "Database design with SQL", "REST API development", "Deployment & DevOps basics"],
    curriculumMeta: "16 sections • 180 lectures • 60h total length",
    curriculum: [
      { title: "Section 1: HTML & CSS Foundations", meta: "14 lectures • 5h 00m", lectures: [{ icon: "play-circle", name: "HTML Structure and Semantics", time: "20:00" }, { icon: "play-circle", name: "CSS Styling and Selectors", time: "25:00" }, { icon: "play-circle", name: "Responsive Design with Flexbox", time: "35:00" }] },
      { title: "Section 2: JavaScript Essentials", meta: "16 lectures • 6h 00m", lectures: [{ icon: "play-circle", name: "JavaScript Variables and Functions", time: "22:00" }, { icon: "play-circle", name: "DOM Manipulation", time: "30:00" }, { icon: "play-circle", name: "Async JavaScript & Promises", time: "35:00" }] },
      { title: "Section 3: React.js", meta: "18 lectures • 7h 00m", lectures: [{ icon: "play-circle", name: "Introduction to React", time: "20:00" }, { icon: "play-circle", name: "Components and Props", time: "28:00" }, { icon: "play-circle", name: "State Management with Hooks", time: "40:00" }] },
      { title: "Section 4: Node.js & Express", meta: "14 lectures • 5h 30m", lectures: [{ icon: "play-circle", name: "Node.js Fundamentals", time: "25:00" }, { icon: "play-circle", name: "Building REST APIs", time: "38:00" }] }
    ],
    instructorTitle: "Full Stack Developer & Tech Lead",
    instructorRating: "4.9 Instructor Rating", instructorStudents: "52,000 Students", instructorCourses: "14 Courses",
    instructorBio: "Alex Thompson is a full stack developer and tech lead with 13 years of experience building scalable web applications. He has worked with startups and enterprise companies across Silicon Valley, and is passionate about teaching modern web development from the ground up.",
    reviewScore: "4.9",
    ratingBreakdown: [{ stars: "5 stars", pct: 85 }, { stars: "4 stars", pct: 12 }, { stars: "3 stars", pct: 2 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 0 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=60", name: "Rohan Verma", stars: 5, time: "1 week ago", text: "Alex is an incredible teacher. This course took me from knowing only basic HTML to building a full-stack React and Node.js app. Absolutely worth it!" },
      { img: "https://i.pravatar.cc/50?img=62", name: "Mia Johnson", stars: 5, time: "3 weeks ago", text: "The most practical web dev course I've taken. Every section has real projects. I now have 4 projects in my portfolio and got hired within 2 months!" },
      { img: "https://i.pravatar.cc/50?img=65", name: "Karan Bhatia", stars: 5, time: "2 months ago", text: "Phenomenal course. Alex explains everything with such clarity. The deployment section was a bonus — now I know how to push my apps live to production." }
    ]
  },
  {
    id: 6,
    title: "Digital Marketing Mastery",
    sectionTitle: "Section 1: Digital Marketing Overview",
    description: "Master digital marketing strategies including SEO, social media, email marketing, and paid advertising.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
    price: "₹74.99", rating: 4.5, duration: "32 hours", level: "Beginner",
    students: "11,050", instructor: "Jessica Lee", instructorImg: "https://i.pravatar.cc/120?img=8",
    instructorThumb: "https://i.pravatar.cc/60?img=8",
    overview: [
      "This course is your complete guide to digital marketing in the modern age. Whether you're a business owner, marketer, or complete beginner, you'll learn everything needed to grow a brand online.",
      "From mastering Google Ads and Facebook campaigns to crafting SEO strategies and email sequences, this course covers every major digital marketing channel with practical, hands-on exercises.",
      "By the end, you'll be able to create and manage full digital marketing campaigns, track performance with analytics, and generate real, measurable results for any business."
    ],
    learn: ["SEO and content marketing", "Social media strategy", "Email marketing campaigns", "Google Ads and PPC", "Analytics and tracking", "Brand building online"],
    curriculumMeta: "10 sections • 100 lectures • 32h total length",
    curriculum: [
      { title: "Section 1: Digital Marketing Overview", meta: "6 lectures • 2h 00m", lectures: [{ icon: "play-circle", name: "What is Digital Marketing?", time: "12:00" }, { icon: "play-circle", name: "Setting Up Your Marketing Stack", time: "18:00" }] },
      { title: "Section 2: SEO Fundamentals", meta: "12 lectures • 4h 00m", lectures: [{ icon: "play-circle", name: "How Search Engines Work", time: "15:00" }, { icon: "play-circle", name: "Keyword Research Strategies", time: "28:00" }, { icon: "play-circle", name: "On-Page and Off-Page SEO", time: "35:00" }] },
      { title: "Section 3: Social Media Marketing", meta: "10 lectures • 3h 20m", lectures: [{ icon: "play-circle", name: "Building a Social Media Strategy", time: "22:00" }, { icon: "play-circle", name: "Content Creation for Instagram & TikTok", time: "30:00" }] },
      { title: "Section 4: Google Ads & PPC", meta: "8 lectures • 2h 45m", lectures: [{ icon: "play-circle", name: "Google Ads Campaign Setup", time: "35:00" }, { icon: "play-circle", name: "Understanding Quality Score", time: "20:00" }] }
    ],
    instructorTitle: "Digital Marketing Strategist & Growth Consultant",
    instructorRating: "4.6 Instructor Rating", instructorStudents: "31,000 Students", instructorCourses: "7 Courses",
    instructorBio: "Jessica Lee is a digital marketing strategist with over 10 years of experience helping brands grow their online presence. She has worked with e-commerce brands, SaaS startups, and media companies, managing millions in ad spend and building organic audiences from scratch.",
    reviewScore: "4.5",
    ratingBreakdown: [{ stars: "5 stars", pct: 65 }, { stars: "4 stars", pct: 22 }, { stars: "3 stars", pct: 9 }, { stars: "2 stars", pct: 3 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=70", name: "Neha Kapoor", stars: 5, time: "5 days ago", text: "Jessica's course gave me a complete marketing playbook. I ran my first Google Ads campaign and got a 3x ROI in the first month!" },
      { img: "https://i.pravatar.cc/50?img=72", name: "Tom Bradley", stars: 4, time: "2 weeks ago", text: "Very thorough and well-organized. The SEO modules are especially strong. A few sections could be updated for 2025 algorithms but overall great value." },
      { img: "https://i.pravatar.cc/50?img=74", name: "Aisha Mohammed", stars: 5, time: "1 month ago", text: "As a small business owner, this course was exactly what I needed. My website traffic doubled after applying the SEO and content strategies." }
    ]
  },
  {
    id: 7,
    title: "Advanced Machine Learning",
    sectionTitle: "Section 1: Machine Learning Foundations",
    description: "Dive deep into machine learning algorithms and build intelligent systems with neural networks and real-world projects.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=450&fit=crop",
    price: "₹129.99", rating: 4.9, duration: "55 hours", level: "Advanced",
    students: "8,900", instructor: "Dr. James Wilson", instructorImg: "https://i.pravatar.cc/120?img=15",
    instructorThumb: "https://i.pravatar.cc/60?img=15",
    overview: [
      "This advanced machine learning course goes beyond theory to teach you how to build, train, and deploy real ML models used in industry today. Designed for those with programming experience.",
      "You'll master supervised and unsupervised learning, deep neural networks, NLP pipelines, and computer vision — all using Python, TensorFlow, and scikit-learn with real datasets.",
      "By the end, you'll have built a full machine learning portfolio and be ready for ML engineer or data scientist roles at top tech companies."
    ],
    learn: ["Supervised & unsupervised learning", "Neural networks & deep learning", "Natural language processing", "Computer vision basics", "Model evaluation & tuning", "ML deployment strategies"],
    curriculumMeta: "15 sections • 160 lectures • 55h total length",
    curriculum: [
      { title: "Section 1: Machine Learning Foundations", meta: "10 lectures • 4h 00m", lectures: [{ icon: "play-circle", name: "What is Machine Learning?", time: "15:00" }, { icon: "play-circle", name: "The ML Workflow", time: "22:00" }, { icon: "play-circle", name: "Setting Up TensorFlow & scikit-learn", time: "18:00" }] },
      { title: "Section 2: Supervised Learning", meta: "14 lectures • 5h 30m", lectures: [{ icon: "play-circle", name: "Linear and Logistic Regression", time: "35:00" }, { icon: "play-circle", name: "Decision Trees and Random Forests", time: "40:00" }] },
      { title: "Section 3: Neural Networks", meta: "16 lectures • 6h 00m", lectures: [{ icon: "play-circle", name: "Building Your First Neural Network", time: "45:00" }, { icon: "play-circle", name: "Backpropagation Explained", time: "38:00" }] },
      { title: "Section 4: NLP & Computer Vision", meta: "14 lectures • 5h 00m", lectures: [{ icon: "play-circle", name: "Text Classification with NLP", time: "40:00" }, { icon: "play-circle", name: "Image Recognition with CNNs", time: "50:00" }] }
    ],
    instructorTitle: "AI Researcher & Machine Learning Engineer",
    instructorRating: "4.9 Instructor Rating", instructorStudents: "18,400 Students", instructorCourses: "5 Courses",
    instructorBio: "Dr. James Wilson is an AI researcher and machine learning engineer with a Ph.D. in Artificial Intelligence from MIT. He has published research at top conferences like NeurIPS and ICML, and previously led ML teams at Amazon and DeepMind.",
    reviewScore: "4.9",
    ratingBreakdown: [{ stars: "5 stars", pct: 87 }, { stars: "4 stars", pct: 10 }, { stars: "3 stars", pct: 2 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 0 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=80", name: "Sanjay Puri", stars: 5, time: "1 week ago", text: "Dr. Wilson makes even the most complex ML concepts feel approachable. The neural network sections are world-class. Best ML course on the internet." },
      { img: "https://i.pravatar.cc/50?img=82", name: "Hannah Müller", stars: 5, time: "3 weeks ago", text: "I went from knowing basic Python to building a complete NLP pipeline. The projects are challenging in the best way. Got a job as an ML engineer after this!" },
      { img: "https://i.pravatar.cc/50?img=84", name: "Chen Wei", stars: 4, time: "2 months ago", text: "Excellent depth and rigor. The math is explained intuitively without being dumbed down. The computer vision section was particularly impressive." }
    ]
  },
  {
    id: 8,
    title: "Mobile App Development with Flutter",
    sectionTitle: "Section 1: Flutter & Dart Basics",
    description: "Build beautiful cross-platform iOS and Android apps with Flutter and Dart from a single codebase.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=450&fit=crop",
    price: "₹94.99", rating: 4.7, duration: "45 hours", level: "Intermediate",
    students: "6,750", instructor: "Maria Garcia", instructorImg: "https://i.pravatar.cc/120?img=20",
    instructorThumb: "https://i.pravatar.cc/60?img=20",
    overview: [
      "Learn to build stunning, high-performance mobile apps for both iOS and Android using Flutter — Google's powerful cross-platform framework — without writing separate codebases.",
      "This course takes you from Dart language basics through building complete apps with complex UI, state management, API integration, and Firebase backend services.",
      "By the end, you'll have published apps in your portfolio and the skills to work as a Flutter developer or build your own mobile app startup."
    ],
    learn: ["Dart programming language", "Flutter widgets and layouts", "State management", "API integration in apps", "Publishing to app stores", "Firebase integration"],
    curriculumMeta: "12 sections • 130 lectures • 45h total length",
    curriculum: [
      { title: "Section 1: Flutter & Dart Basics", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Introduction to Flutter & Dart", time: "18:00" }, { icon: "play-circle", name: "Setting Up Android Studio & VS Code", time: "20:00" }, { icon: "play-circle", name: "Your First Flutter App", time: "25:00" }] },
      { title: "Section 2: Flutter Widgets", meta: "14 lectures • 5h 00m", lectures: [{ icon: "play-circle", name: "Stateless vs Stateful Widgets", time: "22:00" }, { icon: "play-circle", name: "Building UI with Columns & Rows", time: "28:00" }] },
      { title: "Section 3: State Management", meta: "10 lectures • 3h 45m", lectures: [{ icon: "play-circle", name: "State Management with Provider", time: "35:00" }, { icon: "play-circle", name: "Riverpod Essentials", time: "40:00" }] },
      { title: "Section 4: Firebase & Publishing", meta: "8 lectures • 3h 00m", lectures: [{ icon: "play-circle", name: "Firebase Authentication", time: "30:00" }, { icon: "play-circle", name: "Publishing to Google Play & App Store", time: "35:00" }] }
    ],
    instructorTitle: "Mobile Developer & Flutter GDE",
    instructorRating: "4.8 Instructor Rating", instructorStudents: "14,200 Students", instructorCourses: "6 Courses",
    instructorBio: "Maria Garcia is a Google Developer Expert (GDE) for Flutter and a mobile developer with 9 years of experience. She has built apps with millions of downloads and is a frequent speaker at Flutter conferences, bringing real production knowledge to her teaching.",
    reviewScore: "4.7",
    ratingBreakdown: [{ stars: "5 stars", pct: 73 }, { stars: "4 stars", pct: 18 }, { stars: "3 stars", pct: 6 }, { stars: "2 stars", pct: 2 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=90", name: "Raj Thakur", stars: 5, time: "2 weeks ago", text: "Maria is an amazing Flutter GDE and it shows! I built my first iOS and Android app simultaneously. The Firebase section was super practical." },
      { img: "https://i.pravatar.cc/50?img=92", name: "Lisa Park", stars: 4, time: "1 month ago", text: "Very well structured course. The widget system took time to grasp but Maria explains it incredibly well. My app is now live on the Play Store!" },
      { img: "https://i.pravatar.cc/50?img=94", name: "Omar Hassan", stars: 5, time: "3 months ago", text: "Best Flutter course available. The state management section alone saved me weeks of searching Stack Overflow. Highly recommend!" }
    ]
  },
  {
    id: 9,
    title: "Graphic Design & Branding",
    sectionTitle: "Section 1: Design Principles",
    description: "Master graphic design and brand identity creation using Adobe Illustrator and Photoshop.",
    image: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&h=450&fit=crop",
    price: "₹69.99", rating: 4.8, duration: "30 hours", level: "Beginner",
    students: "8,120", instructor: "Sophie Anderson", instructorImg: "https://i.pravatar.cc/120?img=25",
    instructorThumb: "https://i.pravatar.cc/60?img=25",
    overview: [
      "This course is your complete introduction to graphic design and brand identity. Starting from zero, you'll learn the core principles that professional designers use every day.",
      "You'll master Adobe Illustrator and Photoshop, create logos, design brand identity systems, and work on real-world projects including packaging, social media graphics, and print materials.",
      "By the end, you'll have a professional design portfolio and the confidence to work as a freelance designer or land an in-house design role."
    ],
    learn: ["Design fundamentals and theory", "Adobe Illustrator essentials", "Photoshop for designers", "Logo and brand identity", "Print vs digital design", "Building a design portfolio"],
    curriculumMeta: "10 sections • 90 lectures • 30h total length",
    curriculum: [
      { title: "Section 1: Design Principles", meta: "8 lectures • 2h 30m", lectures: [{ icon: "play-circle", name: "The Elements of Design", time: "18:00" }, { icon: "play-circle", name: "Principles of Composition", time: "22:00" }, { icon: "play-circle", name: "Color Theory in Practice", time: "25:00" }] },
      { title: "Section 2: Adobe Illustrator", meta: "12 lectures • 4h 00m", lectures: [{ icon: "play-circle", name: "Illustrator Interface & Tools", time: "20:00" }, { icon: "play-circle", name: "Vector Drawing Techniques", time: "30:00" }, { icon: "play-circle", name: "Creating Your First Logo", time: "40:00" }] },
      { title: "Section 3: Adobe Photoshop", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Photoshop for Designers", time: "25:00" }, { icon: "play-circle", name: "Photo Retouching Basics", time: "30:00" }] },
      { title: "Section 4: Brand Identity", meta: "8 lectures • 2h 45m", lectures: [{ icon: "play-circle", name: "What Makes a Strong Brand?", time: "20:00" }, { icon: "play-circle", name: "Building a Brand Style Guide", time: "35:00" }] }
    ],
    instructorTitle: "Senior Graphic Designer & Brand Consultant",
    instructorRating: "4.8 Instructor Rating", instructorStudents: "23,700 Students", instructorCourses: "8 Courses",
    instructorBio: "Sophie Anderson is a senior graphic designer and brand consultant with 12 years of experience. She has designed brand identities for startups and global companies across fashion, tech, and retail, and is known for her clear, visual teaching style that makes design instantly accessible.",
    reviewScore: "4.8",
    ratingBreakdown: [{ stars: "5 stars", pct: 78 }, { stars: "4 stars", pct: 16 }, { stars: "3 stars", pct: 4 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=100", name: "Tanya Ivanova", stars: 5, time: "1 week ago", text: "Sophie's teaching style is so clear and inspiring. I had never touched Illustrator before and now I'm designing logos for clients. Incredible transformation!" },
      { img: "https://i.pravatar.cc/50?img=102", name: "Marcus Webb", stars: 5, time: "3 weeks ago", text: "The branding section is gold. I now understand how to build a complete brand identity from scratch. My freelance business took off after this course." },
      { img: "https://i.pravatar.cc/50?img=104", name: "Zara Ahmed", stars: 4, time: "2 months ago", text: "Excellent beginner course. Sophie explains design theory in a way that's fun and practical. The project assignments are creative and really build your skills." }
    ]
  },
  {
    id: 10,
    title: "Financial Analysis & Investment",
    sectionTitle: "Section 1: Financial Fundamentals",
    description: "Learn financial analysis, investment strategies, and portfolio management for smarter data-driven decisions.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=450&fit=crop",
    price: "₹84.99", rating: 4.6, duration: "38 hours", level: "Intermediate",
    students: "5,480", instructor: "Robert Taylor", instructorImg: "https://i.pravatar.cc/120?img=30",
    instructorThumb: "https://i.pravatar.cc/60?img=30",
    overview: [
      "This course teaches you how to analyze financial statements, value companies, and build a diversified investment portfolio — skills used by professional analysts on Wall Street every day.",
      "You'll learn DCF modelling, ratio analysis, portfolio theory, and risk management, using real company data from Apple, Tesla, and other publicly traded firms.",
      "By the end, you'll understand how to evaluate any investment opportunity, manage personal wealth more effectively, and potentially pursue a career in finance or investment banking."
    ],
    learn: ["Financial statement analysis", "Investment valuation methods", "Portfolio diversification", "Risk management strategies", "Stock market fundamentals", "Personal finance planning"],
    curriculumMeta: "11 sections • 110 lectures • 38h total length",
    curriculum: [
      { title: "Section 1: Financial Fundamentals", meta: "8 lectures • 3h 00m", lectures: [{ icon: "play-circle", name: "How Financial Markets Work", time: "18:00" }, { icon: "play-circle", name: "Reading Balance Sheets", time: "28:00" }, { icon: "play-circle", name: "Income Statement Analysis", time: "25:00" }] },
      { title: "Section 2: Investment Valuation", meta: "12 lectures • 4h 30m", lectures: [{ icon: "play-circle", name: "DCF Valuation Model", time: "40:00" }, { icon: "play-circle", name: "Comparable Company Analysis", time: "35:00" }] },
      { title: "Section 3: Portfolio Management", meta: "10 lectures • 3h 45m", lectures: [{ icon: "play-circle", name: "Modern Portfolio Theory", time: "30:00" }, { icon: "play-circle", name: "Asset Allocation Strategies", time: "28:00" }] },
      { title: "Section 4: Risk Management", meta: "8 lectures • 2h 45m", lectures: [{ icon: "play-circle", name: "Understanding Investment Risk", time: "22:00" }, { icon: "play-circle", name: "Hedging Strategies", time: "30:00" }] }
    ],
    instructorTitle: "CFA Charterholder & Investment Analyst",
    instructorRating: "4.7 Instructor Rating", instructorStudents: "12,900 Students", instructorCourses: "5 Courses",
    instructorBio: "Robert Taylor is a CFA Charterholder and investment analyst with 14 years of experience in equity research, portfolio management, and corporate finance. He has worked at Goldman Sachs and Morgan Stanley and now dedicates his time to making professional finance education accessible to everyone.",
    reviewScore: "4.6",
    ratingBreakdown: [{ stars: "5 stars", pct: 67 }, { stars: "4 stars", pct: 23 }, { stars: "3 stars", pct: 7 }, { stars: "2 stars", pct: 2 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=110", name: "Deepak Joshi", stars: 5, time: "2 weeks ago", text: "Robert brings real Wall Street experience into this course. The DCF modelling section is incredibly detailed. I now analyze stocks with confidence." },
      { img: "https://i.pravatar.cc/50?img=112", name: "Caroline Smith", stars: 4, time: "1 month ago", text: "Great course for learning fundamental analysis. The explanations are clear and the real company examples make it very relatable. Highly recommend!" },
      { img: "https://i.pravatar.cc/50?img=114", name: "Ishaan Gupta", stars: 5, time: "3 months ago", text: "This course changed how I think about money. I went from a complete beginner to managing my own investment portfolio confidently. Thank you Robert!" }
    ]
  },
  {
    id: 11,
    title: "Cloud Computing with AWS",
    sectionTitle: "Section 1: Cloud Computing Basics",
    description: "Master Amazon Web Services and cloud architecture to deploy, manage, and scale applications with AWS.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=450&fit=crop",
    price: "₹114.99", rating: 4.9, duration: "52 hours", level: "Advanced",
    students: "9,630", instructor: "Daniel Kim", instructorImg: "https://i.pravatar.cc/120?img=35",
    instructorThumb: "https://i.pravatar.cc/60?img=35",
    overview: [
      "This comprehensive AWS course prepares you to design, deploy, and scale cloud infrastructure using Amazon Web Services — the world's leading cloud platform used by Netflix, Airbnb, and NASA.",
      "You'll get hands-on experience with EC2, S3, Lambda, RDS, VPC, IAM, and more, building real cloud architectures from scratch and learning cloud security best practices.",
      "By the end, you'll be ready to pass the AWS Solutions Architect Associate exam and take on cloud architect or DevOps engineering roles in the industry."
    ],
    learn: ["AWS core services (EC2, S3, RDS)", "Cloud architecture design", "Serverless with Lambda", "Security and IAM", "Auto scaling and load balancing", "AWS certification prep"],
    curriculumMeta: "14 sections • 150 lectures • 52h total length",
    curriculum: [
      { title: "Section 1: Cloud Computing Basics", meta: "8 lectures • 3h 00m", lectures: [{ icon: "play-circle", name: "What is Cloud Computing?", time: "15:00" }, { icon: "play-circle", name: "AWS Global Infrastructure", time: "20:00" }, { icon: "play-circle", name: "Creating Your AWS Account", time: "12:00" }] },
      { title: "Section 2: Core AWS Services", meta: "14 lectures • 5h 30m", lectures: [{ icon: "play-circle", name: "EC2 Instances Deep Dive", time: "40:00" }, { icon: "play-circle", name: "S3 Storage & Bucket Policies", time: "35:00" }, { icon: "play-circle", name: "RDS Database Setup", time: "30:00" }] },
      { title: "Section 3: Serverless & Lambda", meta: "10 lectures • 3h 45m", lectures: [{ icon: "play-circle", name: "Introduction to Serverless", time: "18:00" }, { icon: "play-circle", name: "Building Lambda Functions", time: "35:00" }] },
      { title: "Section 4: Security & IAM", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "IAM Users, Roles & Policies", time: "30:00" }, { icon: "play-circle", name: "VPC and Network Security", time: "40:00" }] }
    ],
    instructorTitle: "AWS Solutions Architect & Cloud Engineering Lead",
    instructorRating: "4.9 Instructor Rating", instructorStudents: "27,300 Students", instructorCourses: "7 Courses",
    instructorBio: "Daniel Kim is an AWS Certified Solutions Architect Professional and cloud engineering lead with 11 years of experience. He has architected cloud solutions for healthcare, fintech, and e-commerce companies, and is passionate about helping engineers pass AWS certifications.",
    reviewScore: "4.9",
    ratingBreakdown: [{ stars: "5 stars", pct: 86 }, { stars: "4 stars", pct: 11 }, { stars: "3 stars", pct: 2 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 0 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=120", name: "Aditya Rao", stars: 5, time: "1 week ago", text: "Daniel's AWS course is hands down the best I've taken. Passed my Solutions Architect exam on the first attempt! The hands-on labs are invaluable." },
      { img: "https://i.pravatar.cc/50?img=122", name: "Emma Wilson", stars: 5, time: "4 weeks ago", text: "Incredible depth on all the core AWS services. I now architect cloud solutions at my company with confidence. This course paid for itself 100x over." },
      { img: "https://i.pravatar.cc/50?img=124", name: "Nikhil Sharma", stars: 4, time: "2 months ago", text: "Very comprehensive course. Daniel explains complex networking and IAM concepts clearly. The Lambda and serverless section was especially excellent." }
    ]
  },
  {
    id: 12,
    title: "Data Visualization with Tableau",
    sectionTitle: "Section 1: Introduction to Tableau",
    description: "Create stunning data visualizations and interactive dashboards with Tableau to turn raw data into compelling stories.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop",
    price: "₹64.99", rating: 4.7, duration: "25 hours", level: "Beginner",
    students: "6,200", instructor: "Lisa Brown", instructorImg: "https://i.pravatar.cc/120?img=40",
    instructorThumb: "https://i.pravatar.cc/60?img=40",
    overview: [
      "This course teaches you to harness the full power of Tableau — the world's most popular data visualization tool — to create interactive charts, maps, and dashboards without writing code.",
      "You'll learn how to connect to various data sources, clean data using Tableau Prep, apply calculated fields, and design executive-level dashboards that tell powerful data stories.",
      "By the end, you'll have built a professional Tableau portfolio and be ready to apply for data analyst or business intelligence roles at leading companies."
    ],
    learn: ["Tableau interface and tools", "Connecting to data sources", "Building charts and graphs", "Creating interactive dashboards", "Filters and parameters", "Publishing and sharing"],
    curriculumMeta: "8 sections • 70 lectures • 25h total length",
    curriculum: [
      { title: "Section 1: Introduction to Tableau", meta: "6 lectures • 2h 00m", lectures: [{ icon: "play-circle", name: "Getting Started with Tableau Desktop", time: "15:00" }, { icon: "play-circle", name: "Connecting to Data Sources", time: "20:00" }, { icon: "play-circle", name: "Your First Visualization", time: "18:00" }] },
      { title: "Section 2: Charts & Graphs", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Bar, Line & Pie Charts", time: "25:00" }, { icon: "play-circle", name: "Maps and Geospatial Data", time: "30:00" }, { icon: "play-circle", name: "Scatter Plots & Heat Maps", time: "22:00" }] },
      { title: "Section 3: Dashboards", meta: "8 lectures • 3h 00m", lectures: [{ icon: "play-circle", name: "Dashboard Design Best Practices", time: "28:00" }, { icon: "play-circle", name: "Adding Interactive Filters", time: "25:00" }] },
      { title: "Section 4: Advanced Features", meta: "6 lectures • 2h 15m", lectures: [{ icon: "play-circle", name: "Calculated Fields & LOD Expressions", time: "35:00" }, { icon: "play-circle", name: "Publishing to Tableau Public", time: "15:00" }] }
    ],
    instructorTitle: "Business Intelligence Analyst & Tableau Certified Expert",
    instructorRating: "4.7 Instructor Rating", instructorStudents: "16,500 Students", instructorCourses: "5 Courses",
    instructorBio: "Lisa Brown is a Tableau Certified Expert and business intelligence analyst with 9 years of experience helping organizations visualize and understand their data. She has built dashboards for healthcare, retail, and financial services companies that are used by C-suite executives globally.",
    reviewScore: "4.7",
    ratingBreakdown: [{ stars: "5 stars", pct: 74 }, { stars: "4 stars", pct: 18 }, { stars: "3 stars", pct: 6 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=130", name: "Meera Pillai", stars: 5, time: "3 days ago", text: "Lisa makes Tableau so easy to learn! I went from Excel charts to professional Tableau dashboards in just 2 weeks. My team was blown away." },
      { img: "https://i.pravatar.cc/50?img=132", name: "Jason Tran", stars: 4, time: "2 weeks ago", text: "Very practical course with great real-world datasets. The dashboard section is particularly strong. I now create executive reports in Tableau every week." },
      { img: "https://i.pravatar.cc/50?img=134", name: "Fatima Al-Hassan", stars: 5, time: "6 weeks ago", text: "Perfect Tableau course for beginners. Lisa explains every concept patiently and clearly. I published my first dashboard on Tableau Public within a month!" }
    ]
  },
  {
    id: 13,
    title: "Motion Graphics & Animation",
    sectionTitle: "Section 1: Animation Fundamentals",
    description: "Create professional motion graphics and animations for video, web, and social media using Adobe After Effects.",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&h=450&fit=crop",
    price: "₹89.99", rating: 4.8, duration: "42 hours", level: "Intermediate",
    students: "4,890", instructor: "Chris Martinez", instructorImg: "https://i.pravatar.cc/120?img=45",
    instructorThumb: "https://i.pravatar.cc/60?img=45",
    overview: [
      "This course is your gateway to the world of professional motion graphics. Learn to animate logos, create stunning title sequences, and produce broadcast-quality animations using Adobe After Effects.",
      "You'll master keyframing, motion paths, particle effects, 3D layers, and green screen compositing — covering all the techniques used by motion designers at top studios and agencies.",
      "By the end, you'll have a showreel of professional animation projects and the skills to work as a motion graphics designer for TV, film, YouTube, or advertising."
    ],
    learn: ["Animation principles", "Adobe After Effects", "Motion graphics design", "Video compositing", "Kinetic typography", "Exporting for different platforms"],
    curriculumMeta: "12 sections • 125 lectures • 42h total length",
    curriculum: [
      { title: "Section 1: Animation Fundamentals", meta: "8 lectures • 3h 00m", lectures: [{ icon: "play-circle", name: "The 12 Principles of Animation", time: "20:00" }, { icon: "play-circle", name: "After Effects Interface", time: "18:00" }, { icon: "play-circle", name: "Keyframes and Motion Paths", time: "28:00" }] },
      { title: "Section 2: Text & Typography Animation", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Kinetic Typography Techniques", time: "35:00" }, { icon: "play-circle", name: "Text Animators & Presets", time: "25:00" }] },
      { title: "Section 3: Visual Effects", meta: "12 lectures • 4h 30m", lectures: [{ icon: "play-circle", name: "Particle Effects & Simulations", time: "40:00" }, { icon: "play-circle", name: "Green Screen Compositing", time: "35:00" }] },
      { title: "Section 4: 3D & Advanced Techniques", meta: "10 lectures • 3h 45m", lectures: [{ icon: "play-circle", name: "Working with 3D Layers", time: "38:00" }, { icon: "play-circle", name: "Camera Animation", time: "30:00" }] }
    ],
    instructorTitle: "Motion Designer & Visual Effects Artist",
    instructorRating: "4.8 Instructor Rating", instructorStudents: "11,600 Students", instructorCourses: "6 Courses",
    instructorBio: "Chris Martinez is a motion designer and VFX artist with 11 years of experience working on commercials, music videos, and Netflix productions. He has won multiple industry awards for his motion graphics work and is passionate about teaching creative professionals to animate with impact.",
    reviewScore: "4.8",
    ratingBreakdown: [{ stars: "5 stars", pct: 79 }, { stars: "4 stars", pct: 15 }, { stars: "3 stars", pct: 4 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=140", name: "Yuki Tanaka", stars: 5, time: "1 week ago", text: "Chris's course is pure gold for any aspiring motion designer. The VFX and compositing sections are especially mind-blowing. My animations look professional now!" },
      { img: "https://i.pravatar.cc/50?img=142", name: "Diego Flores", stars: 5, time: "3 weeks ago", text: "Incredible course! I went from knowing nothing about After Effects to creating title sequences for YouTube clients. The kinetic typography section was my favorite." },
      { img: "https://i.pravatar.cc/50?img=144", name: "Nina Kowalski", stars: 4, time: "2 months ago", text: "Very well taught course with great projects. Chris explains complex animation concepts in a way that's easy to follow. Highly recommend for creative professionals." }
    ]
  },
  {
    id: 14,
    title: "Project Management Professional",
    sectionTitle: "Section 1: Project Management Overview",
    description: "Master Agile, Scrum, and PMP methodologies to deliver projects on time, within scope and budget.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=450&fit=crop",
    price: "₹109.99", rating: 4.9, duration: "48 hours", level: "Advanced",
    students: "7,340", instructor: "Amanda White", instructorImg: "https://i.pravatar.cc/120?img=50",
    instructorThumb: "https://i.pravatar.cc/60?img=50",
    overview: [
      "This advanced course prepares you for the PMP certification and gives you the real-world project management skills used by top professionals at Google, Boeing, and global consulting firms.",
      "You'll learn how to manage complex projects using both traditional Waterfall and Agile methodologies, master risk management, and lead teams through every stage of the project lifecycle.",
      "By the end, you'll be fully prepared for the PMP exam, equipped with templates and frameworks you can immediately apply to deliver projects on time, on scope, and on budget."
    ],
    learn: ["Project lifecycle management", "Agile and Scrum methodology", "Risk and stakeholder management", "Budgeting and scheduling", "Team leadership skills", "PMP exam preparation"],
    curriculumMeta: "13 sections • 145 lectures • 48h total length",
    curriculum: [
      { title: "Section 1: Project Management Overview", meta: "8 lectures • 3h 00m", lectures: [{ icon: "play-circle", name: "What is Project Management?", time: "15:00" }, { icon: "play-circle", name: "The Project Lifecycle", time: "22:00" }, { icon: "play-circle", name: "PMBOK Guide Overview", time: "28:00" }] },
      { title: "Section 2: Agile & Scrum", meta: "12 lectures • 4h 30m", lectures: [{ icon: "play-circle", name: "Agile Manifesto & Principles", time: "18:00" }, { icon: "play-circle", name: "Scrum Framework Deep Dive", time: "35:00" }, { icon: "play-circle", name: "Running Sprint Planning & Retrospectives", time: "30:00" }] },
      { title: "Section 3: Risk Management", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Identifying and Assessing Risks", time: "28:00" }, { icon: "play-circle", name: "Risk Response Strategies", time: "25:00" }] },
      { title: "Section 4: PMP Exam Prep", meta: "12 lectures • 4h 15m", lectures: [{ icon: "play-circle", name: "PMP Exam Format & Tips", time: "20:00" }, { icon: "play-circle", name: "Practice Questions & Mock Exams", time: "45:00" }] }
    ],
    instructorTitle: "PMP Certified Project Manager & Agile Coach",
    instructorRating: "4.9 Instructor Rating", instructorStudents: "19,200 Students", instructorCourses: "8 Courses",
    instructorBio: "Amanda White is a PMP-certified project manager and Agile coach with 16 years of experience managing multimillion-dollar projects in tech, construction, and healthcare. She is a PMI Authorized Training Partner instructor and has helped over 2,000 students pass their PMP exam.",
    reviewScore: "4.9",
    ratingBreakdown: [{ stars: "5 stars", pct: 84 }, { stars: "4 stars", pct: 13 }, { stars: "3 stars", pct: 2 }, { stars: "2 stars", pct: 1 }, { stars: "1 star", pct: 0 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=150", name: "Suresh Reddy", stars: 5, time: "2 weeks ago", text: "Amanda is the best PM instructor I've encountered. Passed my PMP exam on the first try thanks to her clear explanations and mock exams. Life-changing course!" },
      { img: "https://i.pravatar.cc/50?img=152", name: "Rachel Thompson", stars: 5, time: "1 month ago", text: "The Agile and Scrum sections are outstanding. I now run sprint ceremonies with confidence and my team's productivity has visibly improved." },
      { img: "https://i.pravatar.cc/50?img=154", name: "Faisal Khan", stars: 4, time: "3 months ago", text: "Very comprehensive and well-structured course. The risk management modules are especially valuable. Great preparation for both the PMP exam and real projects." }
    ]
  },
  {
    id: 15,
    title: "Cybersecurity Fundamentals",
    sectionTitle: "Section 1: Introduction to Cybersecurity",
    description: "Learn the fundamentals of cybersecurity, ethical hacking, and network defense to protect systems against modern threats.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=450&fit=crop",
    price: "₹79.99", rating: 4.6, duration: "35 hours", level: "Beginner",
    students: "10,150", instructor: "Kevin Johnson", instructorImg: "https://i.pravatar.cc/120?img=55",
    instructorThumb: "https://i.pravatar.cc/60?img=55",
    overview: [
      "This course introduces you to the rapidly growing world of cybersecurity. Learn how attackers think, how systems are compromised, and most importantly — how to defend against modern cyber threats.",
      "You'll cover network security fundamentals, ethical hacking techniques, cryptography, and incident response using industry-standard tools like Wireshark, Metasploit, and Kali Linux.",
      "By the end, you'll have a solid cybersecurity foundation, hands-on experience with real security tools, and be prepared to pursue CompTIA Security+ or CEH certifications."
    ],
    learn: ["Cybersecurity concepts and threats", "Network security basics", "Ethical hacking introduction", "Cryptography fundamentals", "Security tools and practices", "Incident response basics"],
    curriculumMeta: "11 sections • 115 lectures • 35h total length",
    curriculum: [
      { title: "Section 1: Introduction to Cybersecurity", meta: "8 lectures • 2h 45m", lectures: [{ icon: "play-circle", name: "What is Cybersecurity?", time: "12:00" }, { icon: "play-circle", name: "Types of Cyber Threats", time: "20:00" }, { icon: "play-circle", name: "The CIA Triad", time: "18:00" }] },
      { title: "Section 2: Network Security", meta: "12 lectures • 4h 30m", lectures: [{ icon: "play-circle", name: "TCP/IP and Network Protocols", time: "30:00" }, { icon: "play-circle", name: "Firewalls and IDS/IPS Systems", time: "28:00" }, { icon: "play-circle", name: "Wireshark Packet Analysis", time: "35:00" }] },
      { title: "Section 3: Ethical Hacking", meta: "10 lectures • 3h 30m", lectures: [{ icon: "play-circle", name: "Introduction to Penetration Testing", time: "22:00" }, { icon: "play-circle", name: "Kali Linux Setup", time: "18:00" }, { icon: "play-circle", name: "Vulnerability Scanning with Nmap", time: "30:00" }] },
      { title: "Section 4: Cryptography & Incident Response", meta: "8 lectures • 2h 45m", lectures: [{ icon: "play-circle", name: "Symmetric & Asymmetric Encryption", time: "28:00" }, { icon: "play-circle", name: "Incident Response Playbook", time: "25:00" }] }
    ],
    instructorTitle: "Certified Ethical Hacker & Security Engineer",
    instructorRating: "4.7 Instructor Rating", instructorStudents: "24,800 Students", instructorCourses: "7 Courses",
    instructorBio: "Kevin Johnson is a Certified Ethical Hacker (CEH) and security engineer with 13 years of experience in penetration testing and network defense. He has worked with government agencies and Fortune 500 companies to identify vulnerabilities and strengthen their security posture.",
    reviewScore: "4.6",
    ratingBreakdown: [{ stars: "5 stars", pct: 68 }, { stars: "4 stars", pct: 21 }, { stars: "3 stars", pct: 8 }, { stars: "2 stars", pct: 2 }, { stars: "1 star", pct: 1 }],
    reviews: [
      { img: "https://i.pravatar.cc/50?img=160", name: "Amara Osei", stars: 5, time: "1 week ago", text: "Kevin's course opened my eyes to how vulnerable systems really are. The ethical hacking labs are incredibly eye-opening and practical. Fantastic course!" },
      { img: "https://i.pravatar.cc/50?img=162", name: "Ivan Petrov", stars: 4, time: "3 weeks ago", text: "Great introduction to cybersecurity. The network security section is very thorough. I passed my CompTIA Security+ exam after completing this course." },
      { img: "https://i.pravatar.cc/50?img=164", name: "Preethi Rajan", stars: 5, time: "2 months ago", text: "Excellent course for beginners. Kevin explains complex security concepts in simple terms. The Wireshark and Kali Linux demos are especially memorable." }
    ]
  }
];

// ---- Helper functions ----
function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;
  const empty = 5 - Math.ceil(rating);
  return '<i class="bi bi-star-fill"></i>'.repeat(full) +
    (half ? '<i class="bi bi-star-half"></i>' : '') +
    '<i class="bi bi-star"></i>'.repeat(empty);
}

// ---- Load course from URL ----
const params = new URLSearchParams(window.location.search);
const courseId = parseInt(params.get("id"));
const course = courses.find(c => c.id === courseId);

document.addEventListener("DOMContentLoaded", function () {
if (course) {
  // Hero section
  document.getElementById("courseTitle").innerText = course.title;
  document.getElementById("courseDescription").innerText = course.description;
  document.getElementById("courseRating").innerText = course.rating;
  document.getElementById("studentCount").innerText = course.students + " students";
  document.getElementById("courseDuration").innerText = course.duration;
  document.getElementById("courseLevel").innerText = course.level;
  document.getElementById("instructorName").innerText = course.instructor;
  document.getElementById("instructorImage").src = course.instructorThumb;
  if (document.getElementById("courseBreadcrumb")) {
    document.getElementById("courseBreadcrumb").innerText = course.title;
  }

  // Sidebar
  document.querySelector(".course-card-preview img").src = course.image;
  document.querySelector(".current-price").innerText = course.price;

  // Course includes
  const includesList = document.querySelector(".course-includes ul");
  if (includesList) {
    includesList.innerHTML = `
      <li><i class="bi bi-play-circle"></i> ${course.duration} on-demand video</li>
      <li><i class="bi bi-file-earmark-text"></i> Downloadable resources</li>
      <li><i class="bi bi-code-square"></i> Hands-on exercises</li>
      <li><i class="bi bi-infinity"></i> Full lifetime access</li>
      <li><i class="bi bi-phone"></i> Access on mobile and desktop</li>
      <li><i class="bi bi-trophy"></i> Certificate of completion</li>
    `;
  }

  // What You'll Learn — uses the dedicated #learnGrid ID
  const learnGrid = document.getElementById("learnGrid");
  if (learnGrid) {
    learnGrid.innerHTML = course.learn.map(item => `
      <div class="col-md-6">
        <div class="learning-item">
          <i class="bi bi-check-circle-fill"></i>
          <span>${item}</span>
        </div>
      </div>
    `).join("");
  }

  // Course Overview
  if (document.getElementById("overviewP1")) {
    document.getElementById("overviewP1").innerText = course.overview[0];
    document.getElementById("overviewP2").innerText = course.overview[1];
    document.getElementById("overviewP3").innerText = course.overview[2];
  }

  // Curriculum
  const curriculumMeta = document.getElementById("curriculumMeta");
  if (curriculumMeta) curriculumMeta.innerText = course.curriculumMeta;

  const accordion = document.getElementById("curriculumAccordion");
  if (accordion) {
    accordion.innerHTML = course.curriculum.map((section, i) => `
      <div class="accordion-item">
        <h2 class="accordion-header">
          <button class="accordion-button ${i > 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#sec${i+1}">
            <div class="section-header">
              <span class="section-title">${section.title}</span>
              <span class="section-meta">${section.meta}</span>
            </div>
          </button>
        </h2>
        <div id="sec${i+1}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" data-bs-parent="#curriculumAccordion">
          <div class="accordion-body">
            ${section.lectures.map(l => `
              <div class="lecture-item">
                <i class="bi bi-${l.icon}"></i>
                <span>${l.name}</span>
                <span class="lecture-duration">${l.time}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `).join("");
  }

  // Instructor
  if (document.getElementById("instructorDetailImage")) {
    document.getElementById("instructorDetailImage").src = course.instructorImg;
    document.getElementById("instructorDetailName").innerText = course.instructor;
    document.getElementById("instructorTitle").innerText = course.instructorTitle;
    document.getElementById("instructorRating").innerText = course.instructorRating;
    document.getElementById("instructorStudents").innerText = course.instructorStudents;
    document.getElementById("instructorCourses").innerText = course.instructorCourses;
    document.getElementById("instructorBio").innerText = course.instructorBio;
  }

  // Reviews
  if (document.getElementById("reviewScore")) {
    document.getElementById("reviewScore").innerText = course.reviewScore;
    document.getElementById("reviewStars").innerHTML = generateStars(parseFloat(course.reviewScore));

    document.getElementById("ratingBreakdown").innerHTML = course.ratingBreakdown.map(r => `
      <div class="rating-bar-item">
        <span>${r.stars}</span>
        <div class="progress"><div class="progress-bar" style="width: ${r.pct}%"></div></div>
        <span>${r.pct}%</span>
      </div>
    `).join("");

    document.getElementById("reviewsList").innerHTML = course.reviews.map(r => `
      <div class="review-item">
        <div class="review-header">
          <img src="${r.img}" alt="${r.name}">
          <div>
            <h4>${r.name}</h4>
            <div class="review-meta">
              <div class="review-stars">${generateStars(r.stars)}</div>
              <span>${r.time}</span>
            </div>
          </div>
        </div>
        <p class="review-text">${r.text}</p>
      </div>
    `).join("");
  }

} else {
  console.warn("Course with ID " + courseId + " not found.");
}
}); // end DOMContentLoaded
