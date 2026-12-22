'use client';

import { useState, type FormEvent } from 'react';
import { Instagram, Youtube, Mail, MessageCircle, Loader2, Check, AlertCircle } from 'lucide-react';
import { artist } from '@/lib/content';
import { supabase } from '@/lib/supabase';
import { MaskedLine, Reveal } from '@/components/reveal';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Status = 'idle' | 'sending' | 'success' | 'error';

const enquiryTypes = [
  'Film & Television',
  'Theatre & Stage',
  'Brand Collaboration',
  'Editorial & Fashion',
  'Voice & Narration',
  'Other',
];

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [enquiry, setEnquiry] = useState('');

  const whatsappHref = `https://wa.me/${artist.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${artist.name}, I'd like to discuss a project.`
  )}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message || !enquiry) {
      setStatus('error');
      setErrorMsg('Please complete every field, including the enquiry type.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    if (!supabase) {
      setStatus('error');
      setErrorMsg('Online messages are not available yet. Please email directly.');
      return;
    }

    const { error } = await supabase.from('contact_messages').insert({
      name,
      email,
      enquiry_type: enquiry,
      message,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong sending the message. Please try again or email directly.');
      return;
    }

    setStatus('success');
    form.reset();
    setEnquiry('');
  }

  return (
    <section id="contact" className="mx-auto max-w-[1600px] px-6 py-28 md:px-12 md:py-40">
      <div className="mb-16 flex items-end justify-between">
        <h2 className="display-section text-foreground">
          <MaskedLine text="Contact" />
        </h2>
        <Reveal from="none">
          <span className="eyebrow">07 — Say Hello</span>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* channels */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-2xl leading-snug text-foreground">
              For professional enquiries, collaborations and press — reach out through any
              channel below.
            </p>
          </Reveal>

          <div className="mt-12 space-y-6">
            <Reveal from="none">
              <a
                href={`mailto:${artist.email}`}
                className="group flex items-center justify-between border border-border p-6 transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="flex items-center gap-4">
                  <Mail size={18} />
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-background/60">
                      Email
                    </span>
                    <span className="text-sm">{artist.email}</span>
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal from="none" delay={0.05}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-border p-6 transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="flex items-center gap-4">
                  <MessageCircle size={18} />
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-background/60">
                      WhatsApp
                    </span>
                    <span className="text-sm">{artist.whatsappDisplay}</span>
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal from="none" delay={0.1}>
              <div className="grid grid-cols-2 gap-6">
                <a
                  href={artist.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border border-border p-6 transition-colors hover:bg-foreground hover:text-background"
                >
                  <Instagram size={18} />
                  <span className="text-sm">Instagram</span>
                </a>
                <a
                  href={artist.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border border-border p-6 transition-colors hover:bg-foreground hover:text-background"
                >
                  <Youtube size={18} />
                  <span className="text-sm">YouTube</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* form */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal from="right">
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="space-y-3">
                  <Label htmlFor="contact-name" className="eyebrow !text-muted-foreground">
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="h-12 rounded-none border-border bg-transparent focus-visible:ring-primary"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="contact-email" className="eyebrow !text-muted-foreground">
                    Email
                  </Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-12 rounded-none border-border bg-transparent focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="eyebrow !text-muted-foreground">Enquiry Type</Label>
                <Select value={enquiry} onValueChange={setEnquiry} required>
                  <SelectTrigger className="h-12 w-full rounded-none border-border bg-transparent focus:ring-primary">
                    <SelectValue placeholder="Select an enquiry type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-border bg-background">
                    {enquiryTypes.map((t) => (
                      <SelectItem key={t} value={t} className="rounded-none">
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="contact-message" className="eyebrow !text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about the project..."
                  className="resize-none rounded-none border-border bg-transparent focus-visible:ring-primary"
                />
              </div>

              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm text-destructive" role="alert">
                  <AlertCircle size={16} />
                  {errorMsg}
                </p>
              )}
              {status === 'success' && (
                <p
                  className="flex items-center gap-2 text-sm text-primary"
                  role="status"
                >
                  <Check size={16} />
                  Thank you — the message has been received. A reply will follow soon.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex items-center gap-3 bg-foreground px-10 py-4 text-[12px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    Sending
                    <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
