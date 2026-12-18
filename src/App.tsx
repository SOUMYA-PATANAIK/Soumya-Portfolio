import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  ShieldCheck,
  Wrench,
  HeartPulse,
  Hand,
  BriefcaseBusiness,
  GraduationCap,
  Server,
  Award,
  Trophy,
  ExternalLink,
  ChevronUp,
  Layers,
  CheckCircle2,
  Globe2,
} from "lucide-react";
import ContactSection from "./ContactSection";
import "./App.css";

type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  stack: string[];
  features: string[];
  github: string;
  live: string;
  icon: typeof Database;
  status: string;
};

const GITHUB_URL = "https://github.com/SOUMYA-PATANAIK";

// Replace this with your actual LinkedIn profile URL.
const LINKEDIN_URL = "https://www.linkedin.com/in/soumyapatanaik/";

const projects: Project[] = [
  {
    slug: "account-management",
    number: "01",
    title: "Account Management System",
    category: "BANKING & FINTECH",
    shortDescription:
      "A secure banking platform for managing accounts, transactions and customer activities.",
    description:
      "A full-stack account management application built to handle essential banking operations. It supports customer and admin roles, secure authentication, account management and transaction workflows with OTP verification.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Digital banking and fintech payment concept",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "Docker", "JWT"],
    features: [
      "Customer and admin role-based access",
      "Secure registration and login using JWT",
      "Account balance and account management",
      "Deposit, withdrawal and fund transfer",
      "Transaction history and OTP verification",
      "Containerized application using Docker",
    ],
    github: "https://github.com/SOUMYA-PATANAIK/Account-Management-System",
    live: "https://account-management-system-lovat.vercel.app",
    icon: Database,
    status: "Live Demo",
  },
  {
    slug: "dealpulse-ai",
    number: "02",
    title: "DealPulse AI",
    category: "BUSINESS & SALES CRM",
    shortDescription:
      "A B2B sales CRM to manage leads, follow-ups and sales pipelines for organizations.",
    description:
      "DealPulse AI is a sales-focused CRM application designed to help teams organize leads, manage follow-ups and track sales progress. It includes organization-based workspaces and separate Admin and Sales Representative roles.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Business analytics and sales dashboard concept",
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    features: [
      "Organization-based workspaces",
      "Admin and Sales Representative roles",
      "Lead creation and management",
      "Follow-up tracking",
      "Sales pipeline stages",
      "Organization-scoped data access",
    ],
    github: "",
    live: "",
    icon: BriefcaseBusiness,
    status: "In Development",
  },
  {
    slug: "sentinelx",
    number: "03",
    title: "SentinelX",
    category: "CYBERSECURITY",
    shortDescription:
      "An AI-powered security operations platform for investigating suspicious system activity.",
    description:
      "SentinelX is a security operations and incident investigation project focused on log analysis, suspicious activity detection and threat prioritization. The platform aims to make security events easier to understand through a dashboard and explainable insights.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cybersecurity and digital threat protection concept",
    stack: ["Python", "FastAPI", "Machine Learning", "React"],
    features: [
      "System log collection and preprocessing",
      "Brute-force activity detection",
      "DoS-related activity analysis",
      "Port scan detection",
      "Incident prioritization",
      "Security dashboard and explainable insights",
    ],
    github: "",
    live: "",
    icon: ShieldCheck,
    status: "In Development",
  },
  {
    slug: "rapid-reach",
    number: "04",
    title: "Rapid Reach",
    category: "HOME SERVICES",
    shortDescription:
      "A web platform connecting users with local service providers for everyday home needs.",
    description:
      "Rapid Reach is a web-based local service provider management system. It is designed to help users find services such as plumbing, electrical repairs and other home maintenance while supporting service-provider management.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Home electrical repair and maintenance concept",
    stack: [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "Java Servlets",
      "MySQL",
    ],
    features: [
      "Local home-service platform concept",
      "Service provider management",
      "User-facing service interface",
      "Java Servlet-based backend",
      "MySQL database integration",
      "Email communication integration",
    ],
    github: "",
    live: "",
    icon: Wrench,
    status: "Project",
  },
  {
    slug: "blood-donation",
    number: "05",
    title: "Blood Donation Management",
    category: "HEALTHCARE",
    shortDescription:
      "A platform concept that helps connect blood donors with people who need blood.",
    description:
      "A blood donation management project focused on making donor discovery and donation coordination easier. The application is intended to support communication between donors and people searching for blood donors.",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Blood donation and healthcare concept",
    stack: ["Web Development", "Database"],
    features: [
      "Donor information management",
      "Blood group-based discovery concept",
      "Donation request workflow",
      "Support for donor and recipient coordination",
    ],
    github: "",
    live: "",
    icon: HeartPulse,
    status: "Project",
  },
  {
    slug: "air-drawing",
    number: "06",
    title: "Air Drawing",
    category: "COMPUTER VISION",
    shortDescription:
      "A virtual drawing board that lets users draw on screen using finger gestures.",
    description:
      "Air Drawing is a computer vision project that turns hand movements into digital drawing strokes. It uses a camera feed and hand tracking concepts to create a virtual drawing experience without touching the screen.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Abstract digital art and virtual drawing concept",
    stack: ["Python", "OpenCV", "Computer Vision"],
    features: [
      "Camera-based hand tracking",
      "Finger gesture-based drawing",
      "Virtual drawing canvas",
      "Real-time drawing interaction",
    ],
    github: "",
    live: "",
    icon: Hand,
    status: "Project",
  },
];

