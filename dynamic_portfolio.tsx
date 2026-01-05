import React, { useState, useEffect } from 'react';
import { User, Code, Award, Briefcase, Menu, X, Mail, Github, Linkedin, ChevronDown, MessageCircle, Instagram } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('welcome');
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentText, setCurrentText] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const slidingTexts = [
    'Full Stack Developer',
    'React Enthusiast',
    'Python Expert',
    'Problem Solver',
    'Creative Coder'
  ];

  const [portfolioData, setPortfolioData] = useState({
    profile: {
      name: 'John Doe',
      title: 'Full Stack Developer',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      description: 'Passionate developer with expertise in building dynamic web applications using modern technologies. I love creating elegant solutions to complex problems.',
      email: 'john.doe@example.com',
      github: 'johndoe',
      linkedin: 'johndoe',
      discord: 'johndoe#1234',
      instagram: 'johndoe'
    },
    about: 'I am a dedicated full stack developer with 5+ years of experience in creating scalable web applications. My journey in tech started with a curiosity about how things work, and has evolved into a passion for building products that make a difference. I believe in clean code, continuous learning, and collaborative development.',
    languages: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'SQL', level: 85 }
    ],
    tools: [
      { name: 'React', category: 'Frontend', icon: '⚛️' },
      { name: 'Flask', category: 'Backend', icon: '🌶️' },
      { name: 'Django', category: 'Backend', icon: '🎸' },
      { name: 'Node.js', category: 'Backend', icon: '🟢' },
      { name: 'PostgreSQL', category: 'Database', icon: '🐘' },
      { name: 'MongoDB', category: 'Database', icon: '🍃' },
      { name: 'Docker', category: 'DevOps', icon: '🐋' },
      { name: 'Git', category: 'Version Control', icon: '📦' }
    ],
    certificates: [
      { name: 'AWS Certified Developer', issuer: 'Amazon', year: 2024 },
      { name: 'React Professional', issuer: 'Meta', year: 2023 },
      { name: 'Python Advanced', issuer: 'Google', year: 2023 }
    ],
    projects: [
      {
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce solution with payment integration',
        technologies: ['React', 'Flask', 'PostgreSQL', 'Stripe'],
        link: '#'
      },
      {
        title: 'Task Management App',
        description: 'Collaborative task management with real-time updates',
        technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
        link: '#'
      },
      {
        title: 'Portfolio Generator',
        description: 'Dynamic portfolio builder for developers',
        technologies: ['Python', 'Django', 'React', 'TailwindCSS'],
        link: '#'
      }
    ]
  });

  // Typing effect for sliding text
  useEffect(() => {
    const currentFullText = slidingTexts[currentText];
    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText === currentFullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentText((prev) => (prev + 1) % slidingTexts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentText]);

  const WelcomeSection = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-red-950 to-red-900 p-8 relative">
      <div className="max-w-4xl w-full text-center z-10">
        <div className="mb-8 flex justify-center">
          <img 
            src={portfolioData.profile.photo} 
            alt={portfolioData.profile.name}
            className="w-56 h-56 rounded-full object-cover border-8 border-white shadow-2xl"
          />
        </div>
        <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-lg">
          {portfolioData.profile.name}
        </h1>
        <div className="h-16 mb-8">
          <h2 className="text-3xl text-white font-semibold">
            <span className="inline-block min-w-[300px] text-left">
              {displayText}
              <span className="animate-blink">|</span>
            </span>
          </h2>
        </div>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow">
          {portfolioData.profile.description}
        </p>
        <button 
          onClick={() => setActiveSection('main')}
          className="px-10 py-4 bg-white text-red-600 rounded-full font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105 shadow-2xl"
        >
          Enter Portfolio
        </button>
      </div>
      
      <div className="absolute bottom-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white" />
      </div>
    </div>
  );

  const MainSection = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-950 to-black">
      {/* Hero Section with PFP and About */}
      <div className="max-w-6xl mx-auto p-8 pt-24">
        <div className="bg-gray-900 border border-red-900 rounded-3xl shadow-2xl p-12 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
            <div className="flex-shrink-0">
              <img 
                src={portfolioData.profile.photo} 
                alt={portfolioData.profile.name}
                className="w-40 h-40 rounded-full object-cover border-4 border-red-600 shadow-xl"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-4xl font-bold text-white mb-2">
                {portfolioData.profile.name}
              </h2>
              <p className="text-xl text-red-400 font-semibold mb-4">
                {portfolioData.profile.title}
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <a href={`mailto:${portfolioData.profile.email}`} className="p-2 bg-red-900/50 rounded-full hover:bg-red-800 transition">
                  <Mail className="w-5 h-5 text-red-400" />
                </a>
                <a href={`https://github.com/${portfolioData.profile.github}`} className="p-2 bg-red-900/50 rounded-full hover:bg-red-800 transition">
                  <Github className="w-5 h-5 text-red-400" />
                </a>
                <a href={`https://linkedin.com/in/${portfolioData.profile.linkedin}`} className="p-2 bg-red-900/50 rounded-full hover:bg-red-800 transition">
                  <Linkedin className="w-5 h-5 text-red-400" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-red-900 pt-8">
            <h3 className="text-2xl font-bold text-white mb-4">About Me</h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              {portfolioData.about}
            </p>
          </div>
        </div>

        {/* Social Media Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <a 
            href={`mailto:${portfolioData.profile.email}`}
            className="group bg-black border border-gray-800 rounded-xl p-6 hover:border-green-500 transition transform hover:-translate-y-1 flex flex-col items-center gap-3"
          >
            <div className="p-3 bg-gray-900 rounded-full group-hover:bg-green-500/10 transition">
              <Mail className="w-8 h-8 text-green-500" />
            </div>
            <span className="text-white font-semibold">Email</span>
          </a>

          <a 
            href={`https://discord.com/users/${portfolioData.profile.discord}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-black border border-gray-800 rounded-xl p-6 hover:border-green-500 transition transform hover:-translate-y-1 flex flex-col items-center gap-3"
          >
            <div className="p-3 bg-gray-900 rounded-full group-hover:bg-green-500/10 transition">
              <MessageCircle className="w-8 h-8 text-green-500" />
            </div>
            <span className="text-white font-semibold">Discord</span>
          </a>

          <a 
            href={`https://instagram.com/${portfolioData.profile.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-black border border-gray-800 rounded-xl p-6 hover:border-green-500 transition transform hover:-translate-y-1 flex flex-col items-center gap-3"
          >
            <div className="p-3 bg-gray-900 rounded-full group-hover:bg-green-500/10 transition">
              <Instagram className="w-8 h-8 text-green-500" />
            </div>
            <span className="text-white font-semibold">Instagram</span>
          </a>

          <a 
            href={`https://linkedin.com/in/${portfolioData.profile.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-black border border-gray-800 rounded-xl p-6 hover:border-green-500 transition transform hover:-translate-y-1 flex flex-col items-center gap-3"
          >
            <div className="p-3 bg-gray-900 rounded-full group-hover:bg-green-500/10 transition">
              <Linkedin className="w-8 h-8 text-green-500" />
            </div>
            <span className="text-white font-semibold">LinkedIn</span>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <button
            onClick={() => setActiveSection('projects')}
            className="group bg-gray-900 border border-red-900 rounded-2xl shadow-lg hover:shadow-red-900/50 hover:shadow-2xl p-8 transition transform hover:-translate-y-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Briefcase className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Projects</h3>
              <p className="text-gray-400">View my latest work and applications</p>
            </div>
          </button>

          <button
            onClick={() => setActiveSection('certificates')}
            className="group bg-gray-900 border border-red-900 rounded-2xl shadow-lg hover:shadow-red-900/50 hover:shadow-2xl p-8 transition transform hover:-translate-y-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Certificates</h3>
              <p className="text-gray-400">My professional certifications</p>
            </div>
          </button>

          <button
            onClick={() => setActiveSection('tools')}
            className="group bg-gray-900 border border-red-900 rounded-2xl shadow-lg hover:shadow-red-900/50 hover:shadow-2xl p-8 transition transform hover:-translate-y-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Code className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Tools & Skills</h3>
              <p className="text-gray-400">Technologies I work with</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );

  const ProjectsSection = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-950 to-black p-8 pt-24">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={() => setActiveSection('main')}
          className="mb-6 px-4 py-2 bg-gray-900 border border-red-900 rounded-lg shadow hover:shadow-red-900/50 transition text-red-400 font-semibold"
        >
          ← Back
        </button>
        <h2 className="text-5xl font-bold text-white mb-12">My Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, idx) => (
            <div key={idx} className="bg-gray-900 border border-red-900 p-8 rounded-2xl shadow-xl hover:shadow-red-900/50 hover:shadow-2xl transition transform hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
              <p className="text-gray-300 mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-4 py-2 bg-red-900/30 text-red-400 rounded-full text-sm font-semibold border border-red-900">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.link} className="text-red-400 font-bold hover:text-red-300 text-lg">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CertificatesSection = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-950 to-black p-8 pt-24">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={() => setActiveSection('main')}
          className="mb-6 px-4 py-2 bg-gray-900 border border-red-900 rounded-lg shadow hover:shadow-red-900/50 transition text-red-400 font-semibold"
        >
          ← Back
        </button>
        <h2 className="text-5xl font-bold text-white mb-12">Certificates</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.certificates.map((cert, idx) => (
            <div key={idx} className="bg-gray-900 border border-red-900 p-8 rounded-2xl shadow-xl hover:shadow-red-900/50 hover:shadow-2xl transition transform hover:-translate-y-2">
              <Award className="w-16 h-16 text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
              <p className="text-gray-300 font-semibold">{cert.issuer}</p>
              <p className="text-sm text-gray-500 mt-2">{cert.year}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ToolsSection = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-950 to-black p-8 pt-24">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={() => setActiveSection('main')}
          className="mb-6 px-4 py-2 bg-gray-900 border border-red-900 rounded-lg shadow hover:shadow-red-900/50 transition text-red-400 font-semibold"
        >
          ← Back
        </button>
        <h2 className="text-5xl font-bold text-white mb-8">Tools & Skills</h2>
        
        <div className="mb-12">
          <h3 className="text-3xl font-semibold text-white mb-8">Languages</h3>
          <div className="bg-gray-900 border border-red-900 p-8 rounded-2xl shadow-xl">
            {portfolioData.languages.map((lang, idx) => (
              <div key={idx} className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-white text-lg">{lang.name}</span>
                  <span className="text-red-400 font-semibold">{lang.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-red-700 h-4 rounded-full transition-all duration-1000"
                    style={{ width: `${lang.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-semibold text-white mb-8">Technologies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {portfolioData.tools.map((tool, idx) => (
              <div key={idx} className="bg-gray-900 border border-red-900 p-6 rounded-2xl shadow-lg hover:shadow-red-900/50 hover:shadow-xl transition transform hover:-translate-y-2 text-center">
                <div className="text-4xl mb-3">{tool.icon}</div>
                <p className="font-bold text-white text-lg">{tool.name}</p>
                <p className="text-sm text-gray-400 mt-1">{tool.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      {activeSection !== 'welcome' && (
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur shadow-md z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button 
                onClick={() => setActiveSection('main')}
                className="flex-shrink-0 font-bold text-2xl text-indigo-600 hover:text-indigo-700 transition"
              >
                {portfolioData.profile.name}
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Content */}
      <div>
        {activeSection === 'welcome' && <WelcomeSection />}
        {activeSection === 'main' && <MainSection />}
        {activeSection === 'projects' && <ProjectsSection />}
        {activeSection === 'certificates' && <CertificatesSection />}
        {activeSection === 'tools' && <ToolsSection />}
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;