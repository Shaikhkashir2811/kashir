import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Code, Palette, Zap, Award, ExternalLink, ChevronLeft, ChevronRight, XIcon } from 'lucide-react';

   
const testimonialsData = [
  {
    id: 1,
    name: "Anas Shaikh",
    role: "Dynamic 365 Developer",
    image: "/anas.jpeg",
    rating: 4.5,
    feedback: "Working with Kashir was an absolute pleasure! He delivered our laundry software ahead of schedule and exceeded all our expectations. His attention to detail and problem-solving skills are exceptional."
  }
];


function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What{" "}
            <span className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto hover:shadow-xl transition-all duration-300">
          <img
            src={testimonialsData[0].image}
            alt={testimonialsData[0].name}
            className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-sky-400"
          />
          <p className="text-gray-700 italic mb-6">
            “{testimonialsData[0].feedback}”
          </p>
          <h3 className="text-lg font-semibold text-gray-900">
            {testimonialsData[0].name}
          </h3>
          <p className="text-sky-500 text-sm">{testimonialsData[0].role}</p>
        </div>
      </div>
    </section>
  );
}


function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-2xl p-8 text-center">
        {/* Header */}
        <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-gray-900">
          Get in{" "}
          <span className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">
            Touch
          </span>
        </h2>

        <p className="text-gray-600 mb-10 text-lg">
          Let’s connect! You can reach me via email or through my professional
          profiles below.
        </p>

        {/* Contact Options */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Email */}
          <a
            href="mailto:shaikhkashir2876@gmail.com"
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-sky-500 to-teal-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Mail size={22} />
            <span>shaikhkashir2876@gmail.com</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/kashirshaikh" // 🔹 Replace with your LinkedIn URL
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 border-2 border-sky-500 text-sky-600 rounded-lg font-semibold hover:bg-sky-500 hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Linkedin size={22} />
            <span>LinkedIn</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/ShaikhKashir2811" // 🔹 Replace with your GitHub URL
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 border-2 border-teal-500 text-teal-600 rounded-lg font-semibold hover:bg-teal-500 hover:text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Github size={22} />
            <span>GitHub</span>
          </a>
        </div>

        {/* Footer Text */}
        <p className="text-gray-500 mt-10 text-sm">
          I’m always open to collaboration, freelance projects, or tech
          discussions.
        </p>
      </div>
    </section>
  );
}


