import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
  Youtube,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------
   CONTENU FICTIF : remplacez tout ce bloc par vos informations.
------------------------------------------------------------------- */
const CV = {
  nom: 'Camille Moreau',
  initiales: 'CM',
  titre: 'Designer Produit & Expérience Utilisateur',
  photo: '', // ex. './photo.jpg' (fichier placé dans le dossier public/)
  pdf: './cv.pdf', // remplacez public/cv.pdf par votre vrai CV
  stats: ["8 ans d'expérience", '40 projets', 'Lyon'],
  apropos: [
    "Je conçois des produits numériques que l'on comprend au premier regard. Depuis huit ans, j'accompagne des équipes de la première esquisse à la mise en ligne, en reliant recherche utilisateur, design d'interface et contraintes techniques.",
    "Ma conviction : un bon design ne se remarque pas, il laisse la place à ce que les gens sont venus faire.",
  ],
  experiences: [
    {
      periode: '2022 — Aujourd’hui',
      poste: 'Lead Designer Produit',
      entreprise: 'Atelier Lumen',
      texte:
        "Direction du design d'une plateforme SaaS. Refonte du parcours d'inscription et création d'un design system partagé par quatre équipes.",
    },
    {
      periode: '2019 — 2022',
      poste: 'Designer UX/UI',
      entreprise: 'Studio Méridien',
      texte:
        "Conception d'applications mobiles et web pour la culture et la santé. Ateliers de co-conception, prototypes et tests utilisateurs.",
    },
    {
      periode: '2017 — 2019',
      poste: 'Designer d’interface',
      entreprise: 'Maison Virel',
      texte:
        "Création d'interfaces e-commerce et d'identités digitales, en lien direct avec les développeurs et les clients.",
    },
  ],
  competences: [
    { nom: 'Design UI', court: 'Design UI', niveau: 92 },
    { nom: 'Recherche utilisateur', court: 'Recherche UX', niveau: 85 },
    { nom: 'Prototypage', court: 'Prototypage', niveau: 90 },
    { nom: 'Design system', court: 'Design system', niveau: 88 },
    { nom: 'Développement front-end', court: 'Front-end', niveau: 70 },
  ],
  formations: [
    { annee: '2017', diplome: 'Master Design Numérique', ecole: 'École Supérieure des Arts Appliqués' },
    { annee: '2015', diplome: 'Licence Information et Communication', ecole: 'Université de Lyon' },
  ],
  email: 'camille.moreau@example.com',
  telephone: '01 99 00 12 34',
  liens: [
    { icone: Linkedin, label: 'LinkedIn', url: 'https://example.com/linkedin' },
    { icone: Github, label: 'GitHub', url: 'https://example.com/github' },
    { icone: Youtube, label: 'YouTube', url: 'https://example.com/youtube' },
    { icone: Instagram, label: 'Instagram', url: 'https://example.com/instagram' },
  ],
}

const HERO_IMG =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80'
const CONTACT_IMG =
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=80'

const NAV = [
  ['a-propos', 'À propos'],
  ['experience', 'Expérience'],
  ['competences', 'Compétences'],
  ['contact', 'Contact'],
]

/* Toutes les animations passent par gsap.context(), annulé au démontage. */
function useAnimation(animate) {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => animate(ref.current), ref)
    return () => ctx.revert()
  }, [])
  return ref
}

const fadeUp = (targets, trigger, extra = {}) =>
  gsap.from(targets, {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.15,
    scrollTrigger: { trigger, start: 'top 80%', once: true },
    ...extra,
  })

