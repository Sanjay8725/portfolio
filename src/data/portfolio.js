// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Sanjay S',
  email: 'sanjaysankar221@gmail.com',
  phone: '+91 90432 69106',
  phoneHref: 'tel:+919043269106',
  github: 'https://github.com/Sanjay8725',
  linkedin: 'https://linkedin.com/in/sanajay221/',
  resume: 'Sanjay_S_Resume.pdf', // file in /public
}

export const navLinks = [
  { id: 'home', label: 'Home', layer: 'frontend' },
  { id: 'about', label: 'About', layer: 'frontend' },
  { id: 'skills', label: 'Skills', layer: 'frontend' },
  { id: 'experience', label: 'Experience', layer: 'backend' },
  { id: 'projects', label: 'Projects', layer: 'backend' },
  { id: 'education', label: 'Education', layer: 'data' },
  { id: 'contact', label: 'Contact', layer: 'data' },
]

export const facts = [
  ['Role', 'Full Stack Developer'],
  ['Focus', 'React · Node · Spring Boot'],
  ['Education', 'B.E. CSE, 2023–2027'],
  ['Phone', profile.phone],
  ['Email', profile.email],
]

export const skillGroups = [
  { key: 'fe', title: 'Frontend', items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'JavaScript (ES6+)', 'Flutter', 'Dart'] },
  { key: 'be', title: 'Backend & Cloud', items: ['Node.js', 'Express.js', 'Java (Spring Boot)', 'Cloud Deployment & Storage'] },
  { key: 'da', title: 'Databases', items: ['MySQL', 'MongoDB', 'Supabase'] },
  { key: 'to', title: 'Tools & Practices', items: ['Git / GitHub', 'CI/CD', 'Postman', 'REST APIs', 'JWT Auth', 'Gemini API', 'Agile'] },
]

export const experience = [
  {
    role: 'Full Stack Intern',
    dates: 'Nov 2025 – Dec 2025',
    company: 'Cognifyz Technologies',
    tags: ['Agile', 'REST APIs', 'Git/GitHub'],
    bullets: [
      'Delivered 100% of all 6 assigned full-stack tasks ahead of schedule within an Agile team.',
      'Developed responsive frontend interfaces, improving cross-browser compatibility and layout performance.',
      'Implemented secure database connectivity and comprehensive REST API integration.',
      'Applied Git/GitHub version control to manage application code repositories seamlessly.',
    ],
  },
  {
    role: 'Full Stack Intern',
    dates: 'Jun 2025 – Jul 2025',
    company: 'Accent Techno Soft',
    tags: ['React.js', 'Node.js', 'MySQL'],
    bullets: [
      'Built real-world web applications end to end within structured timelines.',
      'Engineered an Expense Tracker app with full CRUD operations for user financial activity.',
      'Optimized backend MySQL queries, reducing execution times during local testing.',
      'Connected Node.js/Express.js servers with React.js components for seamless user workflows.',
    ],
  },
  {
    role: 'Intern',
    dates: 'Jan 2025 – Jun 2025',
    company: 'Draupathi IT Solutions',
    tags: [],
    bullets: [
      'Participated in software development activities and completed assigned technical tasks.',
      'Practiced debugging and troubleshooting to identify and resolve implementation issues.',
      'Collaborated with team members to complete development activities according to project requirements.',
    ],
  },
]

// `variant` picks the colour strip on top of the card: web | ai | static | ml
export const projects = [
  {
    variant: 'web',
    strip: 3,
    title: 'Seamless Event Management System',
    role: 'Full Stack Web Project',
    desc: 'A web-based event management system to organize events, manage registrations, and maintain participant information, with separate portals for administrators, organizers, and attendees.',
    features: [
      'Created Admin, Organizer, and Attendee portals.',
      'Implemented event creation, registration, and participant management.',
      'Added event scheduling, notifications, and feedback features.',
      'Developed responsive pages for easy access across devices.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
  },
  {
    variant: 'web',
    strip: 3,
    title: 'Digital Asset Management System',
    role: 'MERN Stack Project',
    desc: 'A web application to upload, store, organize, and manage digital files in one place, helping users access and search their digital assets through a simple, user-friendly interface.',
    features: [
      'Implemented digital file uploading and storage management.',
      'Created options to organize, search, and access files.',
      'Developed reusable frontend components for better usability.',
      'Integrated frontend and backend for file management operations.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'MongoDB'],
  },
  {
    variant: 'ai',
    strip: 2,
    title: 'AI-Powered Mental Health Chat Assistant',
    role: 'AI & Mobile Application',
    desc: 'An AI-powered mobile application that provides conversational emotional support, using an AI model API to generate responses while helping users monitor their moods and keep chat history.',
    features: [
      'Implemented user registration, login, and profile management.',
      'Integrated AI-powered chatbot functionality.',
      'Added mood tracking and chat history management.',
      'Implemented emergency contact management and safety validation.',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'Gemini API'],
  },
  {
    variant: 'static',
    strip: 1,
    title: 'Bike Showroom Management System',
    role: 'Web Development Project',
    desc: 'A web-based bike showroom application that displays different bike models and their details, helping customers explore available bikes, view specifications, and compare prices through a simple interface.',
    features: [
      'Designed an attractive bike showroom website.',
      'Displayed bike models, specifications, and pricing details.',
      'Created responsive web pages for better user experience.',
      'Organized bike information for easy browsing.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    variant: 'ml',
    strip: 1,
    title: 'Chemical Adsorbent Prediction System',
    role: 'Machine Learning',
    desc: 'A predictive ML model estimating chemical adsorbent removal efficiency from raw input variables. Ran the full pipeline — preprocessing, feature engineering, and training — to reach high validation accuracy while minimizing prediction error.',
    features: [],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Cloud Computing'],
  },
]

export const education = {
  degree: 'B.E. Computer Science & Engineering',
  school: 'Paavai Engineering College',
  duration: '2023 – 2027',
  cgpa: '7.5 / 10',
}
