import { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion } from 'framer-motion';
import { ArrowRight, Copy, Download, ExternalLink, Mail, MapPin, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import './index.css';
import profileImage from './mukarifqi.jpeg';
import uiuxCertificate from './Muhammad Rifqi Hadi Saputro.pdf';
import beelinguaA from './Beelingua-2025-A-mIHpJbfHGjJma.pdf';
import beelinguaB from './Beelingua-2025-B-7v4qifsiywk0G.pdf';
import pythonIntro from './Muhammad-Rifqi-Hadi-Saputro--Introduction-to-Python-Programming.pdf';
import pythonLists from './Muhammad-Rifqi-Hadi-Saputro--Variables,-Data-Types,-and-Lists-in-Python.pdf';
import seamolecCertificate from './eCert-69441.pdf';
import sdlcDocumentation from './SDLC DOCUMENTATION OF CORPORATE WEB PORTAL PT TRUST ANUGRAH PERSADA.pdf';
import tv from './tv.jpg';
import tv2 from './tv2.jpg';
import tv3 from './tv3.jpg';
import tv4 from './tv4.jpg';
import webadminImg from './webadmin.jpg';
import vphoneShot from './vphone-screenshot.png';
import splashVideo from './splash.mp4';
import resumePdf from './Muhammad Rifqi Hadi Saputro-resume.pdf';
import backgroundMusic from './backgroundsong.mp3';

const contactEmail = 'muhammad.saputro002@binus.ac.id';
const mailtoSubject = 'Inquiry : Internship / Project Collaboration';
const mailtoBody = 'Hi Rifqi,\n\nI would like to discuss a project or internship opportunity. Please let me know a good time to connect.\n\nBest regards,\n[Your Name]';
const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;
const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;


const skills = [
  {
    title: 'UI/UX & Product Design',
    items: [
      'Figma',
      'Mobile & Web Interface Design',
      'Prototyping',
      'Splash Screen Design',
      'Responsive Web Design',
      'Human-Computer Interaction (HCI)',
      'User Research',
      'Usability',
    ],
  },
  {
    title: 'Mobile Development',
    items: [
      'Flutter',
      'Dart',
      'Kotlin',
      'WebView Bridging',
      'Mobile-Web Integration',
      'Cross-Platform Architecture',
    ],
  },
  {
    title: 'Frontend & Web Development',
    items: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Responsive Design', 'Frontend Architecture'],
  },
  {
    title: 'Backend, Cloud & Database',
    items: ['NestJS', 'Express.js', 'Node.js', 'REST APIs', 'Supabase', 'MySQL', 'Database Design & Schema Modeling', 'Cloudfare'],
  },
  {
    title: 'Software Engineering & Methodologies',
    items: ['Software Development Life Cycle (SDLC)', 'Requirements Engineering & Analysis', 'Software Quality Assurance (QA)', 'Test Case Execution', 'Software Architecture'],
  },
];

const certificates = [
  {
    title: 'UI/UX Design Certification',
    issuer: 'Bina Nusantara Computer Club (BNCC)',
    issued: 'Jan 2024',
    credentialId: '001/LNT/11/MEMBER/BNCC/KMG/XXXVI/07.2025',
    skills: 'User Interface (UI) Design, User Experience (UX), Prototyping',
    files: [{ label: 'Certificate', url: uiuxCertificate }],
  },
  {
    title: 'Python & Data Analysis Fundamentals',
    issuer: 'Dataquest.io',
    issued: 'Feb 2022',
    credentialId: '0U6NYQ7S21SNWA4806DK',
    skills: 'Python Programming, Data Science Basics, Algorithmic Thinking',
    files: [
      { label: 'Introduction to Python Programming', url: pythonIntro },
      { label: 'Variables, Data Types, and Lists in Python', url: pythonLists },
    ],
  },
  {
    title: 'English Proficiency Certification (Independent User)',
    issuer: 'BINUS University (Beelingua)',
    issued: 'Mar 2025',
    credentialId: '2025-A-mIHpJbFGjJma',
    skills: 'Professional English Communication',
    files: [
      { label: 'Certificate A', url: beelinguaA },
      { label: 'Certificate B', url: beelinguaB },
    ],
  },
  {
    title: 'SEAMEO SEAMOLEC Training Program',
    issuer: 'Southeast Asian Ministers of Education Organization (SEAMOLEC)',
    issued: 'Jan 2022',
    credentialId: null,
    skills: 'Information & Communication Technology Training',
    files: [{ label: 'Certificate', url: seamolecCertificate }],
  },
];

const projects = [
  {
    title: 'PT Trust Anugrah Persada Corporate Web Portal',
    category: 'Corporate Web & UI/UX Engineering',
    description: 'Designed and developed a responsive corporate web portal while improving the design review process and internal business workflows.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX', 'Figma', 'QA Testing'],
    highlights: [
      'Designed a responsive corporate web interface and led the design review process.',
      'Prepared SDLC documentation, requirements engineering, and QA test cases before deployment.',
    ],
    links: [
      { label: 'Corporate Web Portal', href: 'https://www.towercrane-trustanugrah.com/', isExternal: true },
      { label: 'SDLC Documentation', href: sdlcDocumentation, isExternal: false, download: true },
      { label: 'Figma Design', href: 'https://www.figma.com/design/h4RtKqRAArggydSiNvDw0c/filefigma?m=auto&t=3rek8qAUoBLdlA2S-6', isExternal: true },
    ],
  },
  {
    title: 'Masjid Real-Time Information Display & Web Admin Panel (CMS)',
    category: 'Full-Stack & Display Architecture',
    description: 'Built a mosque information system with a centralized admin panel and real-time data synchronization across key operational content.',
    stack: ['Supabase', 'CMS', 'Cloudflare', 'REST API', 'Kotlin Integration'],
    highlights: [
      'Designed a relational database architecture in Supabase to synchronize schedules, financial reports, and announcements in real time.',
      'Built a secure Web Admin Panel (CMS) with Cloudflare and integrated data endpoints for Android/Kotlin frontend teams.',
    ],
    media: [
      { label: 'TV Screen 1', url: tv },
      { label: 'TV Screen 2', url: tv2 },
      { label: 'TV Screen 3', url: tv3 },
      { label: 'TV Screen 4', url: tv4 },
      { label: 'Web Admin Preview', url: webadminImg },
    ],
  },
  {
    title: 'Mobile E-Commerce Application',
    category: 'Mobile & Backend Engineering',
    description: 'Developed a complete cross-platform e-commerce app with product catalog, authentication, and cart management features.',
    stack: ['Flutter', 'Dart', 'NestJS', 'MySQL', 'REST API'],
    highlights: [
      'Built a cross-platform e-commerce application with integrated catalog, authentication, and cart management.',
      'Developed a modular NestJS backend API connected to a MySQL relational database.',
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/darXhi/MHS-LabProject', isExternal: true },
    ],
  },
  {
    title: 'BINUS Marketplace – Webview Bridging & Student Commerce',
    category: 'Mobile-Web Integration & Architecture',
    description: 'Implemented a hybrid architecture that connected native mobile navigation with web-based commerce features and session synchronization.',
    stack: ['Mobile Framework', 'WebView Bridging', 'JavaScript Interface', 'REST API'],
    highlights: [
      'Implemented a hybrid architecture with two-way WebView bridging between native mobile apps and web platforms.',
      'Ensured smooth navigation and user session synchronization for student commerce workflows.',
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/darXhi/Binus_Marketplace', isExternal: true },
      { label: 'Live Demo', href: 'https://bimaymarket.netlify.app/#/login', isExternal: true },
    ],
  },

  {
    title: 'vPhone – E-Commerce Web Portal & UI/UX Redesign',
    category: 'Web UI/UX Redesign & HCI',
    description: 'Redesigned the user experience of a gadget e-commerce portal with a focus on simplifying checkout flow and improving responsiveness.',
    stack: ['Figma', 'HCI', 'HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Redesigned the user experience of an e-commerce gadget portal to reduce friction in the checkout flow.',
      'Applied Human-Computer Interaction principles and responsive web layout strategies to improve mobile and desktop accessibility.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://vphonebyrifqi.netlify.app/', isExternal: true }
    ],
    media: [
      { label: 'vPhone Screenshot', url: vphoneShot }
    ],
    livePreview: 'https://vphonebyrifqi.netlify.app/',
  },
  {
    title: 'UI/UX Mobile App Interface & Splash Screen Design Kit',
    category: 'Product & Visual Design System',
    description: 'Created a complete mobile design system covering splash screens, onboarding flows, and modular interface components.',
    stack: ['Figma', 'Design System', 'Prototyping', 'UX'],
    highlights: [
      'Designed a complete mobile UI system ranging from splash screens to modular component libraries.',
      'Built interactive prototypes with micro-interactions for user experience testing.',
    ],
    links: [
      { label: 'Figma Design', href: 'https://www.figma.com/design/xV3l03leeru8HjtpfrxoDP/splashscreen?node-id=0-1&t=4UFlDiGHXaS0qIyJ-1', isExternal: true },
    ],
    media: [
      { label: 'Splash Animation', url: splashVideo, type: 'video' }
    ],
  },
];
const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxItems, setLightboxItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [copyStatus, setCopyStatus] = useState('Copy Email');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(backgroundMusic);
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isMusicPlaying) {
      audioRef.current.play().catch(() => {
        setIsMusicPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isMusicPlaying]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [darkMode]);

  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    document.documentElement.classList.toggle('dark', nextMode);
  };

  const openLightbox = (items, index = 0) => {
    setLightboxItems(items);
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.documentElement.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.documentElement.style.overflow = '';
  };

  const goPrev = () => setLightboxIndex((i) => (i - 1 + lightboxItems.length) % lightboxItems.length);
  const goNext = () => setLightboxIndex((i) => (i + 1) % lightboxItems.length);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus('Copied!');
      window.setTimeout(() => setCopyStatus('Copy Email'), 1800);
    } catch (error) {
      window.prompt('Copy the email address below:', contactEmail);
      setCopyStatus('Copy Email');
    }
  };

  return (
    <div
      className={
        darkMode
          ? 'min-h-screen bg-gradient-to-br from-[#0f172a] via-[#2a0e18] to-[#4c0519] text-slate-50'
          : 'min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50 text-slate-900'
      }
    >
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} isMusicPlaying={isMusicPlaying} toggleMusic={() => setIsMusicPlaying((prev) => !prev)} />

      {lightboxOpen && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLightbox}
        >
          <motion.div
            className="lightbox-panel"
            initial={{ scale: 0.98, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-controls">
              <button type="button" onClick={closeLightbox} className="lightbox-close" aria-label="Close">
                <X />
              </button>
              <div className="lightbox-nav">
                <button type="button" onClick={goPrev} className="lightbox-nav-btn" aria-label="Previous">
                  <ChevronLeft />
                </button>
                <button type="button" onClick={goNext} className="lightbox-nav-btn" aria-label="Next">
                  <ChevronRight />
                </button>
              </div>
            </div>

            <div className="lightbox-media">
              {lightboxItems && lightboxItems.length > 0 && (
                lightboxItems[lightboxIndex].url && lightboxItems[lightboxIndex].url.endsWith('.mp4') ? (
                  <video controls src={lightboxItems[lightboxIndex].url} className="lightbox-video" />
                ) : (
                  <img src={lightboxItems[lightboxIndex].url} alt={lightboxItems[lightboxIndex].label} className="lightbox-img" />
                )
              )}
            </div>

            <div className="lightbox-footer">
              {lightboxItems && lightboxItems[lightboxIndex] && (
                <a href={lightboxItems[lightboxIndex].url} download className="cert-action-button cert-action-button-primary">
                  <Download className="h-4 w-4" />
                  Download
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}

      <main className="mx-auto max-w-6xl px-6 pb-28 pt-10">
        <section id="home" className="flex min-h-screen items-center justify-center py-20" data-aos="fade-up">
          <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative flex justify-center">
              <div className="hero-portrait-wrapper">
                <img
                  src={profileImage}
                  alt="Muhammad Rifqi Hadi Saputro"
                  className="h-[320px] w-[320px] rounded-full border-4 border-red-400 object-cover shadow-[0_20px_40px_rgba(239,68,68,0.35)]"
                />
              </div>
            </div>

            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-white/10 px-3 py-1 text-xs font-medium text-red-200 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Available for internship
              </div>

              <h1 className="text-4xl font-black leading-tight md:text-6xl">
                Hi, I&apos;m <span className="text-red-400">Muhammad Rifqi Hadi Saputro</span>
              </h1>
              <p className="mt-2 text-red-300">Call me: Rifqi</p>

              <div className="mt-4 inline-flex items-center gap-2 text-lg text-red-300 md:text-2xl">
                <span className="font-medium">&lt; </span>
                <span>Software Engineer | Web & Mobile Developer</span>
                <span className="font-medium"> &gt;</span>
              </div>

              <p className="mt-5 max-w-xl text-base text-slate-300 md:text-lg">
                Undergraduate Computer Science Student passionate about building high-performance web applications, mobile solutions, and exploring the intersection of Audio Digital Signal Processing (DSP) and Software Engineering.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-center text-sm text-slate-300">
                <div className="min-w-[90px] py-1">
                  <div className="text-3xl font-black leading-none text-white">2+</div>
                  <div className="mt-1 text-[11px] leading-tight">Years Experience</div>
                </div>
                <div className="min-w-[90px] py-1">
                  <div className="text-3xl font-black leading-none text-white">5+</div>
                  <div className="mt-1 text-[11px] leading-tight">Projects Done</div>
                </div>
              </div>

              <div className="mt-8 social-actions flex flex-wrap gap-4">
                <a
                  href={resumePdf}
                  download="Muhammad-Rifqi-Hadi-Saputro-resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-400"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" />
                    Email Me
                  </a>

                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-semibold text-white transition hover:bg-white/10"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Gmail
                  </a>
                </div>

                <a
                  href="https://github.com/RifqiiHs"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-semibold text-white transition hover:bg-white/10"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/rifqihadis"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-4 py-2 font-semibold text-white transition hover:bg-white/10"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16" data-aos="fade-up">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">About</p>
            <h2 className="mt-2 text-3xl font-bold">Developer, Designer & Audio Enthusiast</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="text-slate-300">
                Hi, I'm Muhammad Rifqi Hadi Saputro (Rifqi)

A Computer Science student at BINUS University specializing in Mobile Development (Flutter), Full-Stack Engineering (Nest.js, Express, Supabase), and UI/UX Design.

I combine technical precision with user-centered design—from building corporate portals and real-time CMS architectures to experimenting with python-based Audio DSP simulations.
              </p>
              <br className="my-4 block" />
              <p className="text-slate-300">
🎯 Open for Internship: Mobile Developer | UI/UX Designer | Full-Stack / Backend Developer
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex min-h-[260px] flex-col justify-center rounded-[2rem] border border-red-400/20 bg-red-500/10 p-6">
                <p className="text-[4rem] font-black leading-none text-red-300">2+</p>
                <p className="mt-4 text-2xl font-medium text-slate-200">Years of experience</p>
              </div>
              <div className="flex min-h-[260px] flex-col justify-center rounded-[2rem] border border-red-400/20 bg-red-500/10 p-6">
                <p className="text-[4rem] font-black leading-none text-red-300">2</p>
                <p className="mt-4 text-2xl font-medium text-slate-200">Project delivered</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-16" data-aos="fade-up">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Skills</p>
            <h2 className="mt-2 text-3xl font-bold">Technical Expertise</h2>
          </div>

          <div className="space-y-6">
            {skills.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -3, scale: 1.01 }}
                className="skill-card"
              >
                <div className="skill-header">
                  <span className="skill-dot" />
                  <h3>{group.title}</h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item, itemIndex) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: index * 0.1 + itemIndex * 0.04 }}
                      whileHover={{ scale: 1.05 }}
                      className="skill-pill"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="certificates" className="py-16" data-aos="fade-up">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Certificates</p>
            <h2 className="mt-2 text-3xl font-bold">Certification & Learning</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {certificates.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.38, ease: 'easeOut', delay: index * 0.08 }}
                className="cert-card"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="skill-dot" />
                </div>

                <h3 className="cert-title">{item.title}</h3>

                <ul className="cert-list">
                  <li>
                    <span className="cert-label">Issuer:</span> {item.issuer}
                  </li>
                  <li>
                    <span className="cert-label">Issued:</span> {item.issued}
                  </li>
                  {item.credentialId && (
                    <li>
                      <span className="cert-label">Credential ID:</span> {item.credentialId}
                    </li>
                  )}
                  <li>
                    <span className="cert-label">Skills Covered:</span> {item.skills}
                  </li>
                </ul>

                <div className="cert-actions">
                  {item.files.map((file) => (
                    <a
                      key={file.label}
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      download={file.label ? `${file.label.replace(/\s+/g, ' ').trim()}.pdf` : 'certificate.pdf'}
                      className="cert-action-button cert-action-button-primary"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="py-16" data-aos="fade-up">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Projects</p>
            <h2 className="mt-2 text-3xl font-bold">Featured work & client projects</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="project-card"
              >
                <div className="project-card-top">
                  <span className="project-category">{project.category}</span>
                  <span className="project-icon-dot" aria-hidden="true" />
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="project-tech">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links && project.links.length > 0 && (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.isExternal ? '_blank' : undefined}
                        rel={link.isExternal ? 'noreferrer' : undefined}
                        download={link.download ? true : undefined}
                        className="project-link"
                        title={link.download ? 'Download file' : 'Open link'}
                      >
                        <span className="project-link-icon" aria-hidden="true">
                          {link.download ? 'Download' : 'Check'}
                        </span>
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}

                {project.livePreview && (
                  <div className="project-embed">
                    <iframe
                      src={project.livePreview}
                      title={`${project.title} live demo`}
                      className="project-iframe"
                      loading="lazy"
                    />
                    <div className="project-embed-actions">
                      <a href={project.livePreview} target="_blank" rel="noreferrer" className="project-link">
                        <span className="project-link-icon">Check</span>
                        Open Live Demo
                      </a>
                    </div>
                  </div>
                )}

                {project.media && project.media.length > 0 && (
                  <div className="project-media" aria-hidden="false">
                    {project.media.map((m, mIndex) => (
                      <div key={m.label} className="project-media-item">
                        <button type="button" onClick={() => openLightbox(project.media, mIndex)} className="project-thumb-button">
                          {m.type === 'video' ? (
                            <video
                              src={m.url}
                              className="project-video-thumb"
                              muted
                              playsInline
                              preload="metadata"
                              onMouseEnter={(e) => {
                                try {
                                  e.currentTarget.play();
                                } catch (err) {
                                  // ignore play errors (autoplay policy), user can click to open lightbox
                                }
                              }}
                              onMouseLeave={(e) => {
                                try {
                                  e.currentTarget.pause();
                                  e.currentTarget.currentTime = 0;
                                } catch (err) { }
                              }}
                            />
                          ) : (
                            <img src={m.url} alt={m.label} className="project-thumb" />
                          )}
                        </button>
                        <a href={m.url} download className="project-thumb-download" title={`Download ${m.label}`}>
                          Download
                        </a>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16" data-aos="fade-up">
          <div className="rounded-[2rem] border border-red-400/30 bg-gradient-to-r from-red-500/10 to-orange-500/10 p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Contact</p>
            <h2 className="mt-2 text-3xl font-bold">Get in Touch.</h2>
            <p className="mt-4 max-w-2xl text-slate-300">
              Open to internship roles, freelance development, and collaborative projects. Let’s connect and create impactful digital products.
            </p>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              For a more complete view of my projects and work history, you can also check out my GitHub and LinkedIn.
            </p>

            <div className="mt-8 contact-actions flex flex-wrap gap-4">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-400"
                title="Send email"
              >
                <Mail className="h-4 w-4" />
                {contactEmail}
              </a>

              <div className="flex flex-wrap gap-3">
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Gmail
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  <Copy className="h-4 w-4" />
                  {copyStatus}
                </button>
              </div>

              <a
                href="https://github.com/RifqiiHs"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/rifqihadis"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                LinkedIn
              </a>

              <a
                href={resumePdf}
                download="Muhammad-Rifqi-Hadi-Saputro-resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>

            <p className="mt-3 max-w-2xl text-xs text-slate-300/80">
              If your email app doesn't open automatically, use Gmail or copy the email address.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