const skills = [
  ["Python", "LANGUAGE"],
  ["FastAPI", "BACKEND"],
  ["Flask", "BACKEND"],
  ["SQLAlchemy", "BACKEND"],
  ["PostgreSQL", "DATABASE"],
  ["MySQL", "DATABASE"],
  ["Java", "LANGUAGE"],
  ["C++", "LANGUAGE"],
  ["React", "FRONTEND"],
  ["TypeScript", "FRONTEND"],
  ["JavaScript", "FRONTEND"],
  ["HTML & CSS", "FRONTEND"],
  ["Docker", "TOOLS"],
  ["Git & GitHub", "TOOLS"],
  ["Postman", "TOOLS"],
  ["AWS Basics", "CLOUD"],
];

const education = [
  {
    year: "2023 — 2027",
    degree: "B.Tech — Computer Science & Engineering",
    school: "Indore Institute of Science & Technology",
    score: "8.29 CGPA",
  },
  {
    year: "CLASS XII",
    degree: "Senior Secondary — PCM",
    school: "Kendriya Vidyalaya, Chhindwara · CBSE",
    score: "68.5%",
  },
  {
    year: "CLASS X",
    degree: "Secondary Education — CBSE",
    school: "Kendriya Vidyalaya, Chhindwara",
    score: "82%",
  },
];