function Noise() {
  return (
    <svg className="noise" aria-hidden="true">
      <filter id="bruit">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#bruit)" />
    </svg>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById('sentinelle')
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Navigation principale"
        className={`flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-4 rounded-[2rem] border py-2 pl-5 pr-2 transition-all duration-500 ${
          scrolled
            ? 'border-encre/10 bg-neige/60 text-encre shadow-lg shadow-encre/5 backdrop-blur-xl'
            : 'border-transparent text-neige'
        }`}
      >
        <a href="#accueil" className="lift text-lg font-extrabold tracking-tighter" aria-label="Haut de page">
          {CV.initiales}
          <span className="text-corail">.</span>
        </a>
        <ul className="order-3 flex w-full justify-between pr-3 pt-1 text-xs font-medium md:order-none md:w-auto md:gap-6 md:p-0 md:text-sm">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="lift inline-block py-1 hover:text-corail">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href={CV.pdf} download="CV-Camille-Moreau.pdf" className="magnetic bg-corail px-4 py-2 text-xs text-encre sm:text-sm">
          <Download size={15} />
          Télécharger CV
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  const ref = useAnimation((root) => {
    gsap.from('[data-hero]', {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.12,
      delay: 0.15,
    })
    gsap.to('[data-fond]', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  return (
    <section ref={ref} id="accueil" className="relative flex min-h-[100dvh] items-center overflow-hidden bg-encre text-neige">
      <div id="sentinelle" className="absolute left-0 top-0 h-24 w-px" />
      <div data-fond className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HERO_IMG})` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-encre/90 via-encre/75 to-encre" />

      <div className="relative mx-auto w-full max-w-5xl px-6 pb-16 pt-32 text-center">
        <div data-hero className="mx-auto mb-8 h-[120px] w-[120px] md:h-40 md:w-40">
          {CV.photo ? (
            <img src={CV.photo} alt={CV.nom} className="h-full w-full rounded-full border-2 border-corail object-cover" />
          ) : (
            <div
              role="img"
              aria-label={`Photo de ${CV.nom} à venir`}
              className="flex h-full w-full items-center justify-center rounded-full border-2 border-corail bg-neutral-600 text-3xl font-bold md:text-4xl"
            >
              {CV.initiales}
            </div>
          )}
        </div>

        <h1 data-hero className="text-[clamp(3rem,11vw,8rem)] font-extrabold leading-[0.95] tracking-tighter">
          {CV.nom}
        </h1>
        <p data-hero className="mt-4 font-serif text-[clamp(1.5rem,4vw,2.75rem)] italic text-neige/90">
          {CV.titre}
        </p>

        <ul data-hero className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-sm text-neige/70">
          {CV.stats.map((stat, i) => (
            <li key={stat} className="flex items-center gap-4">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-corail" aria-hidden="true" />}
              {stat}
            </li>
          ))}
        </ul>

        <div data-hero className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={CV.pdf} download="CV-Camille-Moreau.pdf" className="magnetic bg-corail px-7 py-4 text-encre">
            <Download size={18} />
            Télécharger CV
          </a>
          <a href="#contact" className="magnetic border border-neige/40 px-7 py-4 hover:bg-neige/10">
            Me contacter
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

function APropos() {
  const ref = useAnimation((root) => fadeUp('[data-fade]', root))

  return (
    <section ref={ref} id="a-propos" className="px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_2px_2fr] md:gap-16">
        <h2 data-fade className="font-serif text-6xl italic leading-none text-encre md:text-8xl">
          À propos
        </h2>
        <div className="h-[2px] w-24 bg-corail md:h-auto md:w-[2px]" aria-hidden="true" />
        <div data-fade className="space-y-6 text-lg leading-loose md:text-xl md:leading-loose">
          {CV.apropos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const ref = useAnimation((root) => {
    gsap.utils.toArray('[data-etape]', root).forEach((etape, i) => {
      const mobile = window.innerWidth < 768
      const depuis = mobile || i % 2 ? 60 : -60
      const tl = gsap.timeline({ scrollTrigger: { trigger: etape, start: 'top 82%', once: true } })
      tl.from(etape.querySelector('[data-carte]'), { x: depuis, opacity: 0, duration: 0.9, ease: 'power3.out' }).fromTo(
        etape.querySelector('[data-onde]'),
        { scale: 1, opacity: 0.8 },
        { scale: 3.5, opacity: 0, duration: 0.9, ease: 'power2.out' },
        '-=0.4',
      )
    })
  })

  return (
    <section ref={ref} id="experience" className="overflow-hidden bg-neutral-100 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 font-serif text-6xl italic text-encre md:text-center md:text-8xl">Expérience</h2>
        <ol className="relative space-y-10 md:space-y-4">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-corail md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          {CV.experiences.map((exp, i) => (
            <li key={exp.entreprise} data-etape className="relative pl-10 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
              <span className="absolute left-0 top-9 h-[15px] w-[15px] md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
                <span data-onde className="absolute inset-0 rounded-full bg-corail opacity-0" />
                <span className="absolute inset-0 rounded-full border-4 border-neutral-100 bg-corail" />
              </span>
              <div data-carte className={i % 2 ? 'md:col-start-2' : ''}>
                <article className="exp-card rounded-[2rem] bg-neige p-8">
                  <p className="font-mono text-sm font-medium text-corail">{exp.periode}</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-encre">{exp.poste}</h3>
                  <p className="mt-1 text-neutral-500">{exp.entreprise}</p>
                  <p className="mt-4 leading-relaxed">{exp.texte}</p>
                </article>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const CX = 280
const CY = 220
const RAYON = 160

function point(i, ratio) {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / CV.competences.length
  return [CX + Math.cos(angle) * RAYON * ratio, CY + Math.sin(angle) * RAYON * ratio]
}

const polygone = (ratio) => CV.competences.map((_, i) => point(i, ratio).join(',')).join(' ')

function Competences() {
  const forme = CV.competences.map((c, i) => point(i, c.niveau / 100).join(',')).join(' ')

  const ref = useAnimation((root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 65%', once: true } })
    tl.from('[data-axe]', { strokeDashoffset: 1, duration: 0.5, ease: 'power3.out', stagger: 0.15 })
      .from('[data-label]', { opacity: 0, duration: 0.4, stagger: 0.08 }, 0.2)
      .from('[data-contour]', { strokeDashoffset: 1, duration: 1.4, ease: 'power2.inOut' })
      .from('[data-remplissage]', { opacity: 0, duration: 0.6 }, '-=0.3')
      .from('[data-sommet]', { scale: 0, transformOrigin: 'center', stagger: 0.08, duration: 0.3 }, '<')
    fadeUp('[data-ligne]', root, { stagger: 0.08 })
  })

  return (
    <section ref={ref} id="competences" className="px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 font-serif text-6xl italic text-encre md:text-8xl">Compétences</h2>
        <div className="grid items-center gap-8 rounded-[2rem] bg-encre p-5 text-neige md:rounded-[3rem] md:p-12 lg:grid-cols-[3fr_2fr]">
          <svg viewBox="-32 0 624 440" className="w-full" role="img" aria-label="Radar des cinq compétences">
            {[0.25, 0.5, 0.75, 1].map((r) => (
              <polygon key={r} points={polygone(r)} fill="none" stroke="#FAFAFA" strokeOpacity="0.12" />
            ))}
            {CV.competences.map((c, i) => {
              const [x, y] = point(i, 1)
              return (
                <line key={c.nom} data-axe x1={CX} y1={CY} x2={x} y2={y} stroke="#FAFAFA" strokeOpacity="0.3" pathLength="1" strokeDasharray="1" />
              )
            })}
            <polygon data-remplissage points={forme} fill="#E8634A" fillOpacity="0.22" />
            <polygon data-contour points={forme} fill="none" stroke="#E8634A" strokeWidth="2.5" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
            {CV.competences.map((c, i) => {
              const [x, y] = point(i, c.niveau / 100)
              const [lx, ly] = point(i, 1.14)
              const ancre = Math.abs(lx - CX) < 10 ? 'middle' : lx > CX ? 'start' : 'end'
              return (
                <g key={c.nom}>
                  <circle data-sommet cx={x} cy={y} r="5" fill="#E8634A" />
                  <text data-label x={lx} y={ly + 5} textAnchor={ancre} fill="#FAFAFA" className="font-mono text-[15px]">
                    {c.court}
                  </text>
                </g>
              )
            })}
          </svg>

          <ul className="divide-y divide-neige/10">
            {CV.competences.map((c) => (
              <li key={c.nom} data-ligne className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-semibold">{c.nom}</span>
                <span className="font-mono text-corail">{c.niveau}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Formation() {
  const ref = useAnimation((root) => fadeUp('[data-fade]', root))

  return (
    <section ref={ref} id="formation" className="bg-graphite px-6 py-28 text-neige md:py-36">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 font-serif text-6xl italic md:text-7xl">Formation</h2>
        <ul className="space-y-5">
          {CV.formations.map((f) => (
            <li key={f.diplome} data-fade className="rounded-[2rem] border border-neige/10 bg-neige/5 p-8 sm:flex sm:gap-10">
              <p className="font-mono text-corail">{f.annee}</p>
              <div className="mt-2 sm:mt-0">
                <h3 className="text-xl font-bold tracking-tight">{f.diplome}</h3>
                <p className="mt-1 text-neige/60">{f.ecole}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  const ref = useAnimation((root) => fadeUp('[data-lien]', root, { y: 24, stagger: 0.08 }))
  const liens = [
    { icone: Mail, label: CV.email, url: `mailto:${CV.email}` },
    { icone: Phone, label: CV.telephone, url: `tel:+33${CV.telephone.replace(/\s/g, '').slice(1)}` },
    ...CV.liens,
  ]

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden bg-encre px-6 py-28 text-center text-neige md:py-40">
      <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${CONTACT_IMG})` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-encre via-encre/70 to-encre" />
      <div className="relative mx-auto max-w-4xl">
        <h2 className="font-serif text-6xl italic leading-none md:text-8xl">
          Travaillons <span className="text-corail">ensemble</span>
        </h2>
        <ul className="mt-14 flex flex-wrap justify-center gap-3">
          {liens.map(({ icone: Icone, label, url }) => (
            <li key={label} data-lien>
              <a
                href={url}
                {...(url.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                className="lift flex items-center gap-3 rounded-full border border-neige/15 bg-neige/5 px-5 py-3 hover:text-corail"
              >
                <Icone size={18} />
                <span className="underline-anim">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${CV.email}`} className="magnetic mt-14 bg-corail px-10 py-5 text-lg text-encre shadow-xl shadow-corail/20">
          <Send size={20} />
          Envoyer un message
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <div className="bg-encre">
      <footer className="rounded-t-[4rem] bg-black px-6 py-12 text-neige">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <p className="font-bold">{CV.nom}</p>
          <p className="text-neige/60">Fait avec le vibe coding · {new Date().getFullYear()}</p>
          <p className="flex items-center gap-2 font-mono">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            En ligne
          </p>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Noise />
      <Navbar />
      <main>
        <Hero />
        <APropos />
        <Experience />
        <Competences />
        <Formation />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
