import { StrictMode, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Menu, X, Github, Linkedin, Code2, Mail, Download, ExternalLink, MapPin } from 'lucide-react'
import { me, certs, projects, smaller, skills, experience, education } from './data'
import './index.css'

const nav = ['Projects', 'Skills', 'About', 'Experience', 'Education', 'Contact']
const btn = 'inline-flex items-center gap-2 rounded-md px-5 py-3 font-semibold border border-line text-head hover:border-iris transition-colors'
const primary = btn + ' !bg-iris !text-ink hover:!bg-head !border-iris'

const Ext = ({ href, className, children, label }: { href: string; className?: string; children: ReactNode; label?: string }) =>
  <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>{children}</a>

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) =>
  <section id={id} className="border-t border-line py-16 md:py-24 grid gap-8 md:grid-cols-[200px_1fr]">
    <h2 className="font-display text-3xl text-head">{title}</h2><div className="min-w-0">{children}</div>
  </section>

const Social = () => <div className="flex gap-3">
  <Ext href={me.linkedin} label="LinkedIn" className={btn}><Linkedin size={20} /></Ext>
  <Ext href={me.github} label="GitHub" className={btn}><Github size={20} /></Ext>
  <Ext href={me.codechef} label="CodeChef" className={btn}><Code2 size={20} /></Ext>
</div>

function App() {
  const [open, setOpen] = useState(false)
  return <>
    <header className="sticky top-0 z-10 bg-ink/95 border-b border-line">
      <nav aria-label="Main" className="max-w-5xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between">
        <a href="#top" className="font-display text-xl text-head">Bhavya</a>
        <button className="md:hidden text-head" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:gap-7 md:pt-0`}>
          {nav.map(n => <li key={n}><a href={'#' + n.toLowerCase()} onClick={() => setOpen(false)} className="hover:text-head">{n}</a></li>)}
        </ul>
      </nav>
    </header>
    <main id="top" className="max-w-5xl mx-auto px-5">
      <div className="hero my-6 rounded-3xl px-6 py-16 md:px-12 md:py-24">
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-head leading-none">Hi, I'm Bhavya.</h1>
        <p className="font-display text-2xl md:text-4xl text-iris mt-6 max-w-2xl">Building with code. Exploring intelligent solutions.</p>
        <p className="mt-6 text-head">Karnati Bhavya Sri Lakshmi. Aspiring software engineer, Python developer, AI and data science enthusiast.</p>
        <p className="mt-3 max-w-2xl">I'm a B.Tech Artificial Intelligence and Data Science student interested in software engineering, Python development, data, and practical AI applications. I enjoy turning ideas into useful products and continuously improving my technical skills.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={primary}>View My Projects</a>
          {me.resume && <a href={me.resume} download className={btn}><Download size={18} />Download Resume</a>}
          <a href="#contact" className={btn}>Contact Me</a>
          <Social />
        </div>
      </div>
      <Section id="projects" title="Projects">
        <div className="space-y-16">{projects.map(p => <article key={p.title}>
          <ol aria-label={p.title + ' flow'} className="rounded-xl bg-panel border border-line p-6 flex flex-col sm:flex-row gap-3">
            {p.visual.map((s, i) => <li key={s} className={`flex-1 rounded-md border p-4 text-sm text-head ${i === 1 ? 'border-iris' : 'border-line'}`}>{s}</li>)}
          </ol>
          <h3 className="font-display text-3xl text-head mt-6">{p.title}</h3>
          <p className="text-iris">{p.tag}</p>
          <dl className="mt-4 space-y-3 max-w-2xl">
            {[['Problem', p.problem], ['Solution', p.solution], ['My contribution', p.mine], ['Built with', p.tech.join(', ')]].filter(x => x[1]).map(([k, v]) =>
              <div key={k}><dt className="text-head font-semibold">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="mt-5 flex flex-wrap gap-3">
            {p.live && <Ext href={p.live} className={primary}><ExternalLink size={18} />Live demo</Ext>}
            {p.repo && <Ext href={p.repo} className={btn}><Github size={18} />Source code</Ext>}
          </div>
        </article>)}
          <div className="grid gap-8 sm:grid-cols-2">{smaller.map(p => <article key={p.title} className="border-l-2 border-iris pl-5">
            <h3 className="font-display text-2xl text-head">{p.title}</h3><p className="text-iris">Java</p><p className="mt-2">{p.text}</p><Ext href={p.repo} className="mt-3 inline-block underline text-iris">Source code</Ext></article>)}</div>
        </div>
      </Section>
      <Section id="skills" title="Skills">
        <dl className="divide-y divide-line">{Object.entries(skills).map(([k, v]) =>
          <div key={k} className="py-4 grid gap-2 sm:grid-cols-[160px_1fr]"><dt className="text-head font-semibold">{k}</dt><dd>{v.join(', ')}</dd></div>)}</dl>
      </Section>
      <Section id="about" title="About me">
        <div className="max-w-2xl space-y-4 text-lg">
          <p>I'm studying B.Tech in Artificial Intelligence and Data Science at VVIT, graduating in 2028, with a CGPA of 8.4/10.</p>
          <p>I enjoy software development, especially with Python, and I'm curious about AI and data science. Academic projects and hackathons have given me practice in taking a real problem and building something that addresses it.</p>
          <p>I'm still learning, and I work on improving my technical skills with each project.</p>
        </div>
      </Section>
      <Section id="experience" title="Experience and activities">
        <ol className="border-l border-line space-y-8">{experience.map(e => <li key={e.org} className="pl-6 relative">
          <span className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-iris" />
          <h3 className="text-head font-semibold">{e.role}</h3><p>{e.org}</p>
          {e.points.length > 0 && <p className="text-sm mt-1">Built: {e.points.join(', ').toLowerCase()}</p>}
        </li>)}</ol>
      </Section>
      <Section id="education" title="Education">
        <div className="space-y-8">{education.map(([d, s, y, g]) => <div key={d} className="flex flex-wrap justify-between gap-2">
          <div><h3 className="text-head font-semibold">{d}</h3><p>{s}, {y}</p></div><p className="font-display text-2xl text-head">{g}</p></div>)}</div>
      </Section>
      {certs.length > 0 && <Section id="certifications" title="Certifications">
        <ul className="space-y-4">{certs.map(c => <li key={c.title} className="text-head">{c.url ? <Ext href={c.url} className="underline">{c.title}</Ext> : c.title}{c.issuer && <p>{c.issuer}, {c.date}</p>}</li>)}</ul>
      </Section>}
      <Section id="contact" title="Contact">
        <p className="font-display text-3xl md:text-5xl text-head">Have an opportunity or an idea? Let's connect.</p>
        <p className="mt-5 flex items-center gap-2"><MapPin size={18} />Guntur, Andhra Pradesh, India</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {me.email && <a href={'mailto:' + me.email} className={primary}><Mail size={18} />{me.email}</a>}
          <Social />
        </div>
      </Section>
    </main>
    <footer className="border-t border-line py-8 text-center text-sm">Karnati Bhavya Sri Lakshmi</footer>
  </>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
