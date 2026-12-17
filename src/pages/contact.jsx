import { useState } from 'react';
import toast from 'react-hot-toast';
import { PROFILE } from '../data/portfolioData.js';

function Contact() {
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied to clipboard`);
    } catch {
      toast.error('Clipboard permission unavailable');
    }
  };

  const handleComposeMail = (e) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyText = `${message.trim() || 'Hi Sai Charan,'}\n\n— ${senderName.trim() || 'Portfolio Visitor'}`;
    const mailBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${PROFILE.personalEmail}?subject=${mailSubject}&body=${mailBody}`;
    toast.success('Opening default email client');
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PROFILE.personalEmail}\nSubject: ${subject || 'Portfolio Inquiry'}\nFrom: ${senderName || 'Visitor'}\n\n${message}`;
    await handleCopy(formatted, 'Message');
  };

  const channels = [
    {
      label: 'Personal Email',
      value: PROFILE.personalEmail,
      href: `mailto:${PROFILE.personalEmail}`,
    },
    {
      label: 'College Email',
      value: PROFILE.collegeEmail,
      href: `mailto:${PROFILE.collegeEmail}`,
    },
    {
      label: 'Phone / Direct',
      value: PROFILE.phoneDisplay,
      href: PROFILE.phoneHref,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
          Direct Channels
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Let&apos;s Build or Break Something Interesting
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-slate-300">
          Open to software engineering internships, full-stack product builds, and application security collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Direct Contact Cards */}
        <div className="lg:col-span-6 space-y-4">
          {channels.map((item) => (
            <div
              key={item.label}
              className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <a
                  href={item.href}
                  className="mt-1 block truncate font-mono text-sm sm:text-base font-medium text-cyan-300 hover:text-cyan-200 hover:underline"
                >
                  {item.value}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(item.value, item.label)}
                className="shrink-0 self-start sm:self-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/50 hover:bg-white/10 transition"
              >
                Copy
              </button>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-4 pt-1">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card-hover p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-mono text-[11px] text-slate-400">Code</p>
                <p className="text-base font-bold text-white">GitHub</p>
              </div>
              <span className="font-mono text-cyan-300">↗</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card-hover p-4 flex items-center justify-between"
            >
              <div>
                <p className="font-mono text-[11px] text-slate-400">Network</p>
                <p className="text-base font-bold text-white">LinkedIn</p>
              </div>
              <span className="font-mono text-cyan-300">↗</span>
            </a>
          </div>
        </div>

        {/* Quick Message Composer */}
        <form onSubmit={handleComposeMail} className="lg:col-span-6 glass-card p-6 space-y-4">
          <div>
            <h2 className="text-xl font-bold text-white">Quick Message Composer</h2>
            <p className="text-xs text-slate-400 mt-1">
              Draft your note and launch your mail app pre-filled, or copy it in one click.
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="block font-mono text-xs text-slate-300">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Recruiter / Founder / Engineer"
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="block font-mono text-xs text-slate-300">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Internship / Collaboration / Security Research"
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block font-mono text-xs text-slate-300">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about the role, project, or inquiry..."
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
            >
              Open in Email Client ↗
            </button>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:bg-white/10 transition"
            >
              Copy Draft
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
