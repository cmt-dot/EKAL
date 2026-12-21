import React, { useEffect, useState } from 'react';
import { CheckCircle2, HeartHandshake, X } from 'lucide-react';
import type { Language, ProjectCategory, VolunteerApplication } from '../types';
import { UI_COPY } from '../data/translations';
import { FOCUS_AREAS, INDIAN_STATES } from '../data/content';

interface VolunteerModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onSaveVolunteer: (application: VolunteerApplication) => void;
}

export const VolunteerModal: React.FC<VolunteerModalProps> = ({
  open,
  language,
  onClose,
  onSaveVolunteer,
}) => {
  const copy = UI_COPY[language].volunteer;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('Jharkhand');
  const [interest, setInterest] = useState<Exclude<ProjectCategory, 'all'>>('digital-literacy');
  const [availability, setAvailability] = useState('Weekends (4–6 hrs)');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) setSubmitted(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isValid = fullName.trim().length > 1 && email.includes('@') && phone.trim().length >= 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const app: VolunteerApplication = {
      id: `VOL-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      state,
      interest,
      availability,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    };
    onSaveVolunteer(app);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={onClose}
    >
      <div
        className="bg-surface-white rounded-2xl w-full max-w-lg max-h-[90dvh] overflow-y-auto shadow-2xl border border-outline-variant/40 p-6 md:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-on-surface">{copy.title}</h2>
            <p className="text-sm text-on-surface-variant mt-1">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-outline hover:bg-surface-container-high cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-on-surface">{copy.successTitle}</h3>
            <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
              {copy.successBody}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-8 py-3 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer"
            >
              {copy.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                {copy.fullName}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                  {copy.email}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                  {copy.phone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                  {copy.state}
                </label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                  {copy.interest}
                </label>
                <select
                  value={interest}
                  onChange={(e) =>
                    setInterest(e.target.value as Exclude<ProjectCategory, 'all'>)
                  }
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                >
                  {FOCUS_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.title[language]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                {copy.availability}
              </label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              >
                <option value="Weekends (4–6 hrs)">Weekends (4–6 hrs)</option>
                <option value="Remote mentoring (2–4 hrs/wk)">
                  Remote mentoring (2–4 hrs/wk)
                </option>
                <option value="Short-term field camp (1–2 weeks)">
                  Short-term field camp (1–2 weeks)
                </option>
                <option value="Full-time fellowship">Full-time fellowship</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                {copy.note}
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={!isValid}
              className="w-full py-3.5 rounded-full bg-primary text-on-primary text-[15px] font-semibold shadow-[0_6px_20px_rgba(0,107,43,0.22)] hover:bg-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{copy.submit}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
