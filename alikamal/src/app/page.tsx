"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Logo3D from "@/components/Logo3D";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);
  const [contactMethod, setContactMethod] = useState<"email" | "whatsapp">("email");
  const [contactData, setContactData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    setMounted(true);
    const currentTheme = document.documentElement.getAttribute("data-theme") as "dark" | null;
    if (currentTheme === "dark") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const items = document.querySelectorAll(".timeline-item");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [mounted]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactMethod === "email") {
      const subject = encodeURIComponent(`Nouveau message de ${contactData.name} depuis le Portfolio`);
      const body = encodeURIComponent(`Nom: ${contactData.name}\nEmail: ${contactData.email}\n\nMessage:\n${contactData.message}`);
      window.location.href = `mailto:alikamal0675@gmail.com?subject=${subject}&body=${body}`;
    } else {
      const waText = encodeURIComponent(`Bonjour Ali, je suis ${contactData.name}.\n\n${contactData.message}\n\nMon email: ${contactData.email}`);
      window.open(`https://wa.me/212657499843?text=${waText}`, "_blank");
    }
  };

  const toggleTheme = (e: React.MouseEvent) => {
    const newTheme = theme === "light" ? "dark" : "light";

    const isViewTransitionSupported = "startViewTransition" in document;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isViewTransitionSupported || prefersReducedMotion) {
      setTheme(newTheme);
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = (document as any).startViewTransition(() => {
      setTheme(newTheme);
      document.documentElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const skills = [
    { category: "Front-end", tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "TailwindCSS"] },
    { category: "Back-end", tags: ["PHP", "Node.js", "Laravel", "GraphQL"] },
    { category: "Bases de données", tags: ["SQL", "MongoDB"] },
    { category: "Outils", tags: ["Git", "GitHub", "Figma", "Trello", "Jira", "VS Code"] },
  ];

  const getTechIcon = (tech: string) => {
    const techMap: Record<string, string> = {
      "HTML": "html5/html5-original.svg",
      "CSS": "css3/css3-original.svg",
      "JavaScript": "javascript/javascript-original.svg",
      "TypeScript": "typescript/typescript-original.svg",
      "React": "react/react-original.svg",
      "Next.js": "nextjs/nextjs-original.svg",
      "TailwindCSS": "tailwindcss/tailwindcss-original.svg",
      "PHP": "php/php-original.svg",
      "Laravel": "laravel/laravel-original.svg",
      "SQL": "mysql/mysql-original.svg",
      "Node.js": "nodejs/nodejs-original.svg",
      "GraphQL": "graphql/graphql-plain.svg",
      "MongoDB": "mongodb/mongodb-original.svg"
    };
    return techMap[tech] ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${techMap[tech]}` : null;
  };

  const projects = [
    {
      title: "ZeroDaySquad 2025",
      desc: "Plateforme web collaborative orientée cybersécurité avec système d'authentification sécurisé.",
      tech: ["HTML", "TailwindCSS", "JavaScript", "PHP", "SQL"],
      image: "/zerodaysquad_ui_1784297664305.png",
      githubUrl: "https://github.com/alikamal234-gif/ZeroDaySquad",
      liveUrl: null,
    },
    {
      title: "TifawinSouk 2025",
      desc: "Marketplace en ligne pour la vente de produits artisanaux avec gestion des utilisateurs et produits.",
      tech: ["HTML", "TailwindCSS", "CSS", "JavaScript", "Laravel"],
      image: "/tifawinsouk_ui_1784297694359.png",
      githubUrl: "https://github.com/alikamal234-gif/TifawinSouk_V1",
      liveUrl: null,
    },
    {
      title: "Global Education 2026",
      desc: "Plateforme éducative dédiée à l'orientation académique et aux études à l'international.",
      tech: ["Next.js", "React", "TypeScript", "Node.js", "GraphQL", "MongoDB"],
      image: "/globaleducation_ui_1784297717479.png",
      githubUrl: null,
      liveUrl: "https://www.globaleducation.store",
    },
    {
      title: "Site Web Portfolio 2026",
      desc: "Portfolio personnel responsive présentant mes projets et compétences.",
      tech: ["HTML", "CSS", "JavaScript", "React"],
      image: "/portfolio_ui_1784297736993.png",
      githubUrl: "https://github.com/alikamal234-gif/portfolioAliKamal",
      liveUrl: "https://alikamal.vercel.app",
    },
  ];

  if (!mounted) return null;

  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <Logo3D />
          </div>
          <div className="nav-links">
            <a href="#about" className="nav-link">À propos</a>
            <a href="#skills" className="nav-link">Compétences</a>
            <a href="#experience" className="nav-link">Expérience</a>
            <a href="#projects" className="nav-link">Projets</a>
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
              {theme === "light" ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="about" className="hero container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Bonjour, je suis <br /><span className="text-accent">Ali Kamal</span></h1>
              <p>
                Développeur Web Full Stack junior, passionné par le développement d'applications web performantes et sécurisées. Je crée des expériences numériques riches et interactives.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn-primary">Voir mes projets</a>
                <a href="/Ali_kamal_CV.pdf" download className="btn-secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                  Télécharger CV
                </a>
              </div>
            </div>
            <div className="hero-image-container">
              <div className="hero-icon-wrapper linkedin">
                <a href="https://www.linkedin.com/in/ali-kamal-0902933a-k0/" target="_blank" rel="noopener noreferrer" className="hero-icon" aria-label="LinkedIn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>
              <div className="hero-icon-wrapper github">
                <a href="https://github.com/alikamal234-gif" target="_blank" rel="noopener noreferrer" className="hero-icon" aria-label="GitHub">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
              </div>
              <div className="hero-icon-wrapper phone">
                <a href="tel:+212657499843" className="hero-icon" aria-label="Phone">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </a>
              </div>
              <div className="hero-icon-wrapper email">
                <a href="mailto:alikamal0675@gmail.com" className="hero-icon" aria-label="Email">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </a>
              </div>

              <div className="hero-image-wrapper">
                <Image
                  src="/profile.png"
                  alt="Ali Kamal"
                  width={500}
                  height={500}
                  className="hero-image"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section container">
          <h2 className="section-title">Mes Compétences</h2>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <div key={index} className="skill-category">
                <div className="orbit-center">
                  <h3>{group.category}</h3>
                </div>
                <div className="orbit-container">
                  {group.tags.map((tag, tagIndex) => {
                    const angle = (360 / group.tags.length) * tagIndex;
                    return (
                      <div
                        key={tagIndex}
                        className="orbit-item"
                        style={{ '--angle': `${angle}deg` } as React.CSSProperties}
                      >
                        <span className="skill-tag">
                          <span className="skill-tag-text">{tag}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" className="section container" style={{ backgroundColor: 'var(--card-bg)', borderRadius: '2rem', padding: '4rem 2rem' }}>
          <h2 className="section-title">Parcours</h2>

          <div className="timeline">
            {/* Education 2 (Oldest) */}
            <div className="timeline-item" style={{ transitionDelay: '0s' }}>
              <div className="timeline-date">2024 - 2025</div>
              <h3 className="timeline-title">2ème année Baccalauréat Sciences Physiques</h3>
              <div className="timeline-subtitle">Lycée Tinmel, El Haouz</div>
            </div>

            {/* Education 1 */}
            <div className="timeline-item" style={{ transitionDelay: '0.3s' }}>
              <div className="timeline-date">2025 - en cours</div>
              <h3 className="timeline-title">Développement Web Full Stack (1ère année)</h3>
              <div className="timeline-subtitle">YouCode (UM6P), Youssoufia</div>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Formation intensive axée sur le développement d'applications web modernes (Front-end et Back-end) avec projets pratiques en méthodologie Agile.
              </p>
            </div>

            {/* Experience (Newest) */}
            <div className="timeline-item" style={{ transitionDelay: '0.6s' }}>
              <div className="timeline-date">07/05/2026 - 07/07/2026</div>
              <h3 className="timeline-title">Stagiaire Développeur Web</h3>
              <div className="timeline-subtitle">URBA EVENT</div>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Participation au développement et à la maintenance d'applications web. Collaboration avec l'équipe technique sur différentes fonctionnalités et contribution à l'amélioration de l'expérience utilisateur.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" style={{ position: 'relative', overflow: 'hidden', padding: '5rem 0' }}>

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <h2 className="section-title">Projets Récents</h2>
            <div className="projects-marquee">
              {[0, 1].map((trackIndex) => (
                <div key={trackIndex} className="projects-track" aria-hidden={trackIndex === 1 ? "true" : "false"}>
                  {projects.map((project, index) => (
                    <div key={`${trackIndex}-${index}`} className="project-card">
                      <Image src={project.image} alt={project.title} fill className="project-image" />
                      <div className="project-overlay"></div>
                      <div className="project-content">
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-desc">{project.desc}</p>
                        <div className="project-tech">
                          {project.tech.map((tech, techIndex) => {
                            const iconUrl = getTechIcon(tech);
                            return (
                              <span key={techIndex} className="tech-badge">
                                {iconUrl && <img src={iconUrl} alt={tech} width={14} height={14} />}
                                {tech}
                              </span>
                            );
                          })}
                        </div>
                        <div className="project-actions">
                          <a href={project.githubUrl || "#"} title="Code Source" target={project.githubUrl ? "_blank" : "_self"} className={`btn-project ${!project.githubUrl ? 'disabled' : ''}`} onClick={(e) => !project.githubUrl && e.preventDefault()}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
                          </a>
                          <a href={project.liveUrl || "#"} title="Site Web" target={project.liveUrl ? "_blank" : "_self"} className={`btn-project ${!project.liveUrl ? 'disabled' : ''}`} onClick={(e) => !project.liveUrl && e.preventDefault()}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section container">
          <div className="contact-container">
            <h2 className="section-title">Contactez-moi</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '2rem' }}>
              Vous avez un projet en tête ou vous souhaitez simplement dire bonjour ? N'hésitez pas à me contacter !
            </p>

            <form onSubmit={handleContactSubmit} className="contact-form-container">
              <div className="contact-form-left">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Nom complet</label>
                    <input type="text" id="name" required value={contactData.name} onChange={e => setContactData({ ...contactData, name: e.target.value })} placeholder="Votre nom" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Adresse email</label>
                    <input type="email" id="email" required value={contactData.email} onChange={e => setContactData({ ...contactData, email: e.target.value })} placeholder="votre@email.com" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" required value={contactData.message} onChange={e => setContactData({ ...contactData, message: e.target.value })} placeholder="Votre message ici..." rows={4}></textarea>
                </div>

                <button type="submit" className="btn-primary form-submit-btn">
                  {contactMethod === 'email' ? 'Envoyer par Email' : 'Envoyer via WhatsApp'}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </div>

              <div className="contact-form-right">
                <label className="method-title">Envoi via</label>
                <div className="method-icons-vertical">
                  <label className={`radio-icon-label ${contactMethod === 'email' ? 'active' : ''}`} title="Email">
                    <input type="radio" name="method" value="email" checked={contactMethod === 'email'} onChange={() => setContactMethod('email')} />
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </label>
                  <label className={`radio-icon-label ${contactMethod === 'whatsapp' ? 'active' : ''}`} title="WhatsApp">
                    <input type="radio" name="method" value="whatsapp" checked={contactMethod === 'whatsapp'} onChange={() => setContactMethod('whatsapp')} />
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                  </label>
                </div>
              </div>
            </form>

            <div className="contact-links" style={{ marginTop: '3rem' }}>
              <a href="mailto:alikamal0675@gmail.com" className="contact-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                alikamal0675@gmail.com
              </a>
              <a href="tel:+212657499843" className="contact-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                +212 657 49 98 43
              </a>
              <a href="https://github.com/alikamal234-gif" target="_blank" rel="noopener noreferrer" className="contact-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/ali-kamal-0902933a-k0/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <p>© {new Date().getFullYear()} Ali Kamal. Tous droits réservés.</p>
      </footer>
    </>
  );
}
