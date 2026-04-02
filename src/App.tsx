/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, 
  MapPin, 
  Briefcase, 
  Clock, 
  FileText, 
  Cloud, 
  BadgeCheck, 
  ChevronDown, 
  Terminal, 
  Landmark, 
  Hotel, 
  Globe, 
  Bookmark, 
  CheckCircle2,
  Linkedin,
  Twitter,
  Github,
  Mail,
  Link as LinkIcon,
  Share2
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

// --- Components ---

const Navbar = () => (
  <nav className="glass-header border-b border-outline-variant/15">
    <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
      <div className="text-2xl font-black text-primary tracking-tighter">Lankora Jobs</div>
      <div className="hidden md:flex items-center space-x-8 font-medium text-sm tracking-tight">
        <a className="text-primary border-b-2 border-primary pb-1 font-bold" href="#">Find Jobs</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Companies</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Salaries</a>
        <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Career Advice</a>
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-on-surface-variant font-medium text-sm hover:text-primary">Login</button>
        <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-container transition-colors">
          Post a Job
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-[700px] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        className="w-full h-full object-cover" 
        src="https://images.unsplash.com/photo-1586227740560-8cf2732c1531?auto=format&fit=crop&q=80&w=2000" 
        alt="Colombo Skyline"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 to-primary/40"></div>
    </div>
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl space-y-8"
      >
        <h1 className="text-white text-5xl md:text-7xl font-extrabold tracking-tighter leading-none">
          Find Your Dream <br/> <span className="text-tertiary-fixed">Job in Sri Lanka</span>
        </h1>
        <p className="text-on-primary-container text-lg md:text-xl font-light leading-relaxed">
          Navigate your career with the island's most curated job marketplace. Precision hiring for the modern professional.
        </p>
        
        <div className="bg-white/10 backdrop-blur-xl p-2 rounded-2xl flex flex-col md:flex-row gap-2 shadow-2xl">
          <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-3">
            <Search className="text-outline w-5 h-5 mr-2" />
            <input className="border-none focus:ring-0 w-full text-sm outline-none" placeholder="Job title, skills..." type="text"/>
          </div>
          <div className="flex-1 flex items-center bg-white rounded-xl px-4 py-3">
            <MapPin className="text-outline w-5 h-5 mr-2" />
            <input className="border-none focus:ring-0 w-full text-sm outline-none" placeholder="Colombo, Kandy..." type="text"/>
          </div>
          <button className="bg-tertiary-fixed text-on-tertiary-fixed px-8 py-3 rounded-xl font-bold hover:bg-tertiary-fixed-dim transition-all">
            Find Jobs
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Industries = () => {
  const industries = [
    { name: 'IT & Tech', jobs: '1,240+', icon: Terminal },
    { name: 'Banking', jobs: '850+', icon: Landmark },
    { name: 'Government', jobs: '430+', icon: BadgeCheck },
    { name: 'Hospitality', jobs: '620+', icon: Hotel },
    { name: 'Remote', jobs: '2,100+', icon: Globe },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <span className="text-tertiary-fixed-dim font-bold tracking-widest text-xs uppercase">Sectors</span>
          <h2 className="text-4xl font-black text-primary tracking-tight mt-2">Explore Industries</h2>
        </div>
        <p className="text-on-surface-variant max-w-xs text-sm">Targeted opportunities across the most vibrant sectors of the Sri Lankan economy.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {industries.map((industry, i) => (
          <motion.div 
            key={industry.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-surface-container-low p-8 rounded-2xl hover:bg-surface-container-lowest transition-all cursor-pointer group shadow-sm hover:shadow-md"
          >
            <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <industry.icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-1">{industry.name}</h3>
            <p className="text-xs text-on-surface-variant">{industry.jobs} Jobs</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Stats = () => (
  <section className="bg-primary py-20">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
      <div className="space-y-2">
        <div className="text-tertiary-fixed text-5xl font-black">45,000+</div>
        <div className="text-on-primary-container uppercase tracking-widest text-xs font-bold">Active Listings</div>
      </div>
      <div className="space-y-2">
        <div className="text-tertiary-fixed text-5xl font-black">1,200+</div>
        <div className="text-on-primary-container uppercase tracking-widest text-xs font-bold">Verified Companies</div>
      </div>
      <div className="space-y-2">
        <div className="text-tertiary-fixed text-5xl font-black">890k</div>
        <div className="text-on-primary-container uppercase tracking-widest text-xs font-bold">Registered Seekers</div>
      </div>
    </div>
  </section>
);

const Sidebar = () => (
  <aside className="lg:col-span-3">
    <div className="flex flex-col p-6 w-full space-y-4 bg-surface-container-low rounded-2xl h-fit sticky top-24">
      <div className="mb-4">
        <h4 className="text-lg font-bold text-primary">Job Filters</h4>
        <p className="text-sm text-on-surface-variant">Narrow your search</p>
      </div>
      <div className="space-y-2">
        {[
          { label: 'Full-time', icon: Briefcase, active: true },
          { label: 'Part-time', icon: Clock },
          { label: 'Contract', icon: FileText },
          { label: 'Remote', icon: Cloud },
          { label: 'Freelance', icon: BadgeCheck },
        ].map((item) => (
          <div 
            key={item.label}
            className={`flex items-center p-3 rounded-xl cursor-pointer transition-all ${
              item.active ? 'bg-white text-primary font-semibold shadow-sm' : 'text-on-surface-variant hover:bg-white/50'
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="text-sm">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="pt-6 space-y-4">
        <h5 className="text-xs font-bold uppercase tracking-widest text-outline">Salary Range</h5>
        <input className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary" type="range"/>
        <div className="flex justify-between text-xs font-medium">
          <span>LKR 50k</span>
          <span>LKR 500k+</span>
        </div>
      </div>
      <button className="bg-primary text-white py-3 rounded-xl font-bold w-full mt-4 hover:bg-primary-container transition-colors">
        Apply Filters
      </button>
    </div>
  </aside>
);

const JobCard = ({ title, company, location, salary, type, logo, isNew }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center hover:shadow-lg transition-all duration-300 group border border-transparent hover:border-outline-variant/10"
  >
    <div className="w-16 h-16 bg-surface-container-low rounded-xl flex items-center justify-center p-2 overflow-hidden">
      <img className="w-full h-full object-contain" src={logo} alt={company} referrerPolicy="no-referrer" />
    </div>
    <div className="flex-1 space-y-2">
      <div className="flex items-center gap-2">
        <h3 className="text-xl font-bold text-primary group-hover:text-primary-container transition-colors">{title}</h3>
        {isNew && (
          <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">New</span>
        )}
      </div>
      <p className="text-on-surface-variant font-medium">{company}</p>
      <div className="flex flex-wrap gap-4 text-sm text-outline">
        <div className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {location}</div>
        <div className="flex items-center"><Briefcase className="w-4 h-4 mr-1" /> {salary}</div>
        <div className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {type}</div>
      </div>
    </div>
    <button className="bg-tertiary-fixed text-on-tertiary-fixed px-6 py-2.5 rounded-full text-sm font-bold shadow-sm hover:bg-tertiary-fixed-dim transition-all active:scale-95">
      Apply Now
    </button>
  </motion.div>
);

const Partners = () => (
  <section className="py-24 bg-surface-container-low">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-black text-primary tracking-tight">Hiring Partners</h2>
        <p className="text-on-surface-variant mt-2">World-class organizations building their teams with Lankora.</p>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
        {/* Placeholder logos */}
        <div className="text-2xl font-bold text-primary">DIALOG</div>
        <div className="text-2xl font-bold text-primary">VIRTUSA</div>
        <div className="text-2xl font-bold text-primary">MAS</div>
        <div className="text-2xl font-bold text-primary">BRANDIX</div>
        <div className="text-2xl font-bold text-primary">HNB</div>
      </div>
    </div>
  </section>
);

const JobDetailSnippet = () => (
  <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white rounded-2xl p-8 md:p-12 space-y-6 shadow-sm border border-outline-variant/10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-black text-primary">Lead DevOps Engineer</h2>
            <p className="text-on-surface-variant">Sysco LABS · Sri Lanka</p>
          </div>
          <button className="text-primary-fixed-dim hover:text-primary transition-colors">
            <Bookmark className="w-8 h-8" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-outline-variant/15">
          <div>
            <p className="text-[10px] uppercase font-bold text-outline tracking-widest">Experience</p>
            <p className="font-bold text-primary">5+ Years</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-outline tracking-widest">Level</p>
            <p className="font-bold text-primary">Lead / Senior</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-outline tracking-widest">Post Date</p>
            <p className="font-bold text-primary">2 Days Ago</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-outline tracking-widest">Applications</p>
            <p className="font-bold text-primary">12 Active</p>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-xl font-bold">About the Role</h4>
          <p className="text-on-surface-variant leading-relaxed">
            We are seeking a Lead DevOps Engineer to spearhead our infrastructure automation and CI/CD pipelines. You will be working with the latest AWS stack, Kubernetes, and Terraform to deliver seamless deployment experiences for our global engineering teams.
          </p>
          <ul className="space-y-3">
            {[
              'Expert knowledge of AWS ecosystem',
              'Mastery of Kubernetes & Docker',
              'Proven leadership in Agile environments'
            ].map(item => (
              <li key={item} className="flex items-center text-on-surface-variant">
                <CheckCircle2 className="text-primary-fixed-dim w-5 h-5 mr-3" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-8">
        <div className="bg-primary text-white p-8 rounded-2xl space-y-4 shadow-xl">
          <h4 className="text-xl font-bold">Quick Apply</h4>
          <p className="text-sm opacity-80">Submit your profile directly to the hiring manager.</p>
          <button className="w-full bg-tertiary-fixed text-on-tertiary-fixed py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform active:scale-95">
            Apply with Lankora
          </button>
        </div>
        <div className="bg-surface-container-low p-8 rounded-2xl space-y-4">
          <h4 className="font-bold">Company Overview</h4>
          <img 
            className="w-full h-40 object-cover rounded-xl" 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
            alt="Office Interior"
            referrerPolicy="no-referrer"
          />
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Sysco LABS is the innovation arm of Sysco, the global leader in foodservice. Our Colombo center is one of the world's premier tech hubs.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-surface-container-highest">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-black text-primary tracking-tight">Success Stories</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: 'Kasun Perera',
            role: 'Software Engineer at Dialog',
            text: '"Lankora\'s curation is unmatched. I found my current role within 2 weeks of joining the platform. Truly professional experience."',
            img: 'https://i.pravatar.cc/150?u=kasun'
          },
          {
            name: 'Dilini Silva',
            role: 'Marketing Manager at Brandix',
            text: '"The UI is so clean and focused. It feels like a boutique agency experience rather than a loud, messy job board."',
            img: 'https://i.pravatar.cc/150?u=dilini'
          },
          {
            name: 'Arjun Raj',
            role: 'Financial Analyst at HNB',
            text: '"The salary insights helped me negotiate a package that truly reflects my value. Lankora is essential for careers in Lanka."',
            img: 'https://i.pravatar.cc/150?u=arjun'
          }
        ].map((t, i) => (
          <motion.div 
            key={t.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4 mb-6">
              <img className="w-12 h-12 rounded-full object-cover" src={t.img} alt={t.name} referrerPolicy="no-referrer" />
              <div>
                <h5 className="font-bold text-primary">{t.name}</h5>
                <p className="text-xs text-on-surface-variant">{t.role}</p>
              </div>
            </div>
            <p className="text-on-surface-variant italic leading-relaxed">{t.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-primary text-white pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <div className="text-2xl font-black text-tertiary-fixed tracking-tighter">Lankora Jobs</div>
        <p className="text-on-primary-container text-sm font-light leading-relaxed">
          Sri Lanka's premier destination for executive and professional career growth.
        </p>
      </div>
      <div className="space-y-6">
        <h6 className="font-bold text-sm uppercase tracking-widest">Navigation</h6>
        <ul className="space-y-3 text-sm text-on-primary-container">
          <li><a className="hover:text-tertiary-fixed transition-colors" href="#">About Us</a></li>
          <li><a className="hover:text-tertiary-fixed transition-colors" href="#">Post a Job</a></li>
          <li><a className="hover:text-tertiary-fixed transition-colors" href="#">Privacy Policy</a></li>
          <li><a className="hover:text-tertiary-fixed transition-colors" href="#">Terms of Service</a></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h6 className="font-bold text-sm uppercase tracking-widest">Connect</h6>
        <ul className="space-y-3 text-sm text-on-primary-container">
          <li>Contact: +94 11 234 5678</li>
          <li>Colombo, Sri Lanka</li>
          <li className="flex gap-4 pt-2">
            <Globe className="w-5 h-5 hover:text-tertiary-fixed cursor-pointer" />
            <LinkIcon className="w-5 h-5 hover:text-tertiary-fixed cursor-pointer" />
            <Share2 className="w-5 h-5 hover:text-tertiary-fixed cursor-pointer" />
          </li>
        </ul>
      </div>
      <div className="space-y-6">
        <h6 className="font-bold text-sm uppercase tracking-widest">Newsletter</h6>
        <p className="text-sm text-on-primary-container">Get the latest roles in your inbox.</p>
        <div className="flex gap-2">
          <input className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm text-white w-full focus:outline-none focus:border-tertiary-fixed" placeholder="Email" type="email"/>
          <button className="bg-tertiary-fixed text-on-tertiary-fixed px-4 py-2 rounded-lg font-bold hover:bg-tertiary-fixed-dim transition-colors">Go</button>
        </div>
      </div>
    </div>
    <div className="mt-24 pt-8 border-t border-white/10 text-center text-xs text-on-primary-container">
      © 2026 Lankora Jobs Sri Lanka. All rights reserved. Built for the architectural career path.
    </div>
  </footer>
);

export default function App() {
  const jobs = [
    {
      title: 'Senior Cloud Architect',
      company: 'Dialog Axiata PLC',
      location: 'Colombo 02',
      salary: 'LKR 250k - 350k',
      type: 'Full-time',
      logo: 'https://logo.clearbit.com/dialog.lk',
      isNew: true
    },
    {
      title: 'Lead Fullstack Engineer (React/Node)',
      company: 'Virtusa Sri Lanka',
      location: 'Remote / Colombo',
      salary: 'Negotiable',
      type: 'Hybrid',
      logo: 'https://logo.clearbit.com/virtusa.com'
    },
    {
      title: 'Head of Digital Banking',
      company: 'HNB - Hatton National Bank',
      location: 'Colombo 01',
      salary: 'LKR 400k+',
      type: 'Executive',
      logo: 'https://logo.clearbit.com/hnb.net'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Industries />
      <Stats />
      
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Sidebar />
        <div className="lg:col-span-9 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-primary">Featured Opportunities</h2>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-on-surface-variant">Sort by:</span>
              <div className="flex items-center text-primary font-bold cursor-pointer">
                Most Recent <ChevronDown className="w-4 h-4 ml-1" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            {jobs.map((job, i) => (
              <JobCard key={i} {...job} />
            ))}
          </div>
        </div>
      </section>

      <Partners />
      <JobDetailSnippet />
      <Testimonials />
      <Footer />
    </div>
  );
}
