import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { contactDetails } from '../data/socialLinks';

const initialFormData = {
  name: '',
  email: '',
  message: '',
};

/* Small inline icons (no extra dependency) */
const Icon = ({ children, className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const UserIcon = () => (
  <Icon>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
  </Icon>
);

const MailIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </Icon>
);

const MessageIcon = () => (
  <Icon>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
  </Icon>
);

/* Defined outside the component so it isn't re-created on every keystroke */
const FieldError = ({ id, children }) => (
  <p
    id={id}
    role="alert"
    className="mt-2 flex items-center gap-2 text-red-400 text-[11px] font-mono motion-safe:animate-[shake_0.4s_ease-in-out]"
  >
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6M12 16.5v.5" />
    </svg>
    {children}
  </p>
);

export default function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  // Validate individual fields
  const validateField = (name, value) => {
    const trimmedValue = value.trim();

    switch (name) {
      case 'name':
        if (!trimmedValue) return 'Please enter your name.';
        if (trimmedValue.length < 2) return 'Name must contain at least 2 characters.';
        if (trimmedValue.length > 60) return 'Name cannot exceed 60 characters.';
        if (!/^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u.test(trimmedValue)) {
          return 'Please enter a valid name.';
        }
        return '';

      case 'email':
        if (!trimmedValue) return 'Please enter your email address.';
        if (trimmedValue.length > 254) return 'Email address is too long.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) {
          return 'Please enter a valid email address.';
        }
        return '';

      case 'message':
        if (!trimmedValue) return 'Please enter a message.';
        if (trimmedValue.length < 20) return 'Message must contain at least 20 characters.';
        if (trimmedValue.length > 3000) return 'Message cannot exceed 3000 characters.';
        return '';

      default:
        return '';
    }
  };

  // Validate the complete form
  const validateForm = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate after the field has already been touched
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }

    if (status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  // Validate when leaving a field
  const handleBlur = (e) => {
    const { name, value } = e.target;

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === 'loading') return;

    if (!validateForm()) {
      setStatus('idle');
      setFeedback('');
      return;
    }

    setStatus('loading');
    setFeedback('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setFeedback('The contact service is not configured. Please try again later.');
      return;
    }

    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      reply_to: formData.email.trim(),
      message: formData.message.trim(),
      to_email: contactDetails.email,
    };

    try {
      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        { publicKey }
      );

      setFormData(initialFormData);
      setErrors({});
      setStatus('success');
      setFeedback(
        'Thank you for reaching out! Your message has been received successfully. I’ll review your inquiry and get back to you at your email address shortly.'
      );
    } catch (error) {
      console.error('EmailJS Error:', error);

      setStatus('error');
      setFeedback(
        'Sorry, your message could not be sent. Please try again in a moment or contact me directly by email.'
      );
    }
  };

  /* ───────────────  DESIGN ONLY BELOW THIS LINE  ─────────────── */

  const inputClass = (field) =>
    `w-full pl-11 pr-4 py-3.5 bg-[#171820] border rounded-xl font-mono text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-4 transition-all duration-300 shadow-inner ${
      errors[field]
        ? 'border-red-500/70 focus:border-red-500 focus:ring-red-500/15'
        : 'border-white/20 hover:border-white/35 focus:border-amber-500 focus:ring-amber-500/15'
    }`;

  const labelClass =
    'block font-mono text-xs font-bold text-zinc-200 uppercase mb-2 tracking-wider transition-colors duration-300 group-focus-within:text-amber-500';

  const iconClass = (field) =>
    `pointer-events-none absolute left-4 transition-colors duration-300 ${
      errors[field] ? 'text-red-400' : 'text-zinc-500 group-focus-within:text-amber-500'
    }`;

  const messageProgress = Math.min((formData.message.length / 3000) * 100, 100);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6 pt-4">
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: translateY(8px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes drawCheck {
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Name and Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="group">
          <label htmlFor="name" className={labelClass}>
            YOUR NAME *
          </label>

          <div className="relative flex items-center">
            <span className={iconClass('name')}>
              <UserIcon />
            </span>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="name"
              maxLength={60}
              placeholder="Enter Your Full Name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={inputClass('name')}
            />
          </div>

          {errors.name && <FieldError id="name-error">{errors.name}</FieldError>}
        </div>

        <div className="group">
          <label htmlFor="email" className={labelClass}>
            EMAIL ADDRESS *
          </label>

          <div className="relative flex items-center">
            <span className={iconClass('email')}>
              <MailIcon />
            </span>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
              maxLength={254}
              placeholder="example@gmail.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClass('email')}
            />
          </div>

          {errors.email && <FieldError id="email-error">{errors.email}</FieldError>}
        </div>
      </div>

      {/* Message */}
      <div className="group">
        <label htmlFor="message" className={labelClass}>
          MESSAGE & PROJECT SCOPE *
        </label>

        <div className="relative">
          <span className={`${iconClass('message')} top-4`}>
            <MessageIcon />
          </span>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={3000}
            placeholder="Tell me about your project, requirements, timeline, and goals..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : 'message-count'}
            className={`${inputClass('message')} resize-y min-h-[140px]`}
          />
        </div>

        {/* Thin progress line for the character limit */}
        <div className="mt-2 h-px w-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-amber-500 transition-[width] duration-300 ease-out"
            style={{ width: `${messageProgress}%` }}
          />
        </div>

        <div className="flex justify-between items-center mt-2">
          {errors.message ? (
            <FieldError id="message-error">{errors.message}</FieldError>
          ) : (
            <p className="text-zinc-500 text-[10px] font-mono">
              Minimum 20 characters
            </p>
          )}

          <span
            id="message-count"
            className={`text-[10px] font-mono tabular-nums transition-colors duration-300 ${
              formData.message.length > 2700 ? 'text-amber-500' : 'text-zinc-500'
            }`}
          >
            {formData.message.length}/3000
          </span>
        </div>
      </div>

      {/* Success / Error Feedback */}
      {status === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="relative overflow-hidden p-5 bg-emerald-950/60 border border-emerald-500/40 rounded-xl motion-safe:animate-[popIn_0.5s_ease-out]"
        >
          <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
          <div className="relative flex items-start gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-500/50 text-emerald-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path
                  d="M5 13l4 4L19 7"
                  style={{ strokeDasharray: 24, strokeDashoffset: 24, animation: 'drawCheck 0.6s ease-out 0.2s forwards' }}
                />
              </svg>
            </span>
            <div>
              <p className="text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                Message Received Successfully
              </p>
              <p className="text-emerald-100/80 font-mono text-xs leading-relaxed">
                {feedback}
              </p>
            </div>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-950/60 border border-red-500/40 rounded-xl text-red-200 font-mono text-xs leading-relaxed motion-safe:animate-[popIn_0.4s_ease-out]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 mt-0.5 shrink-0 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v6M12 16.5v.5" />
          </svg>
          <span>{feedback}</span>
        </div>
      )}

      {/* Submit */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden px-8 py-4 bg-white text-black font-mono text-xs font-bold rounded-xl hover:bg-zinc-200 hover:shadow-[0_10px_40px_rgba(255,255,255,0.12)] active:scale-95 transition-all duration-300 shadow-lg tracking-wider uppercase disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/30"
        >
          {/* Light sweep, same effect as the portrait in the About section */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-amber-500/25 to-transparent skew-x-[-20deg]" />

          {status === 'loading' ? (
            <span className="relative flex items-center gap-2">
              <span className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              SENDING MESSAGE...
            </span>
          ) : (
            <>
              <span className="relative">SEND MESSAGE</span>
              <svg viewBox="0 0 24 24" className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </>
          )}
        </button>

        <p className="font-mono text-[10px] text-zinc-500">* Required fields</p>
      </div>
    </form>
  );
}
