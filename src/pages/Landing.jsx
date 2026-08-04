import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowRight, Check, Code2, Smartphone, Palette, Cpu, Star, Quote, Menu, X,
} from 'lucide-react';
import { Logo } from '@/components/layout/AppLayout';
import Button from '@/components/ui/Button';
import { classNames } from '@/lib/utils';

const SERVICES = [
  { icon: Code2, title: 'Web Development', desc: 'Production-grade web platforms built with modern frameworks, scalable architecture, and pixel-perfect execution.' },
  { icon: Smartphone, title: 'Mobile Applications', desc: 'Native and cross-platform mobile apps engineered for performance, reliability, and elegant user experience.' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Research-driven interface design that turns complex workflows into intuitive, beautiful products.' },
  { icon: Cpu, title: 'IT Consulting', desc: 'Strategic technology guidance to help you choose the right stack, architecture, and roadmap for growth.' },
];

const TESTIMONIALS = [
  { name: 'Kavya Nair', role: 'CTO, Nimbus Logistics', text: 'MHTECHIN rebuilt our customer portal in record time. The attention to detail and communication throughout the project was exceptional.' },
  { name: 'Arjun Kapoor', role: 'Founder, BrightPath Edu', text: 'From onboarding to delivery, the process was seamless. The portal kept us informed at every stage — no surprises, just results.' },
  { name: 'Meera Desai', role: 'Head of Product, Vega Retail', text: 'Their team understood our requirements instantly. The analytics dashboard they delivered became the backbone of our reporting.' },
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
        <div className="max-w-container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-semibold text-ink text-[15px] tracking-tight">MHTECHIN</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-sub hover:text-ink transition-colors">Home</a>
            <a href="#about" className="text-sm font-medium text-sub hover:text-ink transition-colors">About</a>
            <a href="#services" className="text-sm font-medium text-sub hover:text-ink transition-colors">Services</a>
            <a href="#contact" className="text-sm font-medium text-sub hover:text-ink transition-colors">Contact</a>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
            <Link to="/signup"><Button size="sm" rightIcon={<ArrowRight size={15} />}>Get Started</Button></Link>
          </div>
          <button className="md:hidden p-2 rounded-md text-sub" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-line bg-white px-4 py-4 space-y-3">
            <a href="#home" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-ink">Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-ink">About</a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-ink">Services</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-ink">Contact</a>
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1"><Button variant="secondary" size="sm" className="w-full">Login</Button></Link>
              <Link to="/signup" className="flex-1"><Button size="sm" className="w-full">Get Started</Button></Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-surface">
        <div className="max-w-container mx-auto px-4 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold px-3 py-1.5 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
              Enterprise software, delivered
            </span>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-ink leading-[1.1] tracking-tight">
              Transforming Ideas Into Digital Solutions
            </h1>
            <p className="mt-6 text-lg text-sub leading-relaxed max-w-2xl">
              Helping businesses build websites, mobile apps and enterprise software. From first sketch to production launch, MHTECHIN partners with you at every step.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/signup"><Button size="lg" rightIcon={<ArrowRight size={18} />}>Get Started</Button></Link>
              <a href="#about"><Button variant="secondary" size="lg">Learn More</Button></a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              {['150+ Projects Delivered', '98% Client Retention', '24/7 Support'].map((s) => (
                <div key={s} className="flex items-center gap-2 text-sm text-sub">
                  <Check size={16} className="text-primary-500" /> {s}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full -z-0 pointer-events-none opacity-[0.04]">
          <div className="absolute top-20 right-10 h-72 w-72 rounded-full bg-primary-500 blur-3xl" />
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 lg:py-28">
        <div className="max-w-container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">About MHTECHIN</span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-ink tracking-tight">
                A technology partner that treats your product like our own
              </h2>
              <p className="mt-5 text-sub leading-relaxed">
                MHTECHIN is a full-service software company helping startups and enterprises turn ambitious ideas into reliable digital products. We combine engineering rigor with thoughtful design, so your software works as good as it looks.
              </p>
              <p className="mt-4 text-sub leading-relaxed">
                Our client portal gives you a single place to onboard, sign agreements, track projects in real time, and stay in sync with your delivery team — no scattered emails, no guesswork.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {[
                  { num: '10+', label: 'Years of experience' },
                  { num: '80+', label: 'Engineers & designers' },
                  { num: '12', label: 'Countries served' },
                  { num: '4.9/5', label: 'Average client rating' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-ink">{s.num}</p>
                    <p className="text-sm text-sub mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-8">
              <div className="space-y-5">
                {[
                  { t: 'Streamlined onboarding', d: 'Complete your company profile and requirements in a guided wizard.' },
                  { t: 'Digital agreements', d: 'Review and sign your engagement agreement online — no paperwork.' },
                  { t: 'Live project tracking', d: 'Follow progress stage by stage with updates from your project manager.' },
                  { t: 'Referral rewards', d: 'Earn points and perks when you refer other businesses to MHTECHIN.' },
                ].map((f, i) => (
                  <div key={f.t} className="flex gap-4">
                    <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center text-sm font-semibold shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{f.t}</p>
                      <p className="text-sm text-sub mt-1 leading-relaxed">{f.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 lg:py-28 bg-surface">
        <div className="max-w-container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Services</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-ink tracking-tight">Everything you need to build and ship</h2>
            <p className="mt-4 text-sub leading-relaxed">
              Four core practices, one accountable team. Pick a single service or combine them into a full product engagement.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s) => (
              <div key={s.title} className="group bg-white rounded-xl border border-line p-6 hover:shadow-card hover:border-primary-200 transition-all">
                <div className="h-11 w-11 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <s.icon size={22} />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-sub leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28">
        <div className="max-w-container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Testimonials</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-ink tracking-tight">Trusted by teams that ship</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-xl border border-line p-6 flex flex-col">
                <Quote size={24} className="text-primary-200" />
                <p className="mt-4 text-sm text-ink leading-relaxed flex-1">{t.text}</p>
                <div className="mt-6 flex items-center gap-3 pt-5 border-t border-line">
                  <div className="h-10 w-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center text-sm font-semibold">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-sub">{t.role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5 text-primary-500">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-20 lg:py-28 bg-surface">
        <div className="max-w-container mx-auto px-4 lg:px-8">
          <div className="rounded-2xl border border-line bg-white p-10 lg:p-16 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-ink tracking-tight">Ready to build something great?</h2>
            <p className="mt-4 text-sub max-w-xl mx-auto leading-relaxed">
              Create your client account, complete onboarding, and get your project started in minutes.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/signup"><Button size="lg" rightIcon={<ArrowRight size={18} />}>Create your account</Button></Link>
              <Link to="/login"><Button variant="secondary" size="lg">Login to portal</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-white py-10">
        <div className="max-w-container mx-auto px-4 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Link to="/" className="flex items-center gap-2.5">
                <Logo />
                <span className="font-semibold text-ink text-[15px]">MHTECHIN</span>
              </Link>
              <p className="mt-4 text-sm text-sub leading-relaxed max-w-xs">
                Transforming ideas into digital solutions for businesses worldwide.
              </p>
            </div>
            <FooterCol title="Company" links={['About', 'Services', 'Careers', 'Blog']} />
            <FooterCol title="Legal" links={['Privacy Policy', 'Terms of Service', 'Cookie Policy']} />
            <div>
              <p className="text-sm font-semibold text-ink">Contact</p>
              <ul className="mt-4 space-y-2 text-sm text-sub">
                <li>hello@mhtechin.com</li>
                <li>+91 80 4567 8900</li>
                <li>Prestige Tech Park, Bengaluru, India</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-sub">
            <p>© {new Date().getFullYear()} MHTECHIN Technologies Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-4 space-y-2 text-sm text-sub">
        {links.map((l) => (
          <li key={l}><span className={classNames('hover:text-ink cursor-default transition-colors')}>{l}</span></li>
        ))}
      </ul>
    </div>
  );
}
