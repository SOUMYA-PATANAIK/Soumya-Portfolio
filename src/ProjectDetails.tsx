import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Code2,
  Database,
  ShieldCheck,
  Wrench,
  HeartPulse,
  Hand,
  CheckCircle2,
} from "lucide-react";

const projectData = [
  {
    slug: "account-management",
    number: "01",
    title: "Account Management System",
    category: "BANKING & FINTECH",
    description:
      "A secure account management platform designed to simplify everyday banking operations. Customers can manage accounts, check balances, make transactions and verify sensitive operations.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=85",
    icon: Database,
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker", "JWT"],
    features: [
      "Customer and Admin role-based authentication",
      "Secure login with JWT and password hashing",
      "Account balance and account management",
      "Deposit, withdrawal and money transfer",
      "Transaction history and OTP verification",
      "Admin dashboard and account management",
    ],
    overview:
      "The application uses a FastAPI backend with PostgreSQL for data storage and a React frontend. Authentication and authorization help protect customer and administrative operations.",
    github: "https://github.com/SOUMYA-PATANAIK/Account-Management-System",
    live: "https://account-management-system-lovat.vercel.app",
  },
  {
    slug: "dealpulse-ai",
    number: "02",
    title: "DealPulse AI",
    category: "BUSINESS & SALES CRM",
    description:
      "A B2B sales CRM platform designed to help businesses organize leads, manage sales activities and track follow-ups through a structured sales pipeline.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85",
    icon: Code2,
    stack: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    features: [
      "Organization-based workspaces",
      "Admin and Sales Representative roles",
      "Lead management and tracking",
      "Follow-up scheduling and management",
      "Sales pipeline stages",
      "Organization-based data access",
    ],
    overview:
      "DealPulse AI is being developed with a FastAPI backend and React frontend. It focuses on organizing sales workflows and helping teams manage leads and follow-ups efficiently.",
    github: "",
    live: "",
  },
  {
    slug: "sentinelx",
    number: "03",
    title: "SentinelX",
    category: "CYBERSECURITY",
    description:
      "An AI-powered security operations and incident investigation platform focused on analyzing system logs and identifying suspicious activities.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=85",
    icon: ShieldCheck,
    stack: ["Python", "FastAPI", "Machine Learning", "React"],
    features: [
      "System log collection and preprocessing",
      "Brute-force activity detection",
      "DoS activity detection",
      "Port scan detection",
      "Incident prioritization",
      "Security monitoring dashboard",
    ],
    overview:
      "SentinelX is a collaborative security project focused on log analysis, threat identification and incident investigation, with an emphasis on explainable security insights.",
    github: "",
    live: "",
  },
  {
    slug: "rapid-reach",
    number: "04",
    title: "Rapid Reach",
    category: "HOME SERVICES",
    description:
      "A web-based local service provider management system that helps people connect with professionals for everyday home maintenance and repair needs.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=85",
    icon: Wrench,
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Java Servlets", "MySQL", "SMTP", "PHPMailer"],
    features: [
      "Local service provider management",
      "Home maintenance service categories",
      "Plumbing and electrical service discovery",
      "Database-backed application",
      "Email communication integration",
    ],
    overview:
      "Rapid Reach focuses on making local home services easier to discover and manage through a web-based platform.",
    github: "",
    live: "",
  },
  {
    slug: "blood-donation",
    number: "05",
    title: "Blood Donation Management System",
    category: "HEALTHCARE",
    description:
      "A blood donation management platform concept designed to connect donors with people who need blood and make donor information easier to manage.",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1600&q=85",
    icon: HeartPulse,
    stack: ["Web Development", "Database"],
    features: [
      "Blood donor information management",
      "Blood group-based donor organization",
      "Support for connecting donors and recipients",
      "Centralized donation-related information",
    ],
    overview:
      "The project focuses on the role of digital platforms in organizing blood donation information and making it easier to connect donors with people in need.",
    github: "",
    live: "",
  },
  {
    slug: "air-drawing",
    number: "06",
    title: "Air Drawing",
    category: "COMPUTER VISION",
    description:
      "A gesture-based virtual drawing application that lets users draw in the air using finger movements instead of a physical mouse or touchscreen.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85",
    icon: Hand,
    stack: ["Python", "OpenCV", "Computer Vision"],
    features: [
      "Camera-based hand gesture interaction",
      "Finger movement tracking",
      "Drawing directly in a virtual canvas",
      "Interactive touch-free drawing experience",
    ],
    overview:
      "Air Drawing explores computer vision by using hand movements as input, allowing users to interact with a virtual drawing board through gestures.",
    github: "",
    live: "",
  },
];

function ProjectDetails() {
  const { slug } = useParams();
  const project = projectData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="project-not-found">
        <h1>Project not found.</h1>
        <Link to="/#projects" className="project-back-link">
          <ArrowLeft size={17} /> Back to projects
        </Link>
      </main>
    );
  }

  const ProjectIcon = project.icon;

  return (
    <main className="project-detail-page">
      <nav className="project-detail-nav">
        <Link to="/" className="brand">
          SP<span>.</span>
        </Link>
        <Link to="/#projects" className="project-back-link">
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
      </nav>

      <section className="project-detail-hero">
        <div className="project-detail-copy">
          <span className="project-detail-category">
            {project.number} / {project.category}
          </span>
          <h1>{project.title}<span>.</span></h1>
          <p>{project.description}</p>

          <div className="project-detail-actions">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="button-primary">
                Live Demo <Globe size={17} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="button-outline">
                GitHub <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>

        <div className="project-detail-image">
          <img src={project.image} alt={project.title} />
          <div className="project-detail-image-icon">
            <ProjectIcon size={38} />
          </div>
        </div>
      </section>

      <section className="project-detail-content">
        <div className="project-detail-overview">
          <span className="project-detail-label">01 / OVERVIEW</span>
          <h2>About the <span>project.</span></h2>
          <p>{project.overview}</p>
        </div>

        <div className="project-detail-features">
          <span className="project-detail-label">02 / KEY FEATURES</span>
          <h2>What it <span>does.</span></h2>
          <div className="project-feature-list">
            {project.features.map((feature) => (
              <div className="project-feature" key={feature}>
                <CheckCircle2 size={18} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="project-detail-tech">
          <span className="project-detail-label">03 / TECHNOLOGIES</span>
          <h2>Built <span>with.</span></h2>
          <div className="project-detail-stack">
            {project.stack.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>

      <footer className="project-detail-footer">
        <Link to="/#projects"><ArrowLeft size={17} /> Back to all projects</Link>
        <span>Soumya Patanaik · Portfolio</span>
      </footer>
    </main>
  );
}

export default ProjectDetails;