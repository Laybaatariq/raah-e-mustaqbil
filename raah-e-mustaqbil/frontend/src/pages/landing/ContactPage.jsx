import React, { useState } from 'react';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';
import { Mail, MapPin, MessageSquare } from '../../components/ui/icons';

export default function ContactPage() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Missing details', 'Please fill in your name, email and message.');
      return;
    }
    setSent(true);
    toast.success('Message received', 'We\u2019ll get back to you soon.');
  };

  return (
    <PublicLayout>
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="kicker justify-center mb-3">Contact</p>
            <h1 className="font-manrope font-extrabold text-3xl sm:text-4xl text-forest text-balance">
              We\u2019d love to hear from you.
            </h1>
            <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
              Questions, feedback or institutions interested in working together — reach out.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-3">
              {[
                { icon: <Mail size={18} />, label: 'Email', value: 'support@raahemustaqbil.com' },
                { icon: <MessageSquare size={18} />, label: 'Feedback', value: 'Share how we can serve students better' },
                { icon: <MapPin size={18} />, label: 'Location', value: 'University of Education, Lahore' },
              ].map((c) => (
                <div key={c.label} className="card p-5 flex items-start gap-3">
                  <span className="w-10 h-10 rounded-md bg-sage-pale text-sage flex items-center justify-center shrink-0">{c.icon}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">{c.label}</p>
                    <p className="text-sm text-forest font-medium mt-1">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3">
              <div className="card p-6 sm:p-8">
                {sent ? (
                  <div className="text-center py-10">
                    <h3 className="font-manrope font-bold text-lg text-forest">Thank you</h3>
                    <p className="text-sm text-muted mt-2">Your message has been recorded. We\u2019ll respond as soon as we can.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input id="c-name" label="Name" placeholder="Your name" value={form.name} onChange={set('name')} />
                      <Input id="c-email" type="email" label="Email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
                    </div>
                    <Input id="c-subject" label="Subject" placeholder="How can we help?" value={form.subject} onChange={set('subject')} />
                    <Textarea id="c-message" label="Message" rows={5} placeholder="Write your message…" value={form.message} onChange={set('message')} />
                    <Button type="submit" variant="primary" size="lg">Send message</Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}