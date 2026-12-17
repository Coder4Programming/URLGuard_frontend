import { useState } from 'react';
import { Mail, Send, PhoneCall, ExternalLink } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Contact.css';

export default function Contact() {
  useDocumentTitle('Contact', 'Contact URLGuard for Enterprise inquiries or platform feedback.');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please complete your name, email, and message.', 'warning');
      return;
    }
    showToast(
      'Inquiry validated locally. Server-side contact delivery connects in Phase 2.',
      'info'
    );
  };

  return (
    <div className="ug-container ug-contact-page space-y-6">
      <header className="max-w-2xl">
        <span className="ug-badge mb-3">
          <Mail className="w-3.5 h-3.5" />
          Contact URLGuard
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">Get in Touch</h1>
        <p className="text-slate-400 mt-2 text-sm sm:text-base">
          Use this form for Enterprise enquiries, API questions, or technical feedback. Do
          not submit active cybercrime complaints here—use official channels.
        </p>
      </header>

      <BackendNoticeBanner
        title="Contact Submission Handler Connects in Phase 2"
        description="Form validation works immediately; backend mail/ticket persistence is added in Phase 2."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="lg:col-span-2 ug-card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="ug-label">
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                className="ug-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="ug-label">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                className="ug-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="ug-label">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              className="ug-input"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Enterprise plan, API inquiry, or feedback"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="ug-label">
              Message *
            </label>
            <textarea
              id="contact-message"
              rows={5}
              className="ug-input"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can we help?"
            />
          </div>

          <Button type="submit" variant="primary">
            <Send className="w-4 h-4" />
            Send Inquiry
          </Button>
        </form>

        <aside className="ug-card p-6 space-y-4 h-fit">
          <h2 className="text-lg font-bold">Need Urgent Cybercrime Help?</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            URLGuard cannot block bank transactions or register official police FIRs. For
            financial cyber fraud in India:
          </p>
          <a
            href="tel:1930"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-amber-500 text-[#050914] font-mono font-bold text-sm"
          >
            <PhoneCall className="w-4 h-4" />
            Helpline 1930
          </a>
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-cyan-400/50 text-[#00D4FF] font-semibold text-sm hover:bg-cyan-500/10"
          >
            cybercrime.gov.in
            <ExternalLink className="w-4 h-4" />
          </a>
        </aside>
      </div>
    </div>
  );
}