// Projects Data
const projectsData = [
  {
    id: 1,
    title: "An Auction Platform",
    category: "web",
    type: "Web Application",
    duration: "1 months",
    description: "Full-featured online Auction Platform.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv060nvDvIHX4DCSIhYPCXzAge5dDAQcGC4Q&s",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/Shaikhkashir2811",
    details: "A dynamic online auction platform built with modern web technologies. It allows users to list items, place bids in real time, and track ongoing auctions through an intuitive and responsive interface. The system includes user authentication, product listing management, bidding history tracking, and an admin dashboard for overseeing auctions and users. Optimized for performance and scalability, the platform ensures a seamless experience for both buyers and sellers.",
    gallery: [
      "/bid1.png",
      "/bid2.png",
      "/bid3.png",
      "/bid4.png",
      "/bid5.png",
      "/bid6.png",
    ]
  },
  {
    id: 2,
    title: "Laundry Management System",
    category: "desktop",
    type: "Desktop Application",
    duration: "1 months",
    description: "Cross-platform desktop app for Laundry management",
    image: "https://softwaresindemand.com/assets/images/subcategory_banner/66fe8e20c927d1727958560.png",
    technologies: ["Electron", "Html", "CSS", "JavaScript", "PostgreSQL"],
    github: "https://github.com/Shaikhkashir2811",
    details: "A robust desktop application designed to streamline laundry business operations across multiple outlets. Built with Electron for cross-platform compatibility, the app handles the full order lifecycle — from pickup scheduling and item tagging to washing, ironing, quality checks, and delivery.",
    gallery: [
      "/Laundry1.png",
      "/Laundry2.png",
      "/Laundry3.png",
      "/Laundry4.png",
      "/Laundry5.png",
      "/Laundry6.png",
      "/Laundry7.png",

    ]
  },
  {
    id: 3,
    title: "Crypto Sentiment Analyzer",
    category: "Web",
    type: "Web Application",
    duration: "1.5 months",
    description: "Crypto Sentiment Analyzer using yfinance",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgu5lNPNBJNQz7i97hSQtFq8E6UXUAg7_l_g&s",
    technologies: ["Html", "CSS", "JavaScript", "Ajax", "Django"],
    github: "https://github.com/Shaikhkashir2811",
    details: "A powerful web application built to analyze and visualize real-time cryptocurrency sentiment from news and social media sources. Developed with Electron for cross-platform support, it leverages natural language processing (NLP) to gauge market mood — categorizing sentiments as positive, negative, or neutral. The app features interactive dashboards, live crypto trend tracking, and historical sentiment comparison to help traders make data-driven investment decisions.",
    gallery: [
      "crp1 (1).jpeg",
      "crp1 (2).jpeg",
      "crp1 (3).jpeg",
      "crp1 (4).jpeg",
      "crp1 (5).jpeg",
      "crp1 (6).jpeg",
      "crp1 (7).jpeg",

    ]
  },
  {
    id: 4,
    title: "Mojito ",
    category: "web",
    type: "Web Application",
    duration: "2 weeks",
    description: "Using Gsap and react.",
    image: "/moc1.png",
    technologies: ["Html", "CSS", "React", "Gsap"],
    github: "https://github.com/Shaikhkashir2811",
    details: "A refreshing and interactive Mojito Drinks landing page built with React and GSAP. Smooth animations and vibrant visuals bring the brand to life, enhancing user engagement. Designed with a modern layout, it delivers a seamless, visually appealing browsing experience across all devices.",
    gallery: [
      "moc1.png",
      "moc2.png",
      "moc4.png",
      "moc5.png",

    ]
  },
  {
    id: 5,
    title: "Doctors Appointment Booking System",
    category: "web",
    type: "Web Application",
    duration: "2 weeks",
    description: "Doctors Appointment Booking System using MERN Stack.",
    image: "/d1.png",
    technologies: ["Mern Stack"],
    github: "https://github.com/Shaikhkashir2811/CityHospital",
    details: "A comprehensive doctors' appointment booking system built with the MERN stack. It provides a seamless, visually appealing browsing experience across all devices.",
    gallery: [
        "d1.png",
        "d2.png",
        "d3.png",
        "d4.png",
        "d5.png",
        "d6.png",
        
    ]
  },
];

// Project Card Component
function ProjectCard({ project, onClick }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-700">
          {project.type}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <span className="text-sm font-semibold text-teal-500">{project.type}</span>
          <span className="text-sm text-gray-500">Duration: {project.duration}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-xs font-medium"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => onClick(project)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-sky-500 to-teal-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm"
          >
            View Details
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center"
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}

