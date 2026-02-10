'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const serviceKeys = [
  'serviceGeneral',
  'serviceCosmetic',
  'serviceImplants',
  'serviceOrthodontics',
  'serviceRootCanal',
  'serviceExtractions',
  'serviceEmergency',
] as const;

interface FormErrors {
  name?: string;
  phone?: string;
  serviceType?: string;
}

export default function ContactForm() {
  const t = useTranslations('ContactForm');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: '',
    message: '',
    website: '', // honeypot
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  function validate(): boolean {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t('nameRequired');
    } else if (formData.name.trim().length < 2) {
      newErrors.name = t('nameMin');
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('phoneRequired');
    } else if (!/^[\d\s\-+()]{7,20}$/.test(formData.phone)) {
      newErrors.phone = t('phoneInvalid');
    }

    if (!formData.serviceType) {
      newErrors.serviceType = t('serviceRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed');

      setSubmitStatus('success');
      setFormData({ name: '', phone: '', serviceType: '', message: '', website: '' });
      setErrors({});
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg">
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
        {t('formTitle')}
      </h2>

      {/* Honeypot */}
      <div className="absolute opacity-0 -z-10 pointer-events-none" aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
          {t('nameLabel')} *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: undefined });
          }}
          placeholder={t('namePlaceholder')}
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.name ? 'border-red-500' : 'border-[var(--surface-border)]'
          } focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-colors`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name}</p>
        )}
      </div>

      {/* Phone */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
          {t('phoneLabel')} *
        </label>
        <input
          type="tel"
          dir="ltr"
          value={formData.phone}
          onChange={(e) => {
            setFormData({ ...formData, phone: e.target.value });
            if (errors.phone) setErrors({ ...errors, phone: undefined });
          }}
          placeholder={t('phonePlaceholder')}
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.phone ? 'border-red-500' : 'border-[var(--surface-border)]'
          } focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-colors`}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
        )}
      </div>

      {/* Service Type */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
          {t('serviceLabel')} *
        </label>
        <select
          value={formData.serviceType}
          onChange={(e) => {
            setFormData({ ...formData, serviceType: e.target.value });
            if (errors.serviceType) setErrors({ ...errors, serviceType: undefined });
          }}
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.serviceType ? 'border-red-500' : 'border-[var(--surface-border)]'
          } focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-colors bg-white`}
        >
          <option value="">{t('servicePlaceholder')}</option>
          {serviceKeys.map((key) => (
            <option key={key} value={t(key)}>
              {t(key)}
            </option>
          ))}
        </select>
        {errors.serviceType && (
          <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>
        )}
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
          {t('messageLabel')}
        </label>
        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder={t('messagePlaceholder')}
          className="w-full px-4 py-3 rounded-xl border border-[var(--surface-border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-medium transition-all hover:shadow-lg"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            {t('submitting')}
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            {t('submit')}
          </>
        )}
      </button>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-xl">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <p>{t('success')}</p>
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-xl">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{t('error')}</p>
        </div>
      )}
    </form>
  );
}
