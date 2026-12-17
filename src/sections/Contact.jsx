import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { AlertCircle, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { Button } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';
import { SocialLinks } from '../components/SocialLinks';
import { contactData, personalInfo } from '../data/portfolioData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (formData.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the highlighted form fields before submitting.');
      return;
    }

    if (!isEmailJsConfigured) {
      toast.error(
        'EmailJS is not configured yet. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file, or email directly using the address shown.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          to_name: personalInfo.name,
        },
        { publicKey }
      );

      toast.success('Thank you! Your message has been sent successfully.');
      setFormData(initialForm);
      setErrors({});
    } catch (err) {
      console.error('EmailJS submission failed:', err);
      toast.error('Failed to send message via EmailJS. Please try emailing directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Get In Touch"
          title={contactData.heading}
          subtitle={contactData.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="gradient-border-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#F8FAFC]">Contact Information</h3>
                <p className="mt-1.5 text-sm text-[#94A3B8]">
                  Reach out directly by phone, email, or connect via social profiles.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={personalInfo.phoneHref}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#080D1A]/75 border border-white/10 hover:border-[#22D3EE]/40 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/30 flex items-center justify-center text-[#22D3EE] shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#94A3B8] block">
                      Phone
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#F8FAFC]">
                      {personalInfo.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={personalInfo.emailHref}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#080D1A]/75 border border-white/10 hover:border-[#22D3EE]/40 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center text-[#C4B5FD] shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs uppercase tracking-wider text-[#94A3B8] block">
                      Email
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#F8FAFC] break-all">
                      {personalInfo.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#080D1A]/75 border border-white/10">
                  <div className="w-11 h-11 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#94A3B8] block">
                      Location
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#F8FAFC]">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8] block mb-3">
                  Profiles
                </span>
                <SocialLinks showLabels />
              </div>
            </div>
          </motion.div>

          {/* Right: Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 gradient-border-card rounded-3xl p-6 sm:p-8"
          >
            {!isEmailJsConfigured && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm"
              >
                <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">EmailJS Configuration Pending</p>
                  <p className="mt-0.5 text-amber-200/85">
                    Set <code className="font-mono">VITE_EMAILJS_SERVICE_ID</code>,{' '}
                    <code className="font-mono">VITE_EMAILJS_TEMPLATE_ID</code>, and{' '}
                    <code className="font-mono">VITE_EMAILJS_PUBLIC_KEY</code> in{' '}
                    <code className="font-mono">.env</code> to enable live form delivery, or email{' '}
                    <a
                      href={personalInfo.emailHref}
                      className="underline font-medium text-[#22D3EE]"
                    >
                      {personalInfo.email}
                    </a>{' '}
                    directly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#F8FAFC] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border border-white/15 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#F8FAFC] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border border-white/15 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#F8FAFC] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunity / Project Discussion"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border border-white/15 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#F8FAFC] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, team, or project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border border-white/15 text-[#F8FAFC] placeholder:text-[#94A3B8]/60 text-sm focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-colors resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
