import React, { useState } from 'react';
import { Menu, X, ArrowRight, CheckCircle2, MessageCircle, Mail, MapPin, Phone, BookOpen, Users, BriefcaseBusiness, Mic2 } from 'lucide-react';
import logo from './assets/logo.webp';
import founder from './assets/founder.webp';

const courses = [
  { icon: <Mic2 />, title: 'Business English', desc: 'Build confident, clear and professional communication for everyday workplace situations.', points: ['Workplace conversations', 'Professional vocabulary', 'Fluency and confidence'] },
  { icon: <Users />, title: 'Spoken English', desc: 'Improve your speaking skills through guided practice, activities and real-life conversations.', points: ['Speaking practice', 'Pronunciation support', 'Grammar in context'] },
  { icon: <BriefcaseBusiness />, title: 'Interview Preparation', desc: 'Prepare to present your strengths and communicate effectively during job interviews.', points: ['Common interview questions', 'Self-introduction', 'Mock interview practice'] },
  { icon: <BookOpen />, title: 'Corporate Communication', desc: 'Learn the communication skills needed to work with teams, clients and managers.', points: ['Email writing', 'Meetings and presentations', 'Professional etiquette'] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', course: 'Business English', message: '' });
  const [sent, setSent] = useState(false);
  const phoneNumber = ''; // Add your WhatsApp number with country code, digits only.

  const closeMenu = () => setMenuOpen(false);
  const submit = (e) => {
    e.preventDefault();
    const message = `Hello Corporate Edge Academy,%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0ACourse: ${encodeURIComponent(form.course)}%0AMessage: ${encodeURIComponent(form.message)}`;
    if (phoneNumber) window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
    else setSent(true);
  };

  return <div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><img src={logo} alt="Corporate Edge Academy logo" /><span>THE CORPORATE<br/><b>EDGE ACADEMY</b></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['Home', 'About', 'Courses', 'Why us', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Enquire now <ArrowRight size={16}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">COMMUNICATE • LEAD • GROW • GET HIRED</p>
          <h1>Build your confidence.<br/><em>Own your voice.</em></h1>
          <p className="hero-text">Develop the English communication and professional skills to make your next opportunity count.</p>
          <div className="hero-actions"><a className="button primary" href="#courses">Explore our courses <ArrowRight size={18}/></a><a className="button secondary" href="#contact">Talk to us</a></div>
          <div className="hero-note"><CheckCircle2 size={18}/> Practical learning for real-world communication</div>
        </div>
        <div className="hero-side"><div className="hero-logo"><img src={logo} alt="Corporate Edge Academy" /></div><div className="hero-caption"><span>Learn with purpose.</span><span>Communicate with confidence.</span></div></div>
      </section>

      <section className="intro section" id="about">
        <div><p className="eyebrow">ABOUT THE ACADEMY</p><h2>Communication is a skill.<br/><em>Confidence is your edge.</em></h2></div>
        <div className="intro-copy"><p>At Corporate Edge Academy, we help learners strengthen their communication, build confidence and prepare for professional opportunities. Our learning approach focuses on practical use, guided practice and skills you can apply beyond the classroom.</p><a className="text-link" href="#contact">Start your learning journey <ArrowRight size={17}/></a></div>
      </section>

      <section className="section courses-section" id="courses">
        <div className="section-heading"><p className="eyebrow">WHAT YOU CAN LEARN</p><h2>Training that moves<br/><em>you forward.</em></h2><p>Choose a learning path that supports your personal and professional goals.</p></div>
        <div className="course-grid">{courses.map((course, i) => <article className="course-card" key={course.title}><div className="course-icon">{course.icon}</div><span className="course-number">0{i + 1}</span><h3>{course.title}</h3><p>{course.desc}</p><ul>{course.points.map(p => <li key={p}><CheckCircle2 size={15}/>{p}</li>)}</ul></article>)}</div>
      </section>

      <section className="why section" id="why-us">
        <div className="why-head"><p className="eyebrow">WHY CORPORATE EDGE</p><h2>Learn it. Practise it.<br/><em>Use it confidently.</em></h2><p>Our focus is on helping you use what you learn in real conversations and professional situations.</p></div>
        <div className="why-list">{[['01','Practical sessions','Learn through examples, activities and guided speaking practice.'],['02','Career-focused learning','Build skills useful for interviews and workplace communication.'],['03','Supportive environment','Practise, improve and grow at a comfortable pace.'],['04','Everyday application','Take useful communication skills from the classroom into daily life.']].map(x => <div className="why-item" key={x[0]}><b>{x[0]}</b><div><h3>{x[1]}</h3><p>{x[2]}</p></div></div>)}</div>
      </section>

      <section className="founder section">
        <div className="founder-photo"><img src={founder} alt="Founder of Corporate Edge Academy" /></div>
        <div className="founder-copy"><p className="eyebrow">A NOTE FROM THE FOUNDER</p><h2>Helping people find<br/><em>their professional voice.</em></h2><p>Welcome to Corporate Edge Academy. I believe effective communication can open doors, strengthen careers and help people express their ideas with confidence. Our aim is to create a practical and encouraging learning environment where every learner can keep improving.</p><div className="signature">Satheesh Revoori</div><span className="founder-role">Founder, Corporate Edge Academy</span></div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy"><p className="eyebrow">TAKE THE NEXT STEP</p><h2>Your growth<br/><em>starts with a conversation.</em></h2><p>Tell us what you want to improve. We’ll help you explore the right training programme.</p><div className="contact-details"><div><MessageCircle/> <span>WhatsApp enquiry<br/><small>Add your institute number to enable this contact.</small></span></div><div><Mail/> <span>Email<br/><small>Add your official email address.</small></span></div><div><MapPin/> <span>Location<br/><small>Add your institute address.</small></span></div></div></div>
        <form className="enquiry-form" onSubmit={submit}><h3>Enquire about training</h3><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Phone number<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Enter your phone number"/></label><label>Course interested in<select value={form.course} onChange={e=>setForm({...form,course:e.target.value})}>{courses.map(c=><option key={c.title}>{c.title}</option>)}</select></label><label>Message<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us what you are looking for"/></label><button className="button primary" type="submit">Send enquiry <ArrowRight size={17}/></button>{sent && <p className="form-note">Your details are ready. Please add the institute WhatsApp number in src/App.jsx to enable direct enquiry submission.</p>}</form>
      </section>
    </main>
    <footer className="footer"><a className="footer-brand" href="#home"><img src={logo} alt="Corporate Edge Academy logo"/></a><p>Communicate. Lead. Grow. Get Hired.</p><span>© {new Date().getFullYear()} Corporate Edge Academy. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}

export default App;