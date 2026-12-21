import React, { useEffect, useState } from 'react';
import { CheckCircle2, Heart, X } from 'lucide-react';
import type { DonationRecord, Language } from '../types';
import { UI_COPY } from '../data/translations';
import { PROJECTS } from '../data/content';

interface DonateModalProps {
  open: boolean;
  initialProjectId?: string;
  language: Language;
  onClose: () => void;
  onSaveDonation: (record: DonationRecord) => void;
}

const PRESET_AMOUNTS = [500, 1500, 3000, 5000];

export const DonateModal: React.FC<DonateModalProps> = ({
  open,
  initialProjectId,
  language,
  onClose,
  onSaveDonation,
}) => {
  const copy = UI_COPY[language].donate;
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState<number>(1500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [projectId, setProjectId] = useState<string>(initialProjectId || 'general');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setProjectId(initialProjectId || 'general');
      setSubmitted(false);
    }
  }, [open, initialProjectId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const effectiveAmount = customAmount ? Number(customAmount) : amount;
  const isValid =
    effectiveAmount >= 100 && donorName.trim().length > 1 && donorEmail.includes('@');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    const selectedProject = PROJECTS.find((p) => p.id === projectId);
    const record: DonationRecord = {
      id: `GR-${Date.now().toString().slice(-6)}`,
      amount: effectiveAmount,
      frequency,
      projectId,
      projectTitle: selectedProject ? selectedProject.title[language] : copy.generalFund,
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      createdAt: new Date().toISOString(),
    };
    onSaveDonation(record);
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
            <p className="text-2xl font-bold text-primary tabular-nums">
              ₹{effectiveAmount.toLocaleString('en-IN')}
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
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Frequency Toggle */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-surface-container-low border border-outline-variant/40">
              <button
                type="button"
                onClick={() => setFrequency('once')}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  frequency === 'once'
                    ? 'bg-surface-white text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {copy.once}
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  frequency === 'monthly'
                    ? 'bg-surface-white text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {copy.monthly}
              </button>
            </div>

            {/* Preset Amounts */}
            <div className="grid grid-cols-4 gap-2.5">
              {PRESET_AMOUNTS.map((val) => {
                const selected = !customAmount && amount === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setAmount(val);
                      setCustomAmount('');
                    }}
                    className={`py-3 rounded-xl text-sm font-bold tabular-nums transition-all cursor-pointer border ${
                      selected
                        ? 'bg-primary text-on-primary border-primary shadow-sm'
                        : 'bg-surface-white text-on-surface border-outline-variant/60 hover:border-primary/50'
                    }`}
                  >
                    ₹{val.toLocaleString('en-IN')}
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                {copy.customAmount}
              </label>
              <input
                type="number"
                min={100}
                step={50}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="e.g. 2500"
                className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                {copy.selectProgram}
              </label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
              >
                <option value="general">{copy.generalFund}</option>
                {PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title[language]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                  {copy.donorName}
                </label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">
                  {copy.donorEmail}
                </label>
                <input
                  type="email"
                  required
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-outline-variant/70 bg-surface-white text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                />
              </div>
            </div>

            <p className="text-xs text-on-surface-variant">{copy.impactNote}</p>

            <button
              type="submit"
              disabled={!isValid}
              className="w-full py-3.5 rounded-full bg-saffron-vibrant text-white text-[15px] font-semibold shadow-[0_6px_20px_rgba(249,115,22,0.28)] hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className="w-4 h-4" fill="currentColor" />
              <span>
                {copy.submit} · ₹{Number.isFinite(effectiveAmount) ? effectiveAmount.toLocaleString('en-IN') : '0'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
