import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Send } from 'lucide-react';
import SectionFade from './SectionFade';
import { contact } from '../data/portfolioData';

function ContactMinimal() {
  return (
    <SectionFade id="contact" title="Contact" Icon={Send}>
      <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="grid gap-3 text-sm text-slate-300">
          <a href={`tel:${contact.phone}`} className="contact-item">
            <Phone size={16} className="text-[var(--primary)]" />
            <span>{contact.phone}</span>
          </a>

          <a href={`mailto:${contact.email}`} className="contact-item">
            <Mail size={16} className="text-[var(--primary)]" />
            <span>{contact.email}</span>
          </a>

          <a href={`https://www.linkedin.com/in/${contact.linkedin}`} target="_blank" rel="noreferrer" className="contact-item">
            <Linkedin size={16} className="text-[var(--primary)]" />
            <span>{contact.linkedin}</span>
          </a>

          <div className="mt-2 flex items-center gap-2">
            <a href={`https://www.linkedin.com/in/${contact.linkedin}`} target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn profile">
              <Linkedin size={16} />
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub profile">
              <Github size={16} />
            </a>
          </div>
        </div>

        <form className="card-hover-soft rounded-xl border border-white/12 bg-[var(--panel-strong)]/60 p-4 backdrop-blur-md" aria-label="Contact form">
          <div className="grid gap-3">
            <input type="text" placeholder="Name" className="input-clean" />
            <input type="email" placeholder="Email" className="input-clean" />
            <textarea rows="4" placeholder="Message" className="input-clean resize-y" />
            <button type="button" className="hero-btn hero-btn-primary w-fit">
              Send
            </button>
          </div>
        </form>
      </div>
    </SectionFade>
  );
}

export default ContactMinimal;
