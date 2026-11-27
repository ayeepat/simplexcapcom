import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '@/motion/gsap';
import { prefersReducedMotion } from '@/motion/env';
import TLink from '@/motion/TLink';
import PageHero from '@/components/shared/PageHero';
import Cta from '@/components/shared/Cta';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useLanguage } from '@/lib/LanguageContext';
import { SITE, officeLabel } from '@/lib/site';

const fieldClass =
  'h-auto rounded-none border-0 border-b border-ink-900/20 bg-transparent px-0 py-3 text-lg text-ink-900 shadow-none placeholder:text-ink-300 focus-visible:ring-0 focus-visible:ring-offset-0 md:text-lg';
const labelClass = 'text-sm font-medium text-ink-600 transition-colors duration-300 group-focus-within:text-tiffany-700';

/** A field whose underline draws across in tiffany while it has focus. */
function Field({ children }) {
  return (
    <div className="group relative space-y-1">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-tiffany-700 transition-transform duration-700 ease-out-expo group-focus-within:scale-x-100"
      />
    </div>
  );
}

/** Check mark that draws itself when the confirmation opens. */
function DrawnCheck({ play }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!play || !ref.current) return;
    const reduce = prefersReducedMotion();
    gsap.fromTo(
      ref.current.querySelectorAll('[data-check]'),
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: reduce ? 0 : 0.8, ease: 'simplex', stagger: 0.2, delay: reduce ? 0 : 0.15 }
    );
  }, [play]);
  return (
    <svg ref={ref} viewBox="0 0 64 64" className="mx-auto mb-5 h-14 w-14 text-tiffany-700" aria-hidden="true">
      <circle data-check cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-90 32 32)" />
      <path data-check d="M20 33 L28.5 41 L45 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export default function Contact() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', phone: '', investor_type: '', message: '' });
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (/** @type {React.FormEvent<HTMLFormElement>} */ e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    try {
      const response = await fetch('https://formspree.io/f/xlgavgoe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setSuccess(true);
        setForm({ name: '', email: '', phone: '', investor_type: '', message: '' });
        setAgreed(false);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    }

    setSubmitting(false);
  };

  return (
    <>
      <PageHero title={t('contact_title')} description={t('contact_desc')} image="/images/contact.webp" imageAlt="Contact" compact />

      <section className="section-y bg-paper">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+4rem)]">
              <h2 data-split className="font-display text-display-md font-medium text-ink-900">
                {t('contact_title')}
              </h2>
              <p data-fade data-delay="0.15" className="mt-6 max-w-sm text-lg leading-relaxed text-ink-500">
                {lang === 'ru'
                  ? 'Мы приветствуем запросы от институциональных инвесторов, организаций финансирования развития, семейных офисов и квалифицированных частных инвесторов.'
                  : 'We welcome inquiries from institutional investors, development finance institutions, family offices, and qualified private investors.'}
              </p>
              <dl className="mt-10 space-y-7 border-t border-ink-900/10 pt-8" data-stagger="0.1">
                <div>
                  <dt className="mb-2 text-sm text-ink-500">Email</dt>
                  <dd>
                    <a href={`mailto:${SITE.email}`} className="link-draw font-display text-2xl text-ink-900">
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mb-2 text-sm text-ink-500">{lang === 'ru' ? 'Офис' : 'Office'}</dt>
                  <dd className="font-display text-2xl text-ink-900">{officeLabel(lang)}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={handleSubmit} className="space-y-10" data-stagger="0.07">
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10">
                <Field>
                  <Label htmlFor="name" className={labelClass}>
                    {t('contact_name')} *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder={lang === 'ru' ? 'Иван Иванов' : 'John Smith'}
                    value={form.name}
                    onChange={(/** @type {React.ChangeEvent<HTMLInputElement>} */ e) => setForm({ ...form, name: e.target.value })}
                    className={fieldClass}
                  />
                </Field>
                <Field>
                  <Label htmlFor="email" className={labelClass}>
                    {t('contact_email')} *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="john@institution.com"
                    value={form.email}
                    onChange={(/** @type {React.ChangeEvent<HTMLInputElement>} */ e) => setForm({ ...form, email: e.target.value })}
                    className={fieldClass}
                  />
                </Field>
              </div>
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10">
                <Field>
                  <Label htmlFor="phone" className={labelClass}>
                    {t('contact_phone')}
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+44 20 7946 0958"
                    value={form.phone}
                    onChange={(/** @type {React.ChangeEvent<HTMLInputElement>} */ e) => setForm({ ...form, phone: e.target.value })}
                    className={fieldClass}
                  />
                </Field>
                <Field>
                  <Label htmlFor="investor_type" className={labelClass}>
                    {t('contact_type')}
                  </Label>
                  <Select value={form.investor_type} onValueChange={(v) => setForm({ ...form, investor_type: v })}>
                    <SelectTrigger id="investor_type" className={`${fieldClass} data-[placeholder]:text-ink-300`}>
                      <SelectValue placeholder={lang === 'ru' ? 'Выберите тип' : 'Select type'} />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-ink-900/10 bg-paper">
                      <SelectItem value="institutional">{lang === 'ru' ? 'Институциональный инвестор' : 'Institutional Investor'}</SelectItem>
                      <SelectItem value="private">{lang === 'ru' ? 'Квалифицированный частный инвестор' : 'Qualified Private Investor'}</SelectItem>
                      <SelectItem value="family_office">{lang === 'ru' ? 'Семейный офис' : 'Family Office'}</SelectItem>
                      <SelectItem value="dfi">{lang === 'ru' ? 'Организация финансирования развития' : 'Development Finance Institution'}</SelectItem>
                      <SelectItem value="other">{lang === 'ru' ? 'Другое' : 'Other'}</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <Label htmlFor="message" className={labelClass}>
                  {t('contact_message')}
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={lang === 'ru' ? 'Расскажите о ваших инвестиционных интересах...' : 'Tell us about your investment interests and objectives...'}
                  value={form.message}
                  onChange={(/** @type {React.ChangeEvent<HTMLTextAreaElement>} */ e) => setForm({ ...form, message: e.target.value })}
                  className={`${fieldClass} min-h-[8rem] resize-none`}
                />
              </Field>

              {/* Always mounted so the staggered entrance never leaves it hidden. */}
              <div aria-live="polite" className="empty:hidden">
                {error && (
                  <div role="alert" className="border-l-2 border-red-700 bg-red-700/[0.04] px-5 py-4 text-sm text-red-800">
                    {lang === 'ru' ? 'Произошла ошибка. Пожалуйста, попробуйте ещё раз.' : 'Something went wrong. Please try again.'}
                  </div>
                )}
              </div>

              <div className="flex items-start gap-4">
                <Checkbox
                  id="privacy_agree"
                  checked={agreed}
                  onCheckedChange={(checked) => setAgreed(checked === true)}
                  className="mt-0.5 h-5 w-5 rounded-none border-ink-900/40 data-[state=checked]:border-ink-900 data-[state=checked]:bg-ink-900 data-[state=checked]:text-paper"
                />
                <Label htmlFor="privacy_agree" className="cursor-pointer text-base font-normal leading-relaxed text-ink-500">
                  {lang === 'ru' ? (
                    <>
                      Я согласен(на) с{' '}
                      <TLink to="/PrivacyPolicy" className="text-ink-900 underline underline-offset-4">
                        политикой конфиденциальности
                      </TLink>{' '}
                      *
                    </>
                  ) : (
                    <>
                      I agree to the{' '}
                      <TLink to="/PrivacyPolicy" className="text-ink-900 underline underline-offset-4">
                        privacy policy
                      </TLink>{' '}
                      *
                    </>
                  )}
                </Label>
              </div>

              <div>
                <Cta type="submit" disabled={submitting || !agreed} variant="primary">
                  {submitting ? (lang === 'ru' ? 'Отправка...' : 'Sending...') : t('contact_submit')}
                </Cta>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Dialog open={success} onOpenChange={setSuccess}>
        <DialogContent className="rounded-none border-ink-900/10 bg-paper p-10 text-center sm:max-w-md">
          <DialogHeader className="items-center">
            <DrawnCheck play={success} />
            <DialogTitle className="font-display text-2xl font-medium text-ink-900">{lang === 'ru' ? 'Спасибо' : 'Thank You'}</DialogTitle>
            <DialogDescription className="text-base leading-relaxed text-ink-500">{t('contact_success')}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
