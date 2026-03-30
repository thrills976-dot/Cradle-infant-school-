import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect, Suspense, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  Heart, 
  Shield, 
  Users, 
  Star,
  CheckCircle2,
  Clock,
  BookOpen,
  ArrowRight,
  Info
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Parents Info', path: '/parents-info' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">
            C
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-slate-800">
            Cradle <span className="text-brand-blue">Infant School</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-blue",
                location.pathname === link.path ? "text-brand-blue" : "text-slate-600"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/admissions" className="btn-primary py-2 px-5 text-sm">
            Enroll Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-2 border-b border-slate-50",
                  location.pathname === link.path ? "text-brand-blue" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/admissions" 
              onClick={() => setIsOpen(false)}
              className="btn-primary text-center mt-2"
            >
              Enroll Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold">C</div>
            <span className="font-display font-bold text-lg">Cradle Infant School</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed">
            Where little minds begin their big journey. A safe, nurturing, and joyful environment for early childhood development in Harare.
          </p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/thecradleinfantschool" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-blue shadow-sm hover:bg-brand-blue hover:text-white transition-all">
              <MessageCircle size={20} />
            </a>
            <a href="tel:+263772411411" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-blue shadow-sm hover:bg-brand-blue hover:text-white transition-all">
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-600">
            <li><Link to="/about" className="hover:text-brand-blue transition-colors">About Our School</Link></li>
            <li><Link to="/programs" className="hover:text-brand-blue transition-colors">Learning Programs</Link></li>
            <li><Link to="/admissions" className="hover:text-brand-blue transition-colors">Admissions Process</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-blue transition-colors">School Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex gap-3">
              <MapPin size={18} className="text-brand-blue shrink-0" />
              <span>110 McChlery Ave, Eastlea, Harare</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="text-brand-blue shrink-0" />
              <span>+263 77 241 1411 / +263 24 249 5555</span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="text-brand-blue shrink-0" />
              <span>info@cradleinfant.co.zw</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Inquiry</h4>
          <form className="space-y-3">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            <button className="w-full btn-primary py-2 text-sm">
              Send Message
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
        © {new Date().getFullYear()} Cradle Infant School. All rights reserved. Designed for excellence.
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/263770000000" 
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
    >
      <MessageCircle size={32} />
    </a>
  );
};

// --- Pages ---