const credentials = [
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    type: "CERTIFICATION",
    icon: Server,
  },
  {
    title: "AI Fundamentals",
    issuer: "IBM SkillsBuild",
    type: "CERTIFICATION",
    icon: Award,
  },
  {
    title: "Java Programming — Elite",
    issuer: "NPTEL",
    type: "CERTIFICATION",
    icon: Code2,
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    type: "CERTIFICATION",
    icon: ShieldCheck,
  },
  {
    title: "Virtual Labs",
    issuer: "IIT Virtual Labs",
    type: "LEARNING",
    icon: Layers,
  },
  {
    title: "Basketball — Inter-Sports",
    issuer: "IIST",
    type: "SPORTS ACHIEVEMENT",
    icon: Trophy,
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Education", "#education"],
    ["Certifications", "#certifications"],
  ];

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        SP<span>.</span>
      </Link>

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
        {navItems.map(([label, href]) => (
          <a href={`/${href}`} key={label} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}

        <a
          href="/#contact"
          className="nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const ProjectIcon = project.icon;

  return (
    <motion.article
      className="project-card"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="project-image-wrap"
        aria-label={`View ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          className="project-image"
          loading="lazy"
        />
        <div className="project-image-overlay" />
        <span className="project-number">{project.number} / 06</span>
        <div className="project-image-icon">
          <ProjectIcon size={30} strokeWidth={1.5} />
        </div>
        <span className="project-category">{project.category}</span>
      </Link>

      <div className="project-info">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <ArrowUpRight className="project-arrow" size={21} />
        </div>

        <p>{project.shortDescription}</p>

        <div className="project-stack">
          {project.stack.slice(0, 4).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-card-bottom">
          <span className="project-status">{project.status}</span>
          <Link to={`/projects/${project.slug}`} className="view-project">
            View Project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero section-wrap" id="home">
        <div className="hero-left">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="availability-dot" />
            PYTHON DEVELOPER INTERN · OPEN TO OPPORTUNITIES
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Building
            <br />
            <span className="outline-text">ideas into</span>
            <br />
            <span className="lime-text">reality.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hi, I'm Soumya — a Computer Science student and Python Developer
            focused on building practical backend applications and meaningful
            digital experiences.
          </motion.p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <ArrowUpRight size={18} />
            </a>

            <a
              href="/Soumya_Patanaik_Resume.pdf"
              className="button-outline"
              download
            >
              Resume <Download size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              <Code2 size={17} /> GitHub
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => {
                if (LINKEDIN_URL === "https://www.linkedin.com/in/soumyapatanaik/") {
                  event.preventDefault();
                }
              }}
            >
              <Globe2 size={17} /> LinkedIn
            </a>

            <a href="mailto:soumyapatanaik8@gmail.com">
              <Mail size={17} /> Email
            </a>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="visual-card">
            <div className="visual-card-top">
              <span>DEVELOPER PROFILE</span>
              <span className="live-indicator">● LIVE</span>
            </div>

            <div className="profile-symbol">
              <Code2 size={48} strokeWidth={1.4} />
            </div>

            <p className="visual-greeting">HELLO, WORLD!</p>

            <h2>
              Soumya
              <br />
              Patanaik<span>.</span>
            </h2>

            <p className="visual-role">Python Developer / Backend Developer</p>

            <div className="visual-divider" />

            <div className="visual-stats">
              <div>
                <strong>8.29</strong>
                <span>CGPA</span>
              </div>
              <div>
                <strong>06</strong>
                <span>PROJECTS</span>
              </div>
              <div>
                <strong>2027</strong>
                <span>GRADUATION</span>
              </div>
            </div>

            <div className="visual-code">
              <span>01</span> const developer = "Soumya";
              <br />
              <span>02</span> developer.build();
              <br />
              <span>03</span> <b>// always learning...</b>
            </div>
          </div>

          <div className="floating-chip chip-python">
            <Code2 size={17} /> Python
          </div>

          <div className="floating-chip chip-api">
            <Server size={17} /> FastAPI
          </div>

          <div className="floating-chip chip-db">
            <Database size={17} /> PostgreSQL
          </div>
        </motion.div>

        <a href="#about" className="scroll-cue">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>

      <motion.section
        id="about"
        className="about section-wrap section-space"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="section-label">
          <span>01 / ABOUT ME</span>
          <div />
        </div>

        <div className="about-content">
          <p className="large-copy">
            I enjoy turning complex problems into{" "}
            <span>simple, useful software.</span>
          </p>

          <p className="body-copy">
            I'm pursuing Computer Science Engineering at IIST, Indore. My
            primary interest is backend development with Python, building APIs,
            working with databases and learning how real-world applications
            are designed and deployed.
          </p>

          <div className="about-facts">
            <div>
              <strong>2027</strong>
              <span>GRADUATING</span>
            </div>
            <div>
              <strong>8.29</strong>
              <span>CGPA</span>
            </div>
            <div>
              <strong>06</strong>
              <span>PROJECTS</span>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="skills"
        className="section-wrap section-space"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-heading">
          <div className="section-label">
            <span>02 / WHAT I WORK WITH</span>
            <div />
          </div>

          <h2>
            My <span>toolkit.</span>
          </h2>

          <p>
            A growing set of technologies I use to build, learn and experiment.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map(([name, type], index) => (
            <motion.div
              className="skill-card"
              key={name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.025 }}
            >
              <span className="skill-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{name}</strong>
              <small>{type}</small>
              <ArrowUpRight className="skill-arrow" size={17} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="projects"
        className="section-wrap section-space"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="projects-heading">
          <div className="section-heading">
            <div className="section-label">
              <span>03 / SELECTED WORK</span>
              <div />
            </div>

            <h2>
              Things I've <span>built.</span>
            </h2>
          </div>

          <p className="projects-intro">
            Explore my projects. Open any project to see its overview, features
            and technologies.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </motion.section>

      <motion.section
        id="experience"
        className="section-wrap section-space"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="section-heading">
          <div className="section-label">
            <span>04 / EXPERIENCE</span>
            <div />
          </div>

          <h2>
            Where I've <span>grown.</span>
          </h2>
        </div>

        <div className="experience-card">
          <div className="experience-icon">
            <BriefcaseBusiness size={24} />
          </div>

          <div className="experience-main">
            <span className="eyebrow">NOV 2026 — PRESENT</span>
            <h3>Python Developer Intern</h3>
            <h4>Brain Inventory · Indore</h4>
            <p>
              Working on Python backend development, REST APIs, database
              integration, authentication and application deployment while
              strengthening practical software engineering skills.
            </p>
          </div>

          <div className="experience-status">
            <span className="availability-dot" /> CURRENT
          </div>
        </div>
      </motion.section>

      <motion.section
        id="education"
        className="section-wrap section-space"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="section-heading">
          <div className="section-label">
            <span>05 / EDUCATION</span>
            <div />
          </div>

          <h2>
            The learning <span>path.</span>
          </h2>
        </div>

        <div className="education-list">
          {education.map((item) => (
            <div className="education-item" key={item.year}>
              <div className="education-icon">
                <GraduationCap size={23} />
              </div>

              <div className="education-details">
                <span className="eyebrow">{item.year}</span>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </div>

              <strong className="education-score">{item.score}</strong>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="certifications"
        className="section-wrap section-space"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-heading">
          <div className="section-label">
            <span>06 / CERTIFICATIONS & ACHIEVEMENTS</span>
            <div />
          </div>

          <h2>
            Proof of <span>progress.</span>
          </h2>

          <p>
            Certifications, learning milestones and achievements along the way.
          </p>
        </div>

        <div className="credentials-grid">
          {credentials.map((item) => {
            const CredentialIcon = item.icon;

            return (
              <motion.article
                className="credential-card"
                key={item.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="credential-top">
                  <div className="credential-icon">
                    <CredentialIcon size={23} />
                  </div>
                  <span>{item.type}</span>
                </div>

                <h3>{item.title}</h3>
                <p className="credential-issuer">{item.issuer}</p>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      <ContactSection />
    </>
  );
}

function ProjectDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="not-found section-wrap">
        <span className="section-label">404 / NOT FOUND</span>
        <h1>Project not found.</h1>
        <button className="button-primary" onClick={() => navigate("/")}>
          <ArrowLeft size={17} /> Back to portfolio
        </button>
      </main>
    );
  }

  const ProjectIcon = project.icon;

  return (
    <main className="project-detail section-wrap">
      <button className="back-link" onClick={() => navigate("/#projects")}>
        <ArrowLeft size={17} /> Back to all projects
      </button>

      <div className="detail-heading">
        <div>
          <span className="section-label">
            {project.number} / {project.category}
          </span>

          <h1>{project.title}</h1>
          <p>{project.shortDescription}</p>

          <span className="detail-status">
            <span className="availability-dot" /> {project.status}
          </span>
        </div>

        <div className="detail-icon">
          <ProjectIcon size={54} strokeWidth={1.3} />
        </div>
      </div>

      <div className="detail-image">
        <img src={project.image} alt={project.imageAlt} />

        <div className="detail-image-caption">
          PROJECT {project.number} <span>— {project.category}</span>
        </div>
      </div>

      <div className="detail-content-grid">
        <section className="detail-about">
          <span className="eyebrow">PROJECT OVERVIEW</span>
          <h2>
            About this <span>project.</span>
          </h2>

          <p>{project.description}</p>

          <div className="detail-actions">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="button-primary"
              >
                Live Demo <ExternalLink size={16} />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="button-outline"
              >
                <Code2 size={16} /> GitHub Repository
              </a>
            )}

            {!project.live && !project.github && (
              <span className="detail-coming-soon">
                Project links will be added soon.
              </span>
            )}
          </div>
        </section>

        <aside className="detail-tech">
          <span className="eyebrow">TECHNOLOGIES</span>
          <h3>Built with</h3>

          <div className="detail-stack">
            {project.stack.map((item) => (
              <span key={item}>
                <Code2 size={14} /> {item}
              </span>
            ))}
          </div>
        </aside>
      </div>

      <section className="detail-features">
        <span className="eyebrow">WHAT IT DOES</span>
        <h2>
          Key <span>features.</span>
        </h2>

        <div className="features-grid">
          {project.features.map((feature) => (
            <div className="feature-item" key={feature}>
              <CheckCircle2 size={19} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="detail-bottom">
        <p>Want to explore another project?</p>

        <Link to="/#projects" className="button-primary">
          Back to projects <ArrowUpRight size={17} />
        </Link>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer section-wrap">
      <Link to="/" className="brand">
        SP<span>.</span>
      </Link>

      <p>
        © {new Date().getFullYear()} Soumya Patanaik. Built with curiosity & code.
      </p>

      <Link to="/" className="back-top">
        BACK TO TOP <ChevronUp size={15} />
      </Link>
    </footer>
  );
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />

      <div className="portfolio">
        <div className="grain" />
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<ProjectDetails />} />
        </Routes>

        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
