export const portfolio = {
  name: 'Abhinav Jha',
  role: 'Computer Science Engineering student',
  headline: 'Curious by nature. Building with purpose.',
  introduction:
    'I’m a Computer Science Engineering student at Chandigarh University, drawn to thoughtful software, practical AI, and the details that make an idea genuinely useful.',
  about:
    'I enjoy taking a problem apart, learning the tools behind it, and turning what I learn into something people can try. My work so far spans Python, machine learning, and full-stack development—from a gaze-controlled cursor to explainable health-risk prediction. I’m still learning, and I bring that curiosity to every build.',
  university: 'Chandigarh University',
  degree: "Bachelor's in Computer Science",
  graduation: 'Expected June 2027',
  academic: {
    semester: '',
    cgpa: '',
  },
  email: 'abhinavjha14200@gmail.com',
  phone: '+91 8960010403',
  githubUsername: 'Abhinav04-ai',
  githubUrl: 'https://github.com/Abhinav04-ai',
  linkedinUrl: 'https://www.linkedin.com/in/abhinav-jha-bb2b22346',
  photo: '/profile-photo.jpeg',
  resume: '/resume.pdf',
  repositoryCacheMinutes: 10,
  projectNotes: {
    EyeCursor:
      'A hands-free cursor-control system that maps real-time iris position to screen coordinates using gaze-detection algorithms.',
    'LIFESTYLE-DISEASE-AI':
      'A Streamlit app for diabetes and heart-disease risk prediction, using SHAP to explain individual predictions in plain language.',
    JARVIS:
      'A desktop voice assistant for queries, app launching, and system commands, built with an Electron interface and a Python FastAPI backend.',
  } as Record<string, string>,
  educationDetails: [
    'Data Structures & Algorithms',
    'Artificial Intelligence',
    'Machine Learning',
    'Databases',
    'Networking',
  ],
  skills: [
    {
      category: 'Programming & foundations',
      items: ['Python', 'Data Structures & Algorithms'],
    },
    {
      category: 'Web & application development',
      items: ['React.js', 'Node.js', 'Full-stack web development', 'Electron.js', 'FastAPI'],
    },
    {
      category: 'AI & machine learning',
      items: ['Artificial Intelligence', 'Machine Learning', 'OpenCV', 'MediaPipe', 'XGBoost', 'SHAP'],
    },
    {
      category: 'Tools & libraries',
      items: ['Streamlit', 'PyAutoGUI', 'Claude API'],
    },
  ],
  leadership: [
    {
      title: 'NCC Cadet',
      detail: 'B & C Certificate holder; leadership and discipline training.',
      date: '2026',
    },
    {
      title: 'Yuva Pratibha Volunteer',
      detail: 'Appreciation Certificate — SEVADEEP NGO.',
      date: '2024–2025',
    },
  ],
  certifications: [
    {
      title: 'NCC B & C Certificate',
      organization: 'National Cadet Corps',
      date: '2026',
      verificationUrl: 'https://drive.google.com/file/d/1rwoTFQLrgcbkZ-mKTCnX72DzdxjTgtcr/view?usp=sharing',
    },
  ],
  recognition: [
    {
      title: 'Story Telling & Group Discussion',
      organization: 'Tech Chronicles · AIML Department',
      detail: '1st position',
      date: '2025',
    },
    {
      title: 'Heritage Quiz',
      organization: 'Ministry of Heritage & Culture · Online',
      detail: 'Bronze medal',
      date: '2025',
    },
    {
      title: 'Inter-Department Theatre',
      organization: 'Chandigarh University',
      detail: '2nd position',
      date: '2025',
    },
  ],
  research: {
    title: 'Early Prediction of Lifestyle Diseases Using Explainable ML',
    detail: 'Research paper completed; publication pending.',
    date: '2026',
  },
} as const

export type PortfolioConfig = typeof portfolio