const HomePage = () => {
  return (
    <div className="space-y-32 pb-20 overflow-hidden">
      {/* Hero Section with 3D Effect */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 right-[-10%] w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-3xl" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 left-[-10%] w-[500px] h-[500px] bg-brand-yellow/10 rounded-full blur-3xl" 
          />
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8 relative z-20"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 backdrop-blur-sm border border-brand-blue/20 text-brand-blue rounded-full text-sm font-bold shadow-sm"
            >
              <Star size={16} className="fill-brand-blue" />
              <span>Harare's Premier Infant Learning Centre</span>
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-bold leading-[1.05] text-slate-900">
              Where <span className="text-brand-blue italic">Little Minds</span> <br />
              Begin Their <span className="relative inline-block">
                Big Journey
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-2 left-0 h-3 bg-brand-yellow/30 -z-10" 
                />
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              A safe, nurturing, and joyful environment where children learn, grow, and thrive. We provide the foundation for a lifetime of excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/contact" className="btn-primary py-4 px-8 text-lg flex items-center justify-center gap-3">
                Book a School Visit <ArrowRight size={20} />
              </Link>
              <Link to="/admissions" className="btn-secondary py-4 px-8 text-lg flex items-center justify-center">
                Enroll Your Child
              </Link>
            </div>
            
            <div className="flex items-center gap-8 pt-8">
              <div className="flex -space-x-4">
                {[1,2,3,4,5].map(i => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.2, zIndex: 10 }}
                    className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-md cursor-pointer"
                  >
                    <img src={`https://picsum.photos/seed/parent${i}/100/100`} alt="Parent" referrerPolicy="no-referrer" />
                  </motion.div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex text-brand-yellow">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <div className="text-sm font-bold text-slate-800">Trusted by 100+ Families</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, rotateY: 30, x: 100 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ perspective: "1000px" }}
            className="relative hidden lg:block"
          >
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [2, -2, 2]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border-8 border-white"
            >
              <img 
                src="https://picsum.photos/seed/cradle-hero/800/1000" 
                alt="Happy children at Cradle" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            {/* Floating 3D Elements */}
            <motion.div 
              animate={{ y: [0, 30, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-yellow rounded-3xl shadow-2xl flex items-center justify-center -rotate-12 z-20"
            >
              <Heart size={64} className="text-white fill-white" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -40, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-brand-green rounded-full shadow-2xl flex items-center justify-center rotate-12 z-20"
            >
              <Star size={48} className="text-white fill-white" />
            </motion.div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-brand-blue/10 rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <Users className="text-brand-blue" />, title: "Qualified Teachers", desc: "Expert educators dedicated to early development." },
            { icon: <Shield className="text-brand-green" />, title: "Safe Environment", desc: "Secure, clean, and child-friendly facilities." },
            { icon: <Heart className="text-pink-400" />, title: "Small Class Sizes", desc: "Personalized attention for every unique child." },
            { icon: <Star className="text-brand-yellow" />, title: "Holistic Learning", desc: "Focus on social, emotional, and cognitive growth." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, y: -10 }}
              className="card-soft p-10 space-y-6 text-center"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                {item.icon}
              </div>
              <h3 className="font-bold text-xl">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section - Integrated */}
      <section id="about" className="bg-slate-50 py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <motion.div 
              whileHover={{ rotate: 0 }}
              className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-500 -rotate-3"
            >
              <img src="https://picsum.photos/seed/cradle-about/800/600" alt="Learning environment" className="w-full h-auto" referrerPolicy="no-referrer" />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -z-10" />
            <div className="absolute top-10 left-[-10%] bg-white p-6 rounded-3xl shadow-xl z-20 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center text-white">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-800">Certified Excellence</div>
                  <div className="text-xs text-slate-500">Ministry Approved</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="text-brand-blue font-bold tracking-widest uppercase text-sm">About Cradle Infant School</div>
              <h2 className="text-5xl font-bold leading-tight">Nurturing the Future, <br />One Child at a Time</h2>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founded on the principles of Scandinavian minimalism and Montessori education, Cradle Infant School provides a serene yet stimulating environment. We believe in the "Cradle" philosophy—providing a secure base from which children can explore the world.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Experienced & Loving Staff",
                "Clean & Hygienic Facilities",
                "Creative Play-Based Learning",
                "Safe Outdoor Play Areas",
                "Nutritious Meal Plans",
                "Small Teacher-to-Child Ratio"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-semibold">
                  <div className="w-6 h-6 bg-brand-green/20 rounded-full flex items-center justify-center text-brand-green">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <div className="pt-4">
              <Link to="/about" className="btn-primary inline-flex items-center gap-2">
                Our Full Story <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section - Integrated */}
      <section id="programs" className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-6 mb-20">
          <h2 className="text-5xl font-bold">Our Learning Programs</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Every stage of development is a unique milestone. We celebrate them all.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { title: "Baby Class", age: "6 - 18 Months", color: "bg-blue-50", icon: <Heart className="text-blue-500" />, desc: "Sensory stimulation and gentle care in a peaceful environment." },
            { title: "Toddler Class", age: "18 - 36 Months", color: "bg-yellow-50", icon: <Users className="text-yellow-500" />, desc: "Building social skills and language through guided play." },
            { title: "ECD A", age: "3 - 4 Years", color: "bg-green-50", icon: <BookOpen className="text-green-500" />, desc: "Introduction to literacy and numeracy in a fun way." },
            { title: "ECD B", age: "5 - 6 Years", color: "bg-purple-50", icon: <Star className="text-purple-500" />, desc: "Advanced preparation for Grade 1 and primary school." }
          ].map((prog, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -15 }}
              className={cn("p-10 rounded-[3rem] space-y-8 border border-transparent hover:border-slate-200 transition-all shadow-sm hover:shadow-xl", prog.color)}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md">
                {prog.icon}
              </div>
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400">{prog.age}</div>
                <h3 className="text-3xl font-bold">{prog.title}</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{prog.desc}</p>
              <Link to="/programs" className="inline-flex items-center gap-2 font-bold text-slate-800 group">
                Explore Program <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Preview - Integrated */}
      <section className="bg-slate-900 py-32 px-6 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <div className="text-brand-blue font-bold tracking-widest uppercase text-sm">Life at Cradle</div>
              <h2 className="text-5xl font-bold">Capturing Joyful Moments</h2>
            </div>
            <Link to="/gallery" className="btn-primary bg-white text-slate-900 border-none hover:bg-brand-yellow">
              View Full Gallery
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1,2,3,4,5,6,7,8].map(i => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <img src={`https://picsum.photos/seed/gallery${i}/600/600`} alt="Gallery" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions & Contact - Integrated */}
      <section id="contact" className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold">Visit Our School</h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              The best way to experience Cradle is to see it in person. Book a tour today and see our happy learners in action.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start group">
              <div className="w-14 h-14 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-colors"><MapPin size={28} /></div>
              <div>
                <h4 className="text-xl font-bold">Our Location</h4>
                <p className="text-slate-500">110 McChlery Ave, Eastlea, Harare, Zimbabwe</p>
              </div>
            </div>
            <div className="flex gap-6 items-start group">
              <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-green group-hover:text-white transition-colors"><Phone size={28} /></div>
              <div>
                <h4 className="text-xl font-bold">Call Us</h4>
                <p className="text-slate-500">+263 77 241 1411 / +263 24 249 5555</p>
              </div>
            </div>
            <div className="flex gap-6 items-start group">
              <div className="w-14 h-14 bg-brand-yellow/10 text-brand-yellow rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-yellow group-hover:text-slate-900 transition-colors"><Mail size={28} /></div>
              <div>
                <h4 className="text-xl font-bold">Email</h4>
                <p className="text-slate-500">info@cradleinfant.co.zw</p>
              </div>
            </div>
          </div>
          
          <div className="h-80 bg-slate-100 rounded-[3rem] overflow-hidden shadow-inner relative border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.243543265432!2d31.0745678!3d-17.8245678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4e5e5e5e5e5%3A0x5e5e5e5e5e5e5e5e!2s110%20McChlery%20Ave%2C%20Harare!5e0!3m2!1sen!2szw!4v1620000000000!5m2!1sen!2szw" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Cradle Infant School Location"
            ></iframe>
          </div>
        </div>

        <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-50 relative">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-yellow rounded-full -z-10" />
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-4xl font-bold">Enroll Your Child</h3>
              <p className="text-slate-500">Start the journey today. Fill out the form below.</p>
            </div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Parent Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-brand-blue/10 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                  <input type="tel" placeholder="+263 ..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-brand-blue/10 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Child's Age</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-brand-blue/10 transition-all">
                  <option>6 - 18 Months (Baby Class)</option>
                  <option>18 - 36 Months (Toddler Class)</option>
                  <option>3 - 4 Years (ECD A)</option>
                  <option>5 - 6 Years (ECD B)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Message</label>
                <textarea rows={4} placeholder="Any specific questions?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-brand-blue/10 transition-all"></textarea>
              </div>
              <button className="w-full btn-primary py-5 text-xl shadow-2xl shadow-brand-blue/40">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="bg-brand-yellow py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-3xl font-bold text-slate-900">Ready to join the Cradle family?</h2>
          <div className="flex gap-4">
            <Link to="/contact" className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
              Book a Tour
            </Link>
            <a href="https://wa.me/263772411411" target="_blank" rel="noreferrer" className="bg-white text-green-600 px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
              <MessageCircle size={20} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 space-y-24">
      <section className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-bold">About Our School</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Founded on the principles of love, safety, and excellence in early childhood education.</p>
      </section>

      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold">Our Story & Vision</h2>
          <p className="text-slate-600 leading-relaxed">
            Cradle Infant School was established with a clear mission: to provide a nurturing environment where children in Harare can receive the best possible start in life. We understand that the first six years are foundational, and our curriculum is designed to stimulate every aspect of a child's growth.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Our vision is to be the leading early childhood centre in Zimbabwe, recognized for our commitment to child-centered learning and our dedication to producing confident, curious, and well-prepared young learners.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-brand-blue">10+</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-brand-green">100%</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Parent Satisfaction</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <img src="https://picsum.photos/seed/about/800/600" alt="School building" className="rounded-[2.5rem] shadow-2xl" referrerPolicy="no-referrer" />
          <div className="absolute -bottom-10 -right-10 bg-brand-yellow p-8 rounded-3xl shadow-xl hidden md:block max-w-xs">
            <p className="font-bold text-slate-800">"We don't just teach; we nurture potential."</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24 -mx-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Our Mission", icon: <Heart />, text: "To provide a safe, nurturing, and stimulating environment that fosters holistic development." },
            { title: "Our Values", icon: <Shield />, text: "Integrity, compassion, excellence, and a deep respect for the uniqueness of every child." },
            { title: "Our Approach", icon: <BookOpen />, text: "A blend of Montessori and play-based learning that encourages active exploration." }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-brand-blue shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ProgramsPage = () => {
  const programs = [
    {
      title: "Baby Class",
      age: "6 - 18 Months",
      goals: ["Sensory stimulation", "Motor skill development", "Emotional bonding"],
      activities: ["Soft play", "Music & rhythm", "Story time", "Tummy time"],
      benefits: "Provides a gentle transition from home to school with one-on-one care focus.",
      image: "https://picsum.photos/seed/baby/600/400"
    },
    {
      title: "Toddler Class",
      age: "18 - 36 Months",
      goals: ["Language acquisition", "Social interaction", "Self-care skills"],
      activities: ["Art & crafts", "Outdoor exploration", "Group singing", "Potty training support"],
      benefits: "Builds confidence and independence through guided exploration and play.",
      image: "https://picsum.photos/seed/toddler/600/400"
    },
    {
      title: "ECD A",
      age: "3 - 4 Years",
      goals: ["Early literacy", "Number recognition", "Creative thinking"],
      activities: ["Phonics games", "Math manipulatives", "Role play", "Science discovery"],
      benefits: "Lays the academic foundation while maintaining a focus on creative play.",
      image: "https://picsum.photos/seed/ecda/600/400"
    },
    {
      title: "ECD B",
      age: "5 - 6 Years",
      goals: ["Primary school readiness", "Logical reasoning", "Advanced social skills"],
      activities: ["Writing practice", "Problem solving", "Team projects", "Physical education"],
      benefits: "Ensures a smooth transition to Grade 1 with strong academic and social skills.",
      image: "https://picsum.photos/seed/ecdb/600/400"
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 space-y-24">
      <section className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-bold">Our Programs</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Age-appropriate learning journeys designed for every milestone.</p>
      </section>

      <div className="max-w-7xl mx-auto space-y-32">
        {programs.map((prog, i) => (
          <section key={i} className={cn("grid grid-cols-1 lg:grid-cols-2 gap-16 items-center", i % 2 !== 0 && "lg:flex-row-reverse")}>
            <div className={cn("space-y-8", i % 2 !== 0 && "lg:order-2")}>
              <div className="inline-block px-4 py-1 bg-brand-blue/10 text-brand-blue rounded-full text-sm font-bold">{prog.age}</div>
              <h2 className="text-4xl font-bold">{prog.title}</h2>
              <p className="text-slate-600 leading-relaxed">{prog.benefits}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold flex items-center gap-2"><Star size={18} className="text-brand-yellow" /> Learning Goals</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {prog.goals.map((g, j) => <li key={j} className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-blue rounded-full" /> {g}</li>)}
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold flex items-center gap-2"><Clock size={18} className="text-brand-blue" /> Daily Activities</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {prog.activities.map((a, j) => <li key={j} className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-green rounded-full" /> {a}</li>)}
                  </ul>
                </div>
              </div>
            </div>
            <div className={cn(i % 2 !== 0 && "lg:order-1")}>
              <img src={prog.image} alt={prog.title} className="rounded-[3rem] shadow-2xl w-full h-[400px] object-cover" referrerPolicy="no-referrer" />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

const AdmissionsPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 px-6 space-y-24">
      <section className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-bold">Admissions</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Join the Cradle family in 4 simple steps.</p>
      </section>

      <section className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Contact Us", desc: "Reach out via phone, email, or our online form." },
            { step: "02", title: "Book a Visit", desc: "Tour our facilities and meet our dedicated teachers." },
            { step: "03", title: "Enrollment", desc: "Complete the enrollment form and submit documents." },
            { step: "04", title: "Start Learning", desc: "Your child begins their exciting journey with us!" }
          ].map((item, i) => (
            <div key={i} className="relative p-8 bg-white rounded-3xl shadow-lg border border-slate-100 text-center space-y-4">
              <div className="text-5xl font-bold text-brand-blue/10 absolute top-4 right-4">{item.step}</div>
              <h3 className="text-xl font-bold relative z-10">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto bg-slate-50 rounded-[3rem] p-8 md:p-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Inquiry Form</h2>
            <p className="text-slate-600">Fill out the form below and our admissions officer will get back to you within 24 hours.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-700">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-blue shadow-sm"><Phone size={20} /></div>
                <span>+263 (Your Phone)</span>
              </div>
              <div className="flex items-center gap-4 text-slate-700">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-green-500 shadow-sm"><MessageCircle size={20} /></div>
                <span>WhatsApp Inquiry</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            {submitted ? (
              <div className="text-center space-y-4 py-10">
                <div className="w-16 h-16 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold">Thank You!</h3>
                <p className="text-slate-500">We've received your inquiry and will contact you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-brand-blue font-bold">Send another inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Parent Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Child's Age</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20">
                    <option>6-18 Months</option>
                    <option>18-36 Months</option>
                    <option>3-4 Years</option>
                    <option>5-6 Years</option>
                  </select>
                </div>
                <button type="submit" className="w-full btn-primary py-4 mt-4">
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const GalleryPage = () => {
  const images = [
    { src: "https://picsum.photos/seed/edu1/800/600", cat: "Learning" },
    { src: "https://picsum.photos/seed/edu2/800/600", cat: "Play" },
    { src: "https://picsum.photos/seed/edu3/800/600", cat: "Art" },
    { src: "https://picsum.photos/seed/edu4/800/600", cat: "Environment" },
    { src: "https://picsum.photos/seed/edu5/800/600", cat: "Learning" },
    { src: "https://picsum.photos/seed/edu6/800/600", cat: "Play" },
    { src: "https://picsum.photos/seed/edu7/800/600", cat: "Art" },
    { src: "https://picsum.photos/seed/edu8/800/600", cat: "Environment" },
  ];

  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Learning', 'Play', 'Art', 'Environment'];

  const filtered = filter === 'All' ? images : images.filter(img => img.cat === filter);

  return (
    <div className="pt-32 pb-20 px-6 space-y-16">
      <section className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-bold">School Gallery</h1>
        <div className="flex flex-wrap justify-center gap-2">
          {cats.map(c => (
            <button 
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                filter === c ? "bg-brand-blue text-white shadow-lg" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((img) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={img.src}
                className="relative group aspect-square rounded-3xl overflow-hidden shadow-lg"
              >
                <img 
                  src={img.src} 
                  alt={img.cat} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold px-4 py-2 border-2 border-white rounded-full">{img.cat}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

const ParentsInfoPage = () => {
  return (
    <div className="pt-32 pb-20 px-6 space-y-24">
      <section className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-bold">Parents Information</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">Everything you need to know about your child's day at Cradle.</p>
      </section>

      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {[
          { title: "School Hours", icon: <Clock />, items: ["Monday - Friday: 7:30 AM - 4:30 PM", "Half Day: 7:30 AM - 12:30 PM", "Late Pickup available on request"] },
          { title: "What to Bring", icon: <BookOpen />, items: ["Spare set of clothes", "Diapers/Wipes (if applicable)", "Water bottle", "Sun hat & sunscreen"] },
          { title: "Safety Procedures", icon: <Shield />, text: "We maintain a secure campus with CCTV and controlled access. All staff are first-aid certified." },
          { title: "School Policies", icon: <Info />, items: ["Sick child policy", "Payment terms", "Communication protocol", "Holiday schedule"] }
        ].map((info, i) => (
          <div key={i} className="card-soft space-y-6">
            <div className="w-14 h-14 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center">
              {info.icon}
            </div>
            <h3 className="text-2xl font-bold">{info.title}</h3>
            {info.items ? (
              <ul className="space-y-3">
                {info.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-slate-600 text-sm">
                    <CheckCircle2 size={16} className="text-brand-green mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-600 text-sm leading-relaxed">{info.text}</p>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 px-6 space-y-24">
      <section className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-bold">Contact Us</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">We'd love to hear from you. Visit us or send a message.</p>
      </section>

      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-2xl flex items-center justify-center shrink-0"><MapPin /></div>
                <div>
                  <h4 className="font-bold">Address</h4>
                  <p className="text-slate-500">110 McChlery Ave, Eastlea, Harare, Zimbabwe</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center shrink-0"><Phone /></div>
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p className="text-slate-500">+263 77 241 1411 / +263 24 249 5555</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-brand-yellow/10 text-brand-yellow rounded-2xl flex items-center justify-center shrink-0"><Mail /></div>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-slate-500">info@cradleinfant.co.zw</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-80 bg-slate-100 rounded-[2.5rem] overflow-hidden relative border-4 border-white shadow-inner">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.243543265432!2d31.0745678!3d-17.8245678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4e5e5e5e5e5%3A0x5e5e5e5e5e5e5e5e!2s110%20McChlery%20Ave%2C%20Harare!5e0!3m2!1sen!2szw!4v1620000000000!5m2!1sen!2szw" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Cradle Infant School Location"
            ></iframe>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-50">
          {submitted ? (
            <div className="text-center space-y-6 py-20">
              <div className="w-20 h-20 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-3xl font-bold">Message Sent!</h3>
              <p className="text-slate-500">Thank you for reaching out. We'll get back to you shortly.</p>
              <button onClick={() => setSubmitted(false)} className="text-brand-blue font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Your Name</label>
                    <input required type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                    <input required type="tel" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Child's Age</label>
                  <input required type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Message</label>
                  <textarea required rows={4} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-blue/20"></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-5 text-lg">
                  Send Message
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-brand-blue/30">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/programs" element={<ProgramsPage />} />
              <Route path="/admissions" element={<AdmissionsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/parents-info" element={<ParentsInfoPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
