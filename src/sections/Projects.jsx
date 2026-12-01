
import React, { useState, useRef, useEffect } from 'react';
import * as projectSource from '../data/projects';
import ProjectModal from '../components/ProjectModal';
import Lightbox from '../components/Lightbox';

const GITHUB_PROFILE = 'https://github.com/haziqhub';

// Reusable featured project card
function FeaturedProjectCard({
  project,
  number,
  fallbackFolder,
  fallbackTitle,
  description,
  technologies,
  onSelect,
  onOpenLightbox,
  getGithubUrl,
  handleCardMouseMove
}) {
  if (!project) return null;

  const primaryImage =
    project.primaryImage || `/images/${fallbackFolder}/1.png`;

  const secondaryImages =
    project.secondaryImages?.length > 0
      ? project.secondaryImages
      : [
        `/images/${fallbackFolder}/2.png`,
        `/images/${fallbackFolder}/3.png`
      ];

  const projectTechnologies =
    project.technologies?.length > 0
      ? project.technologies
      : technologies;

  return (
    <article
      onMouseMove={handleCardMouseMove}
      className="spotlight-card bg-[#0c0d12]/96 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-300 hover:border-amber-500/40"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6 mb-6">
        <div>
          <span className="font-mono text-xs font-bold text-amber-500 block mb-1">
            {number} // {(project.category || 'WEB APPLICATION').toUpperCase()}
          </span>

          <h3 className="font-display font-extrabold text-2xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            {project.title || fallbackTitle}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="flex-1 sm:flex-none font-mono text-xs font-bold px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-xl active:scale-95 transition-all cursor-pointer"
          >
            MORE IMAGES ↗
          </button>

          <a
            href={getGithubUrl(project)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none text-center font-mono text-xs font-bold px-5 py-2.5 bg-white text-black rounded-xl hover:bg-zinc-200 active:scale-95 transition-all"
          >
            GITHUB REPO ↗
          </a>
        </div>
      </div>

      <p className="font-mono text-xs sm:text-sm text-zinc-200 font-medium leading-relaxed mb-6 max-w-4xl">
        {description || project.description}
      </p>

      <div className="flex flex-wrap gap-2 font-mono text-[11px] sm:text-xs font-semibold mb-8">
        {projectTechnologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-white/[0.08] border border-white/15 rounded-lg text-zinc-100"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => onOpenLightbox(project, 0)}
          className="md:col-span-2 aspect-video bg-black/50 border border-white/15 rounded-2xl p-2.5 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
        >
          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 bg-black/80 text-white font-mono text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
            EXPAND FULLSCREEN ↗
          </span>

          <img
            src={primaryImage}
            alt={`${project.title || fallbackTitle} Main Screen`}
            decoding="async"
            className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = `/images/${fallbackFolder}/1.png`;
            }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-1 gap-3 sm:gap-4">
          {secondaryImages.map((imgSrc, i) => (
            <div
              key={i}
              onClick={() => onOpenLightbox(project, i + 1)}
              className="aspect-video bg-black/50 border border-white/15 rounded-2xl p-2 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
            >
              <img
                src={imgSrc}
                alt={`${project.title || fallbackTitle} Screen ${i + 1}`}
                decoding="async"
                className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `/images/${fallbackFolder}/${i + 2}.png`;
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    images: [],
    currentIndex: 0
  });

  const [bmwMuted, setBmwMuted] = useState(true);
  const bmwVideoRef = useRef(null);

  // Lock scrolling whenever a modal or lightbox is open
  useEffect(() => {
    const isAnyOpen = Boolean(
      selectedProject || lightboxState.isOpen
    );

    document.body.style.overflow = isAnyOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, lightboxState.isOpen]);

  // Load and sort projects
  const rawProjects = Array.isArray(projectSource.projectsData)
    ? projectSource.projectsData
    : [];

  const sortedProjects = [...rawProjects].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  // Each project has its own ID and variable
  const stayoraProject =
    sortedProjects.find((p) => p.id === 'stayora') ||
    sortedProjects.find((p) => p.id === 'hotel-management-system') ||
    null;

  const laptopHarbor =
    sortedProjects.find((p) => p.id === 'laptop-harbor') ||
    null;

  const insuranceSystem =
    sortedProjects.find((p) => p.id === 'insurance-system') ||
    null;

  const bmwConcept =
    sortedProjects.find((p) => p.id === 'bmw-concept') ||
    null;

  // Featured projects are excluded from secondary projects
  const featuredIds = [
    'stayora',
    'hotel-management-system',
    'laptop-harbor',
    'insurance-system',
    'bmw-concept'
  ];

  const secondaryProjects = sortedProjects.filter(
    (p) => !featuredIds.includes(p.id)
  );

  // GitHub URL helper
  const getGithubUrl = (project) => {
    return project?.githubUrl?.trim() || GITHUB_PROFILE;
  };

  // BMW video sound toggle
  const toggleBmwSound = () => {
    if (!bmwVideoRef.current) return;

    bmwVideoRef.current.muted = !bmwVideoRef.current.muted;
    setBmwMuted(bmwVideoRef.current.muted);
  };

  // Open project image gallery
  const openLightboxForProject = (project, startIndex = 0) => {
    if (!project) return;

    const imgs =
      project.galleryImages?.length > 0
        ? project.galleryImages
        : [
          {
            src: project.primaryImage || '/images/GS/1.png',
            title: project.title
          },
          ...(project.secondaryImages || []).map((src, i) => ({
            src,
            title: `${project.title} Image ${i + 2}`
          }))
        ];

    setLightboxState({
      isOpen: true,
      images: imgs,
      currentIndex: Math.min(startIndex, imgs.length - 1)
    });
  };

  const closeLightbox = () => {
    setLightboxState((prev) => ({
      ...prev,
      isOpen: false
    }));
  };

  const navigateLightbox = (newIndex) => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: newIndex
    }));
  };

  // Spotlight card mouse effect
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      '--mouse-x',
      `${e.clientX - rect.left}px`
    );

    e.currentTarget.style.setProperty(
      '--mouse-y',
      `${e.clientY - rect.top}px`
    );
  };

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-28"
    >
      {/* SECTION HEADER */}
      <div className="flex justify-between items-end mb-12 sm:mb-16 border-b border-white/10 pb-6">
        <div>
          <span className="font-mono text-xs font-bold text-amber-500 uppercase block tracking-widest">
            [ PORTFOLIO SHOWCASE ]
          </span>

          <h2 className="font-display font-extrabold text-3xl sm:text-6xl text-white uppercase tracking-tight mt-1">
            PROJECTS
          </h2>
        </div>
      </div>

      <div className="space-y-12 sm:space-y-16">

        {/* ================= 1. STAYORA HOTEL MANAGEMENT SYSTEM ================= */}

        <FeaturedProjectCard
          project={stayoraProject}
          number="01"
          fallbackFolder="Stayora"
          fallbackTitle="STAYORA HOTEL MANAGEMENT SYSTEM"
          description="Stayora is a full-stack hotel management system designed to simplify hotel operations and enhance the guest experience. It features dedicated guest and admin dashboards, room management, online booking management, user and staff management, invoices and payments, housekeeping, and service request management. Built with React.js and Node.js."
          technologies={[
            'React.js',
            'Node.js',
            'Express.js',
            'REST API',
            'JavaScript'
          ]}
          onSelect={setSelectedProject}
          onOpenLightbox={openLightboxForProject}
          getGithubUrl={getGithubUrl}
          handleCardMouseMove={handleCardMouseMove}
        />

        {/* ================= 2. LAPTOP HARBOR ================= */}

        {laptopHarbor && (
          <article
            onMouseMove={handleCardMouseMove}
            className="spotlight-card bg-[#0c0d12]/96 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-300 hover:border-amber-500/40"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6 mb-6">
              <div>
                <span className="font-mono text-xs font-bold text-amber-500 block mb-1">
                  02 // {(laptopHarbor.category || 'MOBILE APP').toUpperCase()}
                </span>

                <h3 className="font-display font-extrabold text-2xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
                  {laptopHarbor.title || 'LAPTOP HARBOR'}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedProject(laptopHarbor)}
                  className="flex-1 sm:flex-none font-mono text-xs font-bold px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-xl active:scale-95 transition-all cursor-pointer"
                >
                  MORE IMAGES ↗
                </button>

                <a
                  href={getGithubUrl(laptopHarbor)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none text-center font-mono text-xs font-bold px-5 py-2.5 bg-white text-black rounded-xl hover:bg-zinc-200 active:scale-95 transition-all"
                >
                  GITHUB REPO ↗
                </a>
              </div>
            </div>

            <p className="font-mono text-xs sm:text-sm text-zinc-200 font-medium leading-relaxed mb-6 max-w-4xl">
              {laptopHarbor.description}
            </p>

            <div className="flex flex-wrap gap-2 font-mono text-[11px] sm:text-xs font-semibold mb-8">
              {(laptopHarbor.technologies || [
                'Flutter',
                'Dart',
                'Firebase'
              ]).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-white/[0.08] border border-white/15 rounded-lg text-zinc-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div
                onClick={() => openLightboxForProject(laptopHarbor, 0)}
                className="md:col-span-8 aspect-video bg-black/50 border border-white/15 rounded-2xl p-2.5 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
              >
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 bg-black/80 text-white font-mono text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                  EXPAND FULLSCREEN ↗
                </span>

                <img
                  src={laptopHarbor.primaryImage || '/images/LH/1.png'}
                  alt="Laptop Harbor Main Screen"
                  decoding="async"
                  className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/LH/1.png';
                  }}
                />
              </div>

              <div className="md:col-span-4 grid grid-cols-2 gap-3 sm:gap-4">
                {(laptopHarbor.secondaryImages || [
                  '/images/LH/2.png',
                  '/images/LH/3.png'
                ]).map((imgSrc, i) => (
                  <div
                    key={i}
                    onClick={() => openLightboxForProject(laptopHarbor, i + 1)}
                    className="aspect-[9/16] bg-black/50 border border-white/15 rounded-2xl p-2 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
                  >
                    <img
                      src={imgSrc}
                      alt={`Laptop Harbor Screen ${i + 1}`}
                      decoding="async"
                      className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `/images/LH/${i + 2}.png`;
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </article>
        )}

        {/* ================= 3. INSURANCE SYSTEM ================= */}
        {/* ================= 3. INSURANCE SYSTEM ================= */}

        {insuranceSystem && (
          <article
            onMouseMove={handleCardMouseMove}
            className="spotlight-card bg-[#0c0d12]/96 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-300 hover:border-amber-500/40"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6 mb-6">
              <div>
                <span className="font-mono text-xs font-bold text-amber-500 block mb-1">
                  02 // {(insuranceSystem.category || 'WEB PLATFORM').toUpperCase()}
                </span>

                <h3 className="font-display font-extrabold text-2xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
                  {insuranceSystem.title || 'INSURANCE SYSTEM'}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedProject(insuranceSystem)}
                  className="flex-1 sm:flex-none font-mono text-xs font-bold px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-xl active:scale-95 transition-all cursor-pointer"
                >
                  MORE IMAGES ↗
                </button>

                <a
                  href={getGithubUrl(insuranceSystem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none text-center font-mono text-xs font-bold px-5 py-2.5 bg-white text-black rounded-xl hover:bg-zinc-200 active:scale-95 transition-all"
                >
                  GITHUB REPO ↗
                </a>
              </div>
            </div>

            <p className="font-mono text-xs sm:text-sm text-zinc-200 font-medium leading-relaxed mb-6 max-w-4xl">
              {insuranceSystem.description}
            </p>

            <div className="flex flex-wrap gap-2 font-mono text-[11px] sm:text-xs font-semibold mb-8">
              {(insuranceSystem.technologies || [
                'ASP.NET Core',
                'C#',
                'SQL Server'
              ]).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-white/[0.08] border border-white/15 rounded-lg text-zinc-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                onClick={() => openLightboxForProject(insuranceSystem, 0)}
                className="md:col-span-2 aspect-video bg-black/50 border border-white/15 rounded-2xl p-2.5 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
              >
                <img
                  src={insuranceSystem.primaryImage || '/images/Insurance/1.png'}
                  alt="Insurance System Main Screen"
                  decoding="async"
                  className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/Insurance/1.png';
                  }}
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-1 gap-3 sm:gap-4">
                {(insuranceSystem.secondaryImages || [
                  '/images/Insurance/2.png',
                  '/images/Insurance/3.png'
                ]).map((imgSrc, i) => (
                  <div
                    key={i}
                    onClick={() => openLightboxForProject(insuranceSystem, i + 1)}
                    className="aspect-video bg-black/50 border border-white/15 rounded-2xl p-2 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
                  >
                    <img
                      src={imgSrc}
                      alt={`Insurance Screen ${i + 1}`}
                      decoding="async"
                      className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `/images/Insurance/${i + 2}.png`;
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </article>
        )}

        {/* ================= SECONDARY PROJECTS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {secondaryProjects.map((proj) => {
            const fallbackImg =
              proj.primaryImage || '/images/GS/1.png';

            return (
              <article
                key={proj.id}
                onMouseMove={handleCardMouseMove}
                className="spotlight-card bg-[#0c0d12]/96 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-amber-500/40"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-mono text-xs font-bold text-amber-500">
                      0{proj.order} // {(proj.category || 'PROJECT').toUpperCase()}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="font-mono text-xs font-bold text-zinc-400 hover:text-white underline cursor-pointer"
                    >
                      SHOW MORE ↗
                    </button>
                  </div>

                  <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white uppercase tracking-tight mb-2">
                    {proj.title}
                  </h4>

                  <p className="font-mono text-xs text-zinc-200 font-medium leading-relaxed mb-6">
                    {proj.description}
                  </p>
                </div>

                <div
                  onClick={() => openLightboxForProject(proj, 0)}
                  className="aspect-video bg-black/50 border border-white/15 rounded-2xl p-2 shadow-md overflow-hidden relative group cursor-pointer hover:border-amber-500/50 transition-colors flex items-center justify-center"
                >
                  <img
                    src={fallbackImg}
                    alt={`${proj.title} Interface`}
                    decoding="async"
                    className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImg;
                    }}
                  />
                </div>

                <div className="flex gap-3 sm:gap-4 mt-6">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 bg-white/10 hover:bg-white/20 border border-white/15 font-mono text-xs font-bold rounded-xl active:scale-95 transition text-white"
                    >
                      LIVE PREVIEW ↗
                    </a>
                  )}

                  <a
                    href={getGithubUrl(proj)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 bg-white text-black font-mono text-xs font-bold rounded-xl hover:bg-zinc-200 active:scale-95 transition"
                  >
                    GITHUB REPO ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ================= MODAL & LIGHTBOX ================= */}

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLightboxWithIndex={(idx) => {
          if (selectedProject) {
            openLightboxForProject(selectedProject, idx);
          }
        }}
      />

      <Lightbox
        isOpen={lightboxState.isOpen}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </section>
  );
}
