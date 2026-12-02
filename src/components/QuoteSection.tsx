import React, { useEffect, useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MENDRISIOTTO_MUNICIPALITIES } from '../data/gardenData';
import { useLocale } from '../i18n/LocaleContext';
import { AreaSizeKey, PropertyTypeKey, ServiceId } from '../i18n/translations';
import { ActionPillButton, RevealBlock, SUCCESS_BACK_EASE } from './MotionPrimitives';

interface QuoteSectionProps {
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  prefilledNotes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  services?: string;
}

export function QuoteSection({
  selectedServices,
  onToggleService,
  prefilledNotes,
}: QuoteSectionProps) {
  const { t } = useLocale();
  const [propertyType, setPropertyType] = useState<PropertyTypeKey>('home');
  const [municipality, setMunicipality] = useState('Mendrisio');
  const [areaSize, setAreaSize] = useState<AreaSizeKey>('sm');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
      setSubmitted(false);
    }
  }, [prefilledNotes]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = t.quote.errors.fullName;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = t.quote.errors.email;
    }
    const digits = phone.replace(/[^\d+]/g, '');
    if (digits.length < 7) {
      next.phone = t.quote.errors.phone;
    }
    if (selectedServices.length === 0) {
      next.services = t.quote.errors.services;
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setShakeKey((k) => k + 1);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const selectedPropertyLabel =
    t.quote.propertyTypes.find((p) => p.key === propertyType)?.label || '';
  const selectedAreaLabel =
    t.quote.areaOptions.find((a) => a.key === areaSize)?.label || '';
  const selectedServiceTitles = t.services.items
    .filter((s) => selectedServices.includes(s.id))
    .map((s) => s.title);

  return (
    <section id="quote" className="bg-[#f0f1ea] py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <RevealBlock className="lg:col-span-5">
            <span className="inline-block bg-[#49be87] text-white text-[11px] font-medium px-[10px] py-[4px] rounded-[12px] mb-4">
              {t.quote.eyebrow}
            </span>
            <h2 className="font-serif font-medium text-[#302f24] text-[34px] sm:text-[42px] lg:text-[50px] leading-[1.13] tracking-[-0.01em]">
              {t.quote.headline.before}
              <em className="italic font-medium">{t.quote.headline.italic}</em>
              {t.quote.headline.after}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#6a5f42]">{t.quote.intro}</p>

            {/* Sequential 3-step process */}
            <ol className="mt-8 space-y-5 border-t border-[#ab9a7f]/45 pt-7">
              {t.quote.steps.map((step) => (
                <li key={step.number} className="flex items-start gap-4">
                  <span className="text-[13px] font-semibold text-[#302f24] tabular-nums pt-0.5">
                    {step.number}
                  </span>
                  <div>
                    <div className="text-[15px] font-semibold text-[#302f24]">{step.title}</div>
                    <p className="mt-1 text-[14px] leading-[1.55] text-[#6a5f42]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Direct Mendrisio Yard Details */}
            <div className="mt-8 pt-7 border-t border-[#ab9a7f]/45 space-y-3 text-[14px] text-[#302f24]">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#6a5f42] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>Via San Martino 14, 6850 Mendrisio, Ticino</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#6a5f42] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a href="tel:+41916462814" className="hover:underline underline-offset-4">
                  +41 91 646 28 14
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#6a5f42] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <a
                  href="mailto:preventivi@verdeepietra.ch"
                  className="hover:underline underline-offset-4"
                >
                  preventivi@verdeepietra.ch
                </a>
              </div>
              <div className="flex items-center gap-3 text-[#6a5f42]">
                <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.quote.hours}</span>
              </div>
            </div>
          </RevealBlock>

          {/* Right Column: Quote Request Form */}
          <RevealBlock delay={0.1} className="lg:col-span-7">
            <div className="bg-[#edece4] rounded-[24px] p-6 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  transition={{
                    duration: prefersReduced ? 0.16 : 0.42,
                    ease: prefersReduced ? 'easeOut' : SUCCESS_BACK_EASE,
                  }}
                  className="py-8 text-left"
                >
                  <div className="w-14 h-14 rounded-full bg-[#39d174] text-white flex items-center justify-center mb-6">
                    <motion.svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M20 6 9 17l-5-5"
                        initial={{ pathLength: prefersReduced ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.42, delay: 0.12 }}
                      />
                    </motion.svg>
                  </div>

                  <h3 className="font-serif font-medium text-[#302f24] text-[30px] leading-[1.2]">
                    {t.quote.success.titlePrefix}
                    {municipality}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#6a5f42] max-w-[52ch]">
                    {t.quote.success.bodyPrefix}
                    {fullName}
                    {t.quote.success.bodyMiddle}
                    <span className="text-[#302f24] font-medium">{phone}</span>
                    {t.quote.success.bodyEnd}
                    <span className="text-[#302f24] font-medium">
                      {selectedPropertyLabel.toLowerCase()}
                    </span>
                    .
                  </p>

                  <div className="mt-6 p-5 rounded-[16px] bg-[#f0f1ea] border border-[#ab9a7f]/45 text-[13px] text-[#302f24] space-y-1.5">
                    <div>
                      <span className="text-[#6a5f42]">{t.quote.success.locationLabel}</span>
                      <span>
                        {municipality} · {selectedAreaLabel}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6a5f42]">
                        {t.quote.success.servicesSelectedLabel}
                      </span>
                      <span>{selectedServiceTitles.join(', ')}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setNotes('');
                    }}
                    className="mt-7 inline-flex items-center justify-center h-11 px-6 rounded-[50px] bg-[#302f24] text-white text-[14px] font-medium hover:bg-[#464435] cursor-pointer transition-colors"
                  >
                    {t.quote.success.resetLabel}
                  </button>
                </motion.div>
              ) : (
                <form
                  key={shakeKey}
                  onSubmit={handleSubmit}
                  noValidate
                  className={shakeKey > 0 && !prefersReduced ? 'animate-error-shake' : ''}
                >
                  {/* Property Type Segmented Selector */}
                  <div>
                    <label className="block text-[13px] font-semibold text-[#302f24] mb-2.5">
                      {t.quote.propertyTypeLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-2 p-1 bg-[#f0f1ea] rounded-[50px]">
                      {t.quote.propertyTypes.map((type) => {
                        const active = propertyType === type.key;
                        return (
                          <button
                            key={type.key}
                            type="button"
                            onClick={() => setPropertyType(type.key)}
                            className={`h-10 px-2 sm:px-3 rounded-[50px] text-[12px] sm:text-[13px] font-medium whitespace-nowrap truncate cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ${
                              active
                                ? 'bg-[#302f24] text-white'
                                : 'text-[#302f24] hover:bg-[#edece4]'
                            }`}
                          >
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Municipality & Approximate Size */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="quote-municipality"
                        className="block text-[13px] font-semibold text-[#302f24] mb-2"
                      >
                        {t.quote.municipalityLabel}
                      </label>
                      <select
                        id="quote-municipality"
                        value={municipality}
                        onChange={(e) => setMunicipality(e.target.value)}
                        className="w-full h-12 px-4 rounded-[14px] bg-[#f0f1ea] border border-[#ab9a7f]/60 text-[15px] text-[#302f24] focus:outline-none focus:border-[#302f24] focus:ring-2 focus:ring-[#39d174]/30 transition-colors"
                      >
                        {MENDRISIOTTO_MUNICIPALITIES.map((town) => (
                          <option key={town} value={town}>
                            {town}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-area"
                        className="block text-[13px] font-semibold text-[#302f24] mb-2"
                      >
                        {t.quote.areaLabel}
                      </label>
                      <select
                        id="quote-area"
                        value={areaSize}
                        onChange={(e) => setAreaSize(e.target.value as AreaSizeKey)}
                        className="w-full h-12 px-4 rounded-[14px] bg-[#f0f1ea] border border-[#ab9a7f]/60 text-[15px] text-[#302f24] focus:outline-none focus:border-[#302f24] focus:ring-2 focus:ring-[#39d174]/30 transition-colors"
                      >
                        {t.quote.areaOptions.map((opt) => (
                          <option key={opt.key} value={opt.key}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Services Needed */}
                  <div className="mt-6">
                    <span className="block text-[13px] font-semibold text-[#302f24] mb-2.5">
                      {t.quote.servicesLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {t.services.items.map((service) => {
                        const checked = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              onToggleService(service.id);
                              if (errors.services) {
                                setErrors((prev) => ({ ...prev, services: undefined }));
                              }
                            }}
                            aria-pressed={checked}
                            className={`flex items-center gap-3 px-4 py-3 rounded-[14px] text-left text-[13px] font-medium border cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ${
                              checked
                                ? 'bg-[#302f24] text-white border-[#302f24]'
                                : 'bg-[#f0f1ea] text-[#302f24] border-[#ab9a7f]/55 hover:border-[#302f24]/60'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-[5px] flex items-center justify-center shrink-0 border ${
                                checked
                                  ? 'bg-[#39d174] border-[#39d174] text-white'
                                  : 'border-[#ab9a7f]'
                              }`}
                              aria-hidden="true"
                            >
                              {checked && <Check className="w-3 h-3" strokeWidth={2.2} />}
                            </span>
                            <span className="leading-snug">{service.title}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="mt-2 text-[13px] font-medium text-[#8b2c20]" role="alert">
                        {errors.services}
                      </p>
                    )}
                  </div>

                  {/* Contact Inputs */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quote-name"
                        className="block text-[13px] font-semibold text-[#302f24] mb-2"
                      >
                        {t.quote.nameLabel}
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder={t.quote.namePlaceholder}
                        className={`w-full h-12 px-4 rounded-[14px] bg-[#f0f1ea] border text-[15px] text-[#302f24] placeholder:text-[#ab9a7f] focus:outline-none focus:ring-2 transition-colors ${
                          errors.fullName
                            ? 'border-[#8b2c20] focus:ring-[#8b2c20]/25'
                            : 'border-[#ab9a7f]/60 focus:border-[#302f24] focus:ring-[#39d174]/30'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] font-medium text-[#8b2c20]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-[13px] font-semibold text-[#302f24] mb-2"
                      >
                        {t.quote.emailLabel}
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder={t.quote.emailPlaceholder}
                        className={`w-full h-12 px-4 rounded-[14px] bg-[#f0f1ea] border text-[15px] text-[#302f24] placeholder:text-[#ab9a7f] focus:outline-none focus:ring-2 transition-colors ${
                          errors.email
                            ? 'border-[#8b2c20] focus:ring-[#8b2c20]/25'
                            : 'border-[#ab9a7f]/60 focus:border-[#302f24] focus:ring-[#39d174]/30'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] font-medium text-[#8b2c20]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-[13px] font-semibold text-[#302f24] mb-2"
                      >
                        {t.quote.phoneLabel}
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder={t.quote.phonePlaceholder}
                        className={`w-full h-12 px-4 rounded-[14px] bg-[#f0f1ea] border text-[15px] text-[#302f24] placeholder:text-[#ab9a7f] focus:outline-none focus:ring-2 transition-colors ${
                          errors.phone
                            ? 'border-[#8b2c20] focus:ring-[#8b2c20]/25'
                            : 'border-[#ab9a7f]/60 focus:border-[#302f24] focus:ring-[#39d174]/30'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] font-medium text-[#8b2c20]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="mt-5">
                    <label
                      htmlFor="quote-notes"
                      className="block text-[13px] font-semibold text-[#302f24] mb-2"
                    >
                      {t.quote.notesLabel}
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.quote.notesPlaceholder}
                      className="w-full p-4 rounded-[14px] bg-[#f0f1ea] border border-[#ab9a7f]/60 text-[15px] text-[#302f24] placeholder:text-[#ab9a7f] focus:outline-none focus:border-[#302f24] focus:ring-2 focus:ring-[#39d174]/30 transition-colors resize-y"
                    />
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <ActionPillButton type="submit" label={t.quote.submitLabel} />
                    <span className="text-[12px] text-[#6a5f42]">{t.quote.noObligation}</span>
                  </div>
                </form>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
