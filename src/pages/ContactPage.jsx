import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { profileData } from '../data/profileData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Full-Time Engineering Role',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    
    // Simulate direct dispatch or open mailto client
    setTimeout(() => {
      setStatus('success');
      const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(formData.subject + ' - ' + formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.name + ' (' + formData.email + ')')}`;
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-xs font-mono font-medium text-cyan-400 tracking-wider uppercase block">
          Initiate Conversation
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Get in Touch with Michael
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Open to full-time remote software engineering opportunities, React/frontend contracts, and consulting engagements worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        
        {/* Left Column: Direct Contact Info (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-6">
            <h2 className="text-lg font-bold text-white">Direct Communication</h2>
            
            <div className="space-y-4 text-sm">
              
              {/* Email item */}
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-500 uppercase">Primary Email</span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="font-medium text-slate-200 hover:text-cyan-400 transition-colors truncate"
                  >
                    {profileData.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    title="Copy email to clipboard"
                    className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-md border border-slate-700 text-xs shrink-0"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Phone item */}
              <div className="space-y-1 border-t border-slate-800/80 pt-3">
                <span className="text-xs font-mono text-slate-500 uppercase">Telephone / WhatsApp</span>
                <div>
                  <a
                    href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-slate-200 hover:text-cyan-400 transition-colors"
                  >
                    {profileData.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="space-y-1 border-t border-slate-800/80 pt-3">
                <span className="text-xs font-mono text-slate-500 uppercase">Location & Base</span>
                <p className="text-slate-300">
                  {profileData.location} (WAT / UTC+1)
                </p>
                <p className="text-xs text-slate-500">
                  {profileData.workPreference}
                </p>
              </div>

            </div>

            {/* Profiles */}
            <div className="border-t border-slate-800 pt-4 space-y-2">
              <span className="text-xs font-mono text-slate-500 uppercase block">Professional Profiles</span>
              <div className="flex items-center gap-3">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700 text-xs font-mono"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-sky-400 border border-slate-700 text-xs font-mono"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Working Contact Form (3 cols) */}
        <div className="lg:col-span-3">
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
            <h2 className="text-xl font-bold text-white">Send a Project or Role Inquiry</h2>

            {status === 'success' ? (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2">
                <div className="flex items-center gap-2 font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Thank you! Message initiated.</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Your email client has been opened to dispatch your message to <strong>{profileData.email}</strong>. Michael will review and respond promptly.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-3 text-xs text-emerald-400 underline font-mono"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {status === 'error' && (
                  <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Please fill out all required fields before sending.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-slate-300 block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Connor"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-medium text-slate-300 block">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-slate-300 block">
                    Inquiry Nature / Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                  >
                    <option value="Full-Time Remote Engineering Role">Full-Time Remote Engineering Role</option>
                    <option value="React / Frontend Contract">React / Frontend Contract</option>
                    <option value="WordPress / Web Development Project">WordPress / Web Development Project</option>
                    <option value="Full-Stack Web Application Build">Full-Stack Web Application Build</option>
                    <option value="Technical Consultation">Technical Consultation</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-medium text-slate-300 block">
                    Project Details or Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your project, team requirements, timeline, or interview schedule..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-950 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 transition-colors shadow-md shadow-cyan-500/20"
                >
                  {status === 'submitting' ? (
                    <span>Dispatching...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
