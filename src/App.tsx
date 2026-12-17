import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ArrowRight, Code2, Layers3, Sparkles, Terminal, Globe2, Menu, X } from 'lucide-react'
import { useState } from 'react'

type Project = { url: string; name: string; type: string; color: string; mark: string; line: string }
const projects: Project[] = [
  { url: 'https://openmeetfree.vercel.app/', name: 'OpenMeet', type: 'Community · Events', color: 'from-cyan-400/30 via-blue-500/10 to-transparent', mark: 'OM', line: 'Meet people. Make things happen.' },
  { url: 'https://cineflixbymj.vercel.app/', name: 'Cineflix', type: 'Entertainment · Streaming', color: 'from-red-500/30 via-orange-500/10 to-transparent', mark: 'C', line: 'Your next favorite story.' },
  { url: 'https://chemverse-five.vercel.app/', name: 'Chemverse', type: 'Education · Science', color: 'from-emerald-400/30 via-teal-500/10 to-transparent', mark: 'CV', line: 'Chemistry, made curious.' },
  { url: 'https://brainvaultbymj.vercel.app/', name: 'Brainvault', type: 'Productivity · Knowledge', color: 'from-violet-400/30 via-indigo-500/10 to-transparent', mark: 'B', line: 'A home for your best ideas.' },
  { url: 'https://bazaarloop.vercel.app/', name: 'Bazaarloop', type: 'Commerce · Marketplace', color: 'from-amber-300/30 via-orange-500/10 to-transparent', mark: 'BL', line: 'Good finds go around.' },
  { url: 'https://copycatbymj.vercel.app/', name: 'Copycat', type: 'Developer tools · AI', color: 'from-pink-400/30 via-fuchsia-500/10 to-transparent', mark: 'CC', line: 'Create with a little help.' },
  { url: 'https://tabkitty.vercel.app/', name: 'Tabkitty', type: 'Browser · Productivity', color: 'from-rose-300/30 via-pink-500/10 to-transparent', mark: 'tk', line: 'A happier new tab.' },
  { url: 'https://creatorkit-studio.vercel.app/', name: 'Creatorkit Studio', type: 'Creator tools', color: 'from-lime-300/30 via-green-500/10 to-transparent', mark: 'CK', line: 'Everything creators need.' },
  { url: 'https://personatab.vercel.app/', name: 'Personatab', type: 'Browser · Personalization', color: 'from-sky-300/30 via-blue-500/10 to-transparent', mark: 'P', line: 'Make your space yours.' },
  { url: 'https://emailreplyassistant.vercel.app/', name: 'Email Reply Assistant', type: 'AI · Communication', color: 'from-blue-300/30 via-indigo-500/10 to-transparent', mark: '✳', line: 'Thoughtful replies, faster.' },
  { url: 'https://nexusextension.vercel.app/', name: 'Nexus', type: 'Browser · Extension', color: 'from-orange-300/30 via-rose-500/10 to-transparent', mark: 'N', line: 'Your workflow, connected.' },
  { url: 'https://youareyou.vercel.app/', name: 'You Are You', type: 'Wellbeing · Reflection', color: 'from-purple-300/30 via-fuchsia-500/10 to-transparent', mark: 'YOU', line: 'A little closer to yourself.' },
  { url: 'https://sableharness.vercel.app/', name: 'Sable Harness', type: 'Developer tools', color: 'from-stone-300/30 via-zinc-500/10 to-transparent', mark: 'S', line: 'Build a stronger foundation.' },
  { url: 'https://quizpartyplay.vercel.app/', name: 'Quiz Party', type: 'Games · Social', color: 'from-yellow-300/30 via-orange-500/10 to-transparent', mark: 'QP', line: 'Bring your smartest friends.' },
  { url: 'https://forgeharness.vercel.app/', name: 'Forge Harness', type: 'Developer tools', color: 'from-orange-400/30 via-amber-500/10 to-transparent', mark: 'F', line: 'A better way to build.' },
  { url: 'https://axiomatascience.vercel.app/', name: 'Axiomata Science', type: 'Education · STEM', color: 'from-teal-300/30 via-cyan-500/10 to-transparent', mark: 'A', line: 'Science meets possibility.' },
  { url: 'https://codespaceweb.vercel.app/', name: 'Codespace', type: 'Development · Web', color: 'from-indigo-300/30 via-blue-500/10 to-transparent', mark: '</>', line: 'A space to make it work.' },
  { url: 'https://autoswipefree.vercel.app/', name: 'Autoswipe', type: 'Utility · Mobile', color: 'from-fuchsia-300/30 via-pink-500/10 to-transparent', mark: '↗', line: 'Less scrolling. More living.' },
  { url: 'https://writeform.vercel.app/', name: 'Writeform', type: 'Writing · Productivity', color: 'from-sky-300/30 via-violet-500/10 to-transparent', mark: 'W', line: 'Let the words find a way.' },
  { url: 'https://travelmatebymj.vercel.app/', name: 'Travelmate', type: 'Travel · Planning', color: 'from-lime-300/30 via-emerald-500/10 to-transparent', mark: '✳', line: 'Take the scenic route.' },
]
const services = [
  ['01', 'Web applications', 'From first sketch to a finished product—fast, accessible, and built to grow.'],
  ['02', 'Frontend engineering', 'Responsive interfaces with thoughtful details, fluid motion, and a clear point of view.'],
  ['03', 'Product & UI design', 'Turning complex ideas into simple, welcoming experiences people enjoy using.'],
  ['04', 'AI & experiments', 'Practical AI features and creative prototypes that make everyday work feel lighter.'],
]
const nav = [['About', '#about'], ['Services', '#services'], ['Projects', '#projects'], ['Contact', '#contact']]

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .7, delay, ease: [.25, .1, .25, 1] }}>{children}</motion.div>
}
function ProjectArt({ project, index }: { project: Project; index: number }) {
  return <div className={`project-art relative h-full min-h-[225px] bg-gradient-to-br ${project.color} p-4 sm:p-6`}>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(255,255,255,.11),transparent_32%)]" />
    <div className="relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-[16px] border border-white/15 bg-[#101111]/80 shadow-2xl backdrop-blur-sm">
      <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3"><i className="h-1.5 w-1.5 rounded-full bg-white/25"/><i className="h-1.5 w-1.5 rounded-full bg-white/25"/><i className="h-1.5 w-1.5 rounded-full bg-white/25"/><span className="ml-2 h-1 w-1/3 rounded bg-white/10"/></div>
      <div className="relative flex flex-1 items-center justify-between px-5 sm:px-8">
        <div className="relative z-10 max-w-[62%]"><div className="mb-3 inline-flex rounded-full border border-white/15 bg-white/[.06] px-2.5 py-1 text-[8px] uppercase tracking-[.2em] text-white/60">{project.type}</div><div className="max-w-[250px] text-[clamp(1.45rem,4vw,3.4rem)] font-semibold leading-[.92] tracking-[-.04em] text-white">{project.line}</div><div className="mt-4 flex items-center gap-2 text-[9px] uppercase tracking-[.18em] text-white/55">Explore project <ArrowRight size={11}/></div></div>
        <div className="absolute right-[8%] top-1/2 grid h-[96px] w-[96px] -translate-y-1/2 place-items-center rounded-[28px] border border-white/15 bg-white/[.07] text-3xl font-medium text-white/80 shadow-[0_15px_60px_rgba(0,0,0,.3)] sm:h-[132px] sm:w-[132px] sm:rounded-[36px] sm:text-5xl" style={{ transform: `translateY(-50%) rotate(${index % 2 ? 8 : -8}deg)` }}>{project.mark}</div>
        <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-white/10 blur-3xl" />
      </div>
      <div className="flex h-8 items-center justify-between border-t border-white/10 px-3 text-[8px] uppercase tracking-[.15em] text-white/40"><span>{project.name}</span><span>0{(index % 9) + 1} / 20</span></div>
    </div>
    <div className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-1/2 rounded-full bg-white/[.04] blur-[55px]" />
  </div>
}
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (Math.min(6, 6 - index) * .012)])
  return <motion.article ref={ref} style={{ scale }} className="project-card group overflow-hidden rounded-[26px] sm:rounded-[34px]">
    <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`} className="grid md:grid-cols-[.8fr_1.2fr]">
      <div className="flex flex-col justify-between p-5 sm:p-7 md:p-9">
        <div className="flex items-start justify-between"><span className="text-[11px] uppercase tracking-[.22em] text-white/45">Featured project</span><ArrowUpRight size={19} className="text-white/50 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"/></div>
        <div className="mt-9 md:mt-20"><p className="mb-2 text-xs uppercase tracking-[.2em] text-lime/80">{project.type}</p><h3 className="text-4xl font-semibold leading-none tracking-tight sm:text-5xl">{project.name}</h3><p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-white/55">{project.line}</p></div>
        <span className="mt-9 inline-flex items-center gap-3 text-[11px] uppercase tracking-[.2em] text-white/75">Visit live site <span className="grid h-8 w-8 place-items-center rounded-full border border-white/25 transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink"><ArrowUpRight size={14}/></span></span>
      </div>
      <ProjectArt project={project} index={index}/>
    </a>
  </motion.article>
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const featured = projects.slice(0, 6)
  return <main className="overflow-x-clip bg-ink text-paper">
    <section className="grain relative flex min-h-[640px] h-[100svh] max-h-[1100px] sm:min-h-[720px] flex-col overflow-hidden" id="top">
      <nav className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[.12em]"><span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-xs">MJ</span><span>Mufaddal Jaorawala<span className="ml-1 text-lime">.</span></span></a>
        <div className="hidden w-[43%] items-center justify-between md:flex">{nav.map(([label, href]) => <a key={label} href={href} className="text-xs font-medium uppercase tracking-[.17em] text-white/70 transition hover:text-lime">{label}</a>)}</div>
        <a href="#contact" className="hidden rounded-full border border-white/25 px-5 py-2 text-[10px] uppercase tracking-[.16em] transition hover:border-lime hover:text-lime sm:inline-flex">Let’s talk <ArrowUpRight size={13} className="ml-2"/></a>
        <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 md:hidden" aria-label="Toggle navigation">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button>
      </nav>
      {menuOpen && <div className="absolute inset-x-4 top-[70px] z-40 rounded-2xl border border-white/15 bg-[#151616] p-5 shadow-2xl md:hidden">{nav.map(([label, href]) => <a onClick={() => setMenuOpen(false)} key={label} href={href} className="block border-b border-white/10 py-3 text-sm uppercase tracking-widest last:border-0">{label}</a>)}</div>}
      <div className="relative z-20 mt-[clamp(4rem,12vh,9rem)] overflow-hidden px-2 sm:px-5">
        <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .65 }} className="mb-1 text-center text-[10px] uppercase tracking-[.35em] text-white/45 sm:text-xs">Software engineer · Product maker</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 55 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .85, ease: [.2, .7, .2, 1] }} className="hero-heading whitespace-nowrap text-center text-[19vw] font-black uppercase leading-[.82] tracking-[-.075em] sm:text-[18vw] lg:text-[17vw]">Mufaddal<span className="text-lime" style={{ WebkitTextFillColor: '#D6FF62' }}>.</span></motion.h1>
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55, duration: .8 }} className="absolute inset-x-0 bottom-0 top-[31%] z-10 flex items-end justify-center overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 h-[48%] w-[70%] -translate-x-1/2 rounded-[50%] bg-lime/[.08] blur-[90px]"/>
        <img src="/mufaddal.jpg" alt="Mufaddal Jaorawala" className="relative h-[83%] w-auto max-w-[90vw] rounded-t-[48%] object-cover object-[50%_40%] opacity-95 [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)] sm:h-[91%]" />
      </motion.div>
      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-5 pb-7 sm:px-10 sm:pb-10">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }} className="max-w-[190px] text-[clamp(.72rem,1.25vw,1rem)] font-light uppercase leading-snug tracking-[.12em] text-white/75 sm:max-w-[245px]">I build useful things for the web, with care in every detail.</motion.p>
        <div className="flex flex-col items-end gap-4"><motion.a initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }} href="#projects" className="group flex items-center gap-3 rounded-full bg-lime px-5 py-3 text-[10px] font-semibold uppercase tracking-[.17em] text-ink transition hover:bg-white sm:px-7 sm:text-xs">Explore my work <ArrowDown size={14} className="transition group-hover:translate-y-1"/></motion.a><p className="hidden text-[10px] uppercase tracking-[.2em] text-white/35 sm:block">Building from idea to impact</p></div>
      </div>
      <span className="absolute bottom-[11%] left-1/2 z-[5] hidden -translate-x-1/2 text-[10px] uppercase tracking-[.24em] text-white/35 md:block">Scroll to explore</span>
    </section>

    <section className="relative overflow-hidden border-y border-white/10 py-5 sm:py-7" aria-label="Specialties"><div className="marquee-track flex w-max animate-[marquee_32s_linear_infinite] items-center gap-7 sm:gap-10">{[...Array(2)].flatMap((_, i) => ['SOFTWARE ENGINEERING', 'PRODUCT THINKING', 'FRONTEND CRAFT', 'AI EXPERIMENTS', 'INDEPENDENT BUILDER'].map((label, j) => <span key={`${i}-${j}`} className="flex items-center gap-7 text-xs font-light uppercase tracking-[.22em] text-white/55 sm:gap-10 sm:text-sm">{label}<span className="text-lime">✳</span></span>))}</div></section>

    <section id="about" className="section-wrap relative grid min-h-[650px] items-center gap-12 py-24 sm:py-32 md:grid-cols-[.78fr_1.22fr]">
      <Reveal><p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-lime"><span className="h-px w-8 bg-lime"/>A little about me</p><h2 className="hero-heading max-w-xl text-6xl font-bold uppercase leading-[.9] tracking-[-.055em] sm:text-7xl md:text-8xl">Code with<br/>a human<br/>touch<span className="text-lime">.</span></h2><div className="mt-9 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-lime"><Code2 size={18}/></span><span className="text-xs uppercase tracking-[.15em] text-white/55">Software engineer & product maker</span></div></Reveal>
      <Reveal delay={.12} className="md:pl-8"><p className="text-xl font-light leading-relaxed text-white/75 sm:text-2xl">I’m Mufaddal — a software engineer who enjoys turning ambitious ideas into thoughtful digital products.</p><p className="mt-6 max-w-2xl text-base font-light leading-[1.9] text-white/48 sm:text-lg">I move between product thinking and hands-on building: shaping the experience, finding the simplest useful solution, and bringing it to life on the web. My work spans playful experiments, useful tools, and complete products made for real people.</p><a href="https://vantorix.vercel.app/" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[.14em] transition hover:border-lime hover:text-lime">Also building Vantorix <ArrowUpRight size={14}/></a></Reveal>
      <div className="pointer-events-none absolute right-[7%] top-[14%] -z-0 hidden rotate-12 text-[190px] font-black leading-none text-white/[.025] lg:block">MJ</div>
    </section>

    <section id="services" className="rounded-t-[36px] bg-[#E8E9E5] px-5 py-20 text-ink sm:rounded-t-[52px] sm:px-10 sm:py-28">
      <div className="mx-auto max-w-6xl"><Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16"><div><p className="mb-4 text-[10px] uppercase tracking-[.24em] text-black/45">How I can help</p><h2 className="text-6xl font-black uppercase leading-[.85] tracking-[-.06em] sm:text-8xl">Good ideas,<br/><span className="text-black/25">well built.</span></h2></div><p className="max-w-xs text-sm font-light leading-relaxed text-black/55">A flexible toolkit for shaping and shipping digital experiences from the first thought to the final detail.</p></Reveal>
        <div>{services.map(([num, title, desc], i) => <Reveal key={num} delay={i * .07}><article className="group grid grid-cols-[58px_1fr] items-start gap-4 border-t border-black/15 py-6 sm:grid-cols-[95px_1fr_auto] sm:items-center sm:gap-7 sm:py-8"><span className="pt-1 text-3xl font-semibold tracking-tight text-black/30 sm:text-5xl">{num}</span><div><h3 className="text-xl font-semibold uppercase tracking-tight sm:text-2xl">{title}</h3><p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-black/55 sm:text-base">{desc}</p></div><span className="col-start-2 mt-2 grid h-9 w-9 place-items-center rounded-full border border-black/20 transition group-hover:border-black group-hover:bg-ink group-hover:text-white sm:col-start-auto sm:mt-0"><ArrowUpRight size={15}/></span></article></Reveal>)}</div>
      </div>
    </section>

    <section id="projects" className="relative z-10 -mt-7 rounded-t-[36px] bg-ink px-5 pb-24 pt-20 sm:-mt-10 sm:rounded-t-[52px] sm:px-10 sm:pb-32 sm:pt-28">
      <div className="mx-auto max-w-7xl"><Reveal className="mb-12 flex items-end justify-between gap-5 sm:mb-16"><div><p className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-lime"><span className="h-px w-8 bg-lime"/>Selected work</p><h2 className="hero-heading text-7xl font-black uppercase leading-[.82] tracking-[-.07em] sm:text-9xl">Made<br className="sm:hidden"/> real<span className="text-lime">.</span></h2></div><p className="max-w-[210px] pb-1 text-xs font-light leading-relaxed text-white/45 sm:text-sm">A few things I’ve put into the world. Open any project to take a closer look.</p></Reveal>
        <div className="space-y-4 sm:space-y-6">{featured.map((project, i) => <Reveal key={project.url} delay={i * .04}><ProjectCard project={project} index={i}/></Reveal>)}</div>
        <div className="mt-14 border-t border-white/10 pt-8 sm:mt-20 sm:pt-10"><div className="mb-7 flex items-end justify-between"><div><p className="mb-2 text-[10px] uppercase tracking-[.24em] text-lime">More things I’ve made</p><h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">The playground <span className="text-white/30">↘</span></h3></div><span className="text-xs text-white/40">{projects.length - featured.length} projects</span></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{projects.slice(featured.length).map((p, i) => <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="group flex min-h-[112px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[.025] p-4 transition hover:border-lime/50 hover:bg-white/[.06] sm:min-h-[140px] sm:p-5"><div className="flex items-start justify-between"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-white/15 to-white/[.03] text-xs font-medium text-white/70">{p.mark}</span><ArrowUpRight size={15} className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime"/></div><div><p className="text-sm font-medium leading-tight sm:text-base">{p.name}</p><p className="mt-1 line-clamp-1 text-[9px] uppercase tracking-[.1em] text-white/35 sm:text-[10px]">{p.type}</p></div></a>)}</div></div>
      </div>
    </section>

    <footer id="contact" className="section-wrap relative overflow-hidden border-t border-white/10 py-20 sm:py-28"><div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-lime/[.07] blur-[100px]"/><Reveal className="relative mx-auto max-w-7xl"><p className="mb-5 text-[10px] uppercase tracking-[.25em] text-lime">Have something in mind?</p><div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><h2 className="max-w-3xl text-6xl font-bold uppercase leading-[.86] tracking-[-.06em] sm:text-8xl">Let’s make<br/><span className="text-white/30">it happen.</span></h2><a href="mailto:jaorawalamufaddal7@gmail.com" className="group inline-flex w-fit items-center gap-4 rounded-full bg-lime px-6 py-4 text-xs font-semibold uppercase tracking-[.12em] text-ink transition hover:bg-white sm:px-8">jaorawalamufaddal7@gmail.com <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></a></div><div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[.16em] text-white/40 sm:flex-row"><span>© 2026 Mufaddal Jaorawala</span><div className="flex flex-wrap gap-5"><a href="https://github.com/mufadda42421" target="_blank" rel="noreferrer" className="transition hover:text-lime">GitHub <ArrowUpRight size={10} className="inline"/></a><a href="https://vantorix.vercel.app/" target="_blank" rel="noreferrer" className="transition hover:text-lime">Vantorix <ArrowUpRight size={10} className="inline"/></a><a href="#top" className="transition hover:text-lime">Back to top ↑</a></div></div></Reveal></footer>
  </main>
}

export default App



