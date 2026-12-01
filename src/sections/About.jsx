import React, { useEffect, useRef, useState } from 'react';

/* Reveals the section once, the first time it scrolls into view */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function About() {
  const [ref, inView] = useInView(0.15);

  // One orchestrated entrance: every block uses this, staggered by delay (ms)
  const reveal = (delay = 0) => ({
    style: { transitionDelay: inView ? `${delay}ms` : '0ms' },
    className: `transition-all duration-[800ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-28"
    >
      {/* Local keyframes so the component works without touching tailwind.config */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulseDot {
          0% { box-shadow: 0 0 0 0 rgba(245,158,11,0.55); }
          70% { box-shadow: 0 0 0 8px rgba(245,158,11,0); }
          100% { box-shadow: 0 0 0 0 rgba(245,158,11,0); }
        }
      `}</style>

      <div className="bg-[#111216]/94 backdrop-blur-2xl p-6 sm:p-10 lg:p-14 rounded-3xl border border-white/15 shadow-2xl">
        {/* items-stretch makes both columns the same height so text and portrait line up */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* ───────────── LEFT COLUMN ───────────── */}
          <div className="lg:col-span-5 flex flex-col">
            <div {...reveal(0)}>
              <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest block mb-3">
                [ SOMETHING ABOUT ME ]
              </span>

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white uppercase tracking-tight leading-tight">
                DEVELOPING WITH DISCIPLINE
              </h2>

              {/* Accent rule that draws itself in */}
              <div className="mt-5 h-[2px] w-full max-w-[340px] bg-white/10 overflow-hidden rounded-full">
                <div
                  className={`h-full bg-gradient-to-r from-amber-500 to-amber-500/0 transition-[width] duration-[1400ms] ease-out delay-300 motion-reduce:transition-none ${inView ? 'w-full' : 'w-0'
                    }`}
                />
              </div>
            </div>

            {/* INTERACTIVE PORTRAIT */}
            <div {...reveal(200)}>
              <div className="relative group w-full max-w-[340px] mt-8 sm:mt-10 mx-auto lg:mx-0">
                {/* Background glow */}
                <div className="absolute inset-10 bg-amber-500/20 blur-[65px] rounded-full opacity-40 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />

                {/* Portrait frame */}
                <div className="relative rounded-2xl p-[2px] overflow-hidden bg-gradient-to-br from-amber-500/80 via-white/10 to-amber-700/60 shadow-xl transition-all duration-700 ease-out motion-safe:group-hover:-rotate-1 motion-safe:group-hover:scale-[1.02] group-hover:shadow-[0_20px_70px_rgba(245,158,11,0.18)]">
                  <div className="relative overflow-hidden rounded-2xl bg-[#111216] aspect-[4/5]">
                    <img
                      src="/images/profile.jpg"
                      alt="Portrait of Haziq Ahmed"
                      loading="lazy"
                      className="w-full h-full object-cover object-center grayscale-[35%] scale-100 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-110"
                    />

                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500" />

                    {/* Moving light effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg]" />

                    {/* Status badge, now inside the frame so it never overlaps the heading */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="flex items-center gap-2 bg-[#17181d]/90 backdrop-blur-md border border-amber-500/40 rounded-full pl-3 pr-4 py-1.5 shadow-lg shadow-black/30 motion-safe:animate-[float_4s_ease-in-out_infinite]">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 motion-safe:animate-[pulseDot_2s_ease-out_infinite]" />
                        </span>
                        <span className="font-mono text-[10px] text-amber-400 tracking-widest uppercase">
                          ABOUT ME
                        </span>
                      </div>
                    </div>

                    {/* Bottom label */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between">
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.25em] text-amber-400 uppercase mb-1">
                          THE PERSON BEHIND THE CODE
                        </span>
                        <span className="block text-white font-bold text-lg tracking-wide">
                          HAZIQ AHMED
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative corner lines */}
                <div className="absolute -bottom-3 -left-3 w-16 h-16 border-l border-b border-amber-500/50 rounded-bl-2xl pointer-events-none transition-all duration-500 group-hover:w-20 group-hover:h-20" />
                <div className="absolute -top-3 -right-3 w-16 h-16 border-r border-t border-amber-500/30 rounded-tr-2xl pointer-events-none transition-all duration-500 group-hover:w-20 group-hover:h-20" />
              </div>
            </div>
          </div>

          {/* ───────────── RIGHT COLUMN ───────────── */}
          {/* justify-between: paragraphs start level with the top label,
              the info row ends level with the bottom of the portrait */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10 font-mono text-sm sm:text-base text-zinc-200 leading-relaxed font-medium">
            <div className="relative lg:pl-8">
              {/* Vertical accent line that grows down the text */}
              <div className="hidden lg:block absolute left-0 top-1 bottom-1 w-px bg-white/10 overflow-hidden">
                <div
                  className={`w-full bg-amber-500 transition-[height] duration-[1600ms] ease-out delay-500 motion-reduce:transition-none ${inView ? 'h-full' : 'h-0'
                    }`}
                />
              </div>

              <div className="space-y-6">
                <p {...reveal(300)}>
                  I specialize in designing and developing end-to-end software solutions across web,
                  backend, and mobile platforms. My technical experience spans the MERN stack,
                  Flutter, and ASP.NET Core, allowing me to work across different layers of the
                  development process. I focus on building scalable applications supported by
                  well-structured architecture, efficient database systems, robust API integrations,
                  and intuitive user experiences.
                </p>
                <p {...reveal(450)}>
                  My development approach combines technical precision with practical
                  problem-solving. I believe that great software is not defined solely by its
                  functionality, but also by how efficiently, reliably, and intuitively it performs.
                  From designing application architecture and implementing complex business logic to
                  managing data workflows and integrating backend services, I pay close attention to
                  the details that contribute to a dependable final product.
                </p>
              </div>
            </div>

            {/* Info row */}
            <div
              {...reveal(600)}
              className={`${reveal(600).className} grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-8 border-t border-white/15`}
            >
              <div className="group/info flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-amber-500/40 hover:bg-white/[0.05] hover:-translate-y-0.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 text-amber-500 transition-colors duration-300 group-hover/info:bg-amber-500/10">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                </span>
                <div>
                  <span className="text-amber-500 block text-xs font-bold uppercase tracking-wider mb-1">
                    LOCATION
                  </span>
                  <span className="font-bold text-white text-base">
                    Karachi, Pakistan (PKT)
                  </span>
                </div>
              </div>

              <div className="group/info flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-amber-500/40 hover:bg-white/[0.05] hover:-translate-y-0.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 text-amber-500 transition-colors duration-300 group-hover/info:bg-amber-500/10">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 7l-5 5 5 5" />
                    <path d="M16 7l5 5-5 5" />
                    <path d="M14 4l-4 16" />
                  </svg>
                </span>
                <div>
                  <span className="text-amber-500 block text-xs font-bold uppercase tracking-wider mb-1">
                    DISCIPLINE
                  </span>
                  <span className="font-bold text-white text-base">
                    Frontend, Backend, Mobile &amp; Web Systems
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
