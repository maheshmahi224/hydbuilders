'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { contactSchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm({ defaultCategory = 'general' }: { defaultCategory?: string }) {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      category: defaultCategory,
      subject: '',
      message: '',
      consent: undefined,
      website_honeypot: '',
    },
  });

  async function onSubmit(values: ContactValues) {
    if (values.website_honeypot) return;
    const res = await submitStaticForm('contact_enquiries', {
      full_name: values.fullName,
      email: values.email,
      category: values.category,
      subject: values.subject,
      message: values.message,
      consent_accepted: values.consent,
    });
    setResult(res);
  }

  if (result) {
    return (
      <div className="border border-[#d9d2ec] bg-[#111507] p-7">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={20} className="mt-0.5 text-[#d8ff00]" />
          <div>
            <h3 className="font-display text-xl font-medium text-[#f4f4ef]">
              Message recorded ({result.referenceId})
            </h3>
            <p className="mt-1.5 text-sm text-[#adb2a4]">
              {result.mode === 'supabase'
                ? 'Your message has been received by the HydBuilders team.'
                : 'Your message was validated and saved locally in this static preview environment.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 border border-[#292d22] bg-black p-6 sm:p-8">
      <input type="text" tabIndex={-1} className="hidden" {...register('website_honeypot')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Full Name *</label>
          <input {...register('fullName')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Email *</label>
          <input type="email" {...register('email')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Category *</label>
          <select {...register('category')} className="mt-1.5 w-full border border-[#414936] bg-black px-3.5 py-2.5 text-sm">
            <option value="general">General Enquiry</option>
            <option value="events">Events &amp; Venue Hosting</option>
            <option value="partnerships">Partnerships</option>
            <option value="university">University Collaboration</option>
            <option value="opportunity">Submit Opportunity</option>
            <option value="media">Media &amp; Press</option>
            <option value="security">Security / Responsible Disclosure</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Subject *</label>
          <input {...register('subject')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Message *</label>
        <textarea rows={4} {...register('message')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#adb2a4]">
        <input type="checkbox" {...register('consent')} className="mt-0.5 h-4 w-4 accent-[#d8ff00]" />
        <span>I consent to HydBuilders storing this enquiry in order to respond.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
        {isSubmitting ? 'Sending...' : 'Send Message'}
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
