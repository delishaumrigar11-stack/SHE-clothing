import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { ContactInquiry } from '../types';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Sizing & Styling Advice');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<ContactInquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError('Please complete all required fields before submitting your inquiry.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address so our team can reply.');
      return;
    }

    const refId = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedInquiry({
      referenceId: refId,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });

    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#E6DDD4] pb-6">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
          Customer Care & Studio
        </p>
        <h1 className="mt-1 font-display text-4xl font-medium tracking-tight text-[#231F1E]">
          Get in Touch
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B524B]">
          Have a question about garment measurements, order tracking, or upcoming seasonal drops?
          Write to our Bandra studio team and we will respond within one business day.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Brand Contact Details */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-lg border border-[#E6DDD4] bg-[#F2EAE1]/70 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#231F1E]">
              SHE Clothing Studio
            </h2>
            <p className="mt-2 text-sm text-[#6B524B]">
              Mon – Sat, 10:00 AM – 7:00 PM IST
            </p>

            <div className="mt-6 space-y-5 text-sm text-[#231F1E]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E5451]" aria-hidden="true" />
                <div>
                  <p className="font-medium">Flagship Atelier</p>
                  <p className="mt-0.5 text-[#6B524B]">
                    14 Linking Road, Bandra West, Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8E5451]" aria-hidden="true" />
                <div>
                  <p className="font-medium">Email</p>
                  <a
                    href="mailto:care@sheclothing.in"
                    className="mt-0.5 block text-[#6B524B] hover:text-[#231F1E]"
                  >
                    care@sheclothing.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8E5451]" aria-hidden="true" />
                <div>
                  <p className="font-medium">Phone & WhatsApp Desk</p>
                  <a
                    href="tel:+912248903210"
                    className="mt-0.5 block tabular-nums text-[#6B524B] hover:text-[#231F1E]"
                  >
                    +91 22 4890 3210
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E6DDD4] pt-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#231F1E]">
                Follow SHE Clothing
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium">
                {[
                  { name: 'Instagram', url: 'https://www.instagram.com/' },
                  { name: 'Pinterest', url: 'https://www.pinterest.com/' },
                  { name: 'Facebook', url: 'https://www.facebook.com/' },
                  { name: 'YouTube', url: 'https://www.youtube.com/' },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#231F1E] underline decoration-[#8E5451]/45 underline-offset-4 hover:text-[#8E5451]"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Customer Inquiry Form */}
        <div className="lg:col-span-7">
          {submittedInquiry ? (
            <div className="rounded-lg border border-[#E6DDD4] bg-white p-8">
              <div className="flex items-center gap-3 text-[#8E5451]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                  Inquiry Received
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-medium text-[#231F1E]">
                Thank you, {submittedInquiry.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B524B]">
                Your message has been submitted to our customer care team. We have sent a copy to{' '}
                <span className="font-medium text-[#231F1E]">{submittedInquiry.email}</span> and
                will respond within 24 hours.
              </p>

              <div className="mt-6 space-y-2 rounded-md border border-[#E6DDD4] bg-[#FAF7F4] p-4 text-xs text-[#6B524B]">
                <div className="flex justify-between">
                  <span>Reference ID</span>
                  <span className="font-semibold text-[#231F1E] tabular-nums">
                    {submittedInquiry.referenceId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Topic</span>
                  <span className="text-[#231F1E]">{submittedInquiry.topic}</span>
                </div>
                <div className="flex justify-between">
                  <span>Submitted</span>
                  <span className="text-[#231F1E]">{submittedInquiry.submittedAt}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedInquiry(null)}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-[#231F1E] px-5 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#8E5451]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#E6DDD4] bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-medium text-[#231F1E]">
                Send Us a Message
              </h2>

              {error && (
                <div
                  role="alert"
                  className="mt-4 rounded-md border border-[#8E5451]/40 bg-[#EEDAD8]/45 px-4 py-3 text-xs font-medium text-[#231F1E]"
                >
                  {error}
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#231F1E]">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarti Kulkarni"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#E6DDD4] bg-[#FAF7F4]/50 px-3.5 text-sm text-[#231F1E] focus:border-[#8E5451] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#231F1E]">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#E6DDD4] bg-[#FAF7F4]/50 px-3.5 text-sm text-[#231F1E] focus:border-[#8E5451] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#231F1E]">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#E6DDD4] bg-[#FAF7F4]/50 px-3.5 text-sm text-[#231F1E] tabular-nums focus:border-[#8E5451] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-[#231F1E]">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-md border border-[#E6DDD4] bg-[#FAF7F4]/50 px-3 text-sm text-[#231F1E] focus:border-[#8E5451] focus:bg-white focus:outline-none"
                  >
                    <option value="Sizing & Styling Advice">Sizing & Styling Advice</option>
                    <option value="Order Status & Delivery">Order Status & Delivery</option>
                    <option value="Returns & Size Exchange">Returns & Size Exchange</option>
                    <option value="Feedback & Collaborations">Feedback & Collaborations</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#231F1E]">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your question, order ID, or feedback..."
                  className="mt-1.5 w-full rounded-md border border-[#E6DDD4] bg-[#FAF7F4]/50 p-3.5 text-sm text-[#231F1E] focus:border-[#8E5451] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-xs text-[#6B524B]">* Required fields</p>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] transition-colors hover:bg-[#8E5451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