// Project Modal Component
function ProjectModal({ project, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('details');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
  };

  return (
    <>
      {/* Modal Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
              <p className="text-sm text-teal-500 font-semibold">{project.type}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
            <div className="p-6">
              {/* Project Info */}
              <div className="mb-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold text-gray-900">{project.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300"
                  >
                    <Github size={18} />
                    <span>View on GitHub</span>
                  </a>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 border-b border-gray-200 mb-6">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-3 px-4 font-semibold transition-all duration-300 ${activeTab === 'details'
                      ? 'text-teal-500 border-b-2 border-teal-500'
                      : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`pb-3 px-4 font-semibold transition-all duration-300 ${activeTab === 'gallery'
                      ? 'text-teal-500 border-b-2 border-teal-500'
                      : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  Gallery
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{project.details}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Technologies Used</h3>
                    <div className="flex flex-wrap gap-3">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-gradient-to-r from-sky-50 to-teal-50 border border-sky-200 text-sky-700 rounded-lg text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {project.gallery.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group"
                      onClick={() => {
                        setCurrentImageIndex(index);
                        setIsGalleryOpen(true);
                      }}
                    >
                      <img
                        src={image}
                        alt={`${project.title} - ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ExternalLink className="text-white" size={24} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Gallery Modal */}
      {isGalleryOpen && (
        <div
          className="fixed inset-0 bg-black z-[60] flex items-center justify-center"
          onClick={() => setIsGalleryOpen(false)}
        >
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <XIcon size={24} className="text-white" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <ChevronLeft size={32} className="text-white" />
          </button>

          <div className="max-w-5xl max-h-[90vh] px-16" onClick={(e) => e.stopPropagation()}>
            <img
              src={project.gallery[currentImageIndex]}
              alt={`${project.title} - ${currentImageIndex + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 font-semibold">
              {currentImageIndex + 1} / {project.gallery.length}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <ChevronRight size={32} className="text-white" />
          </button>
        </div>
      )}
    </>
  );
}

// Projects Section Component
function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === activeFilter);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-600 text-lg">A showcase of full-stack applications, desktop software.</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeFilter === 'all'
                ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            All Projects
          </button>
          <button
            onClick={() => setActiveFilter('web')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeFilter === 'web'
                ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            Web
          </button>
          <button
            onClick={() => setActiveFilter('desktop')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeFilter === 'desktop'
                ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            Desktop
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={openModal}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
}

export default function PortfolioHero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  // Scroll Spy Effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href='' className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">
                Shaikh Kashir
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`font-medium transition-all duration-300 ${activeSection === item.href.substring(1)
                      ? 'text-teal-500 border-b-2 border-teal-500'
                      : 'text-gray-700 hover:text-teal-500'
                    }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-teal-500 transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2 bg-white border-t border-gray-100">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`block w-full text-left px-3 py-2 rounded-md transition-all duration-200 ${activeSection === item.href.substring(1)
                    ? 'bg-teal-50 text-teal-500 font-semibold'
                    : 'text-gray-700 hover:bg-sky-50 hover:text-teal-500'
                  }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-teal-500 font-semibold text-lg">
                  Hello, I'm Kashir Shaikh
                </p>
                <h2 className="text-5xl sm:text-6xl font-bold text-gray-900">
                  Python ,
                  <span className="block bg-gradient-to-r from-sky-500 to-teal-600 bg-clip-text text-transparent">
                    Full stack enthusiast
                  </span>
                </h2>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">
                Frontend perfectionist, backend problem solver, and Python enthusiast focused on creating
                performance-driven digital experiences.
              </p>

              <div className="flex gap-4 pt-4 flex-wrap">
                {/* View Projects Button */}
                <button
                  onClick={() => scrollToSection('#projects')}
                  className="px-8 py-3 bg-gradient-to-r from-sky-700 to-sky-400 text-white rounded-lg font-semibold 
                        hover:from-sky-600 hover:to-sky-300 hover:shadow-lg hover:scale-105 
                        transition-all duration-300 w-48 text-center"
                >
                  View Projects
                </button>

                {/* Contact Me Button */}
                <button
                  onClick={() => scrollToSection('#contact')}
                  className="px-8 py-3 border-2 border-sky-500 text-sky-700 rounded-lg font-semibold 
                        hover:bg-sky-500 hover:text-white hover:shadow-lg hover:scale-105 
                        transition-all duration-300 w-48 text-center"
                >
                  Contact Me
                </button>
                {/* View Resume Button */}
                <a
                  href="/CV_SHAIKH_KASHIR_LJIET.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-gradient-to-r from-sky-500 to-teal-400 text-white rounded-lg font-semibold 
                        hover:from-sky-400 hover:to-teal-300 hover:shadow-lg hover:scale-105 
                        transition-all duration-300 w-48 text-center"
                >
                  View Resume
                </a>


              </div>



              {/* Social Links */}
              <div className="flex gap-4 pt-4">
                <a
                  href="https://github.com/Shaikhkashir2811"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-sky-50 text-sky-500 hover:bg-sky-500 hover:text-white transition-all duration-300"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/kashirshaikh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-50 text-teal-500 hover:bg-teal-500 hover:text-white transition-all duration-300"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:shaikhkashir2876@gmail.com"
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-sky-50 text-sky-500 hover:bg-sky-500 hover:text-white transition-all duration-300"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Right Content - Visual Element */}
            <div className="relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Decorative circles */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-200 to-teal-200 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-8 bg-gradient-to-br from-sky-300 to-teal-300 rounded-full opacity-30"></div>
                <div className="absolute inset-16 bg-gradient-to-br from-sky-400 to-teal-400 rounded-full opacity-40"></div>

                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    {/* Reduced size + softer gradient */}
                    <div className="w-60 h-60 rounded-full p-[2px] bg-gradient-to-br from-sky-400 to-teal-500 shadow-lg">
                      <div className="w-full h-full rounded-full overflow-hidden bg-white">
                        <img
                          src="/kashir.jpeg"
                          alt="Shaikh Kashir"
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-3 right-10 w-16 h-16 bg-sky-100 rounded-lg shadow-lg animate-bounce"></div>
                <div className="absolute bottom-10 left-5 w-12 h-12 bg-teal-100 rounded-full shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              About <span className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Passionate full-stack developer with expertise in Python and modern web technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Profile Image/Card */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-200 to-teal-200 rounded-bl-full opacity-50"></div>
                <div className="relative z-10">
                  <div className="w-48 h-48 mx-auto mb-6 rounded-full p-[3px] bg-gradient-to-br from-sky-500 to-teal-500 shadow-lg">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      <img
                        src="/kashir.jpeg"
                        alt="Shaikh Kashir"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Shaikh Kashir</h3>
                    <p className="text-teal-500 font-semibold mb-4">Technical Skills</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Java</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Python</span>
                      <span className="px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-medium">React</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">JavaScript</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Express</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Html</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">CSS</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Bootstrap</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Tailwind</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">Electron Js</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">.Net Core</span>
                      <span className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm font-medium">c#</span>
                      <span className="px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-medium">Django</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">My Journey</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I’m a passionate Computer Science student at L.J. University, Ahmedabad, focused on building smart and impactful digital solutions.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  My curiosity about how technology shapes everyday life pushed me to explore both frontend and backend development deeply. Over time, I’ve developed strong expertise in the MERN stack, Java desktop applications, and AI-powered integrations.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  I love blending logic with creativity — writing clean, efficient code while crafting intuitive user experiences. For me, technology isn’t just about functionality; it’s about creating tools that truly make life easier and more engaging.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                  <p className="text-3xl font-bold text-teal-500 mb-1">5</p>
                  <p className="text-gray-600 text-sm">Projects Completed</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <p className="text-3xl font-bold text-sky-500 mb-1">1</p>
                  <p className="text-gray-600 text-sm">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center mb-4">
                <Code className="text-sky-500" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Clean Code</h4>
              <p className="text-gray-600 text-sm">Writing maintainable and scalable code following best practices</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Palette className="text-teal-500" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">UI/UX Design</h4>
              <p className="text-gray-600 text-sm">Creating beautiful and intuitive user interfaces</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-sky-500" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Performance</h4>
              <p className="text-gray-600 text-sm">Optimizing applications for speed and efficiency</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-teal-500" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Best Practices</h4>
              <p className="text-gray-600 text-sm">Following industry standards and modern development workflows</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
