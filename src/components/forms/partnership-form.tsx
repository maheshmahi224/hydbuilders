'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { partnershipEnquirySchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type PartnershipValues = z.infer<typeof partnershipEnquirySchema>;

const PARTNERSHIP_OPTIONS = [
  'Event Sponsorship',
  'Sponsored Hackathon',
  'Technical Workshop',
  'Developer Relations & Product Education',
  'Cloud / API Credits & Sandbox Access',
  'University & Campus Engagement',
  'Research & Innovation Collaboration',
  'Long-Term Ecosystem Partnership',
];

export function PartnershipForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PartnershipValues>({
    resolver: zodResolver(partnershipEnquirySchema),
    defaultValues: {
      organisationName: '',
      contactName: '',
      contactEmail: '',
      roleTitle: '',
      websiteUrl: '',
      partnershipTypes: [],
      objectives: '',
      timeline: '',
      notes: '',
      consent: undefined,
      website_honeypot: '',
    },
  });

  const selected = watch('partnershipTypes');
  function toggleType(item: string) {
    const next = selected.includes(item)
      ? selected.filter((t) => t !== item)
      : [...selected, item];
    setValue('partnershipTypes', next, { shouldValidate: true });
  }

  async function onSubmit(values: PartnershipValues) {
    if (values.website_honeypot) return;
    const res = await submitStaticForm('partnership_enquiries', {
      organisation_name: values.organisationName,
      contact_name: values.contactName,
      contact_email: values.contactEmail,
      role_title: values.roleTitle,
      website_url: values.websiteUrl,
      partnership_types: values.partnershipTypes,
      objectives: values.objectives,
      timeline: values.timeline,
      notes: values.notes,
      consent_accepted: values.consent,
    });
    setResult(res);
  }

  if (result) {
    return (
      <div className="border border-[#d9d2ec] bg-[#111507] p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={22} className="mt-0.5 text-[#d8ff00]" />
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              ENQUIRY RECORDED // {result.referenceId}
            </span>
            <h3 className="font-display mt-2 text-2xl font-medium text-[#f4f4ef]">
              Thank you for your partnership enquiry.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#adb2a4]">
              {result.mode === 'supabase'
                ? 'Your customised proposal request has been saved. Our ecosystem partnerships team will review your objectives and respond.'
                : 'Your proposal request was validated and recorded locally for this static site preview. Connect Supabase to store enquiries in a live database.'}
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
          <label className="block text-xs font-medium text-[#f4f4ef]">Organisation / Company *</label>
          <input {...register('organisationName')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.organisationName && <p className="mt-1 text-xs text-red-600">{errors.organisationName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Website (optional)</label>
          <input type="url" placeholder="https://..." {...register('websiteUrl')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.websiteUrl && <p className="mt-1 text-xs text-red-600">{errors.websiteUrl.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Contact Name *</label>
          <input {...register('contactName')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.contactName && <p className="mt-1 text-xs text-red-600">{errors.contactName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Work Email *</label>
          <input type="email" {...register('contactEmail')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.contactEmail && <p className="mt-1 text-xs text-red-600">{errors.contactEmail.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Role / Title</label>
          <input placeholder="e.g. DevRel Lead" {...register('roleTitle')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-[#f4f4ef]">Partnership Areas of Interest *</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {PARTNERSHIP_OPTIONS.map((item) => {
            const active = selected.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleType(item)}
                className={`px-3 py-1.5 text-xs ${
                  active ? 'bg-black text-white' : 'border border-[#414936] bg-[#080a05] text-[#334155]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
        {errors.partnershipTypes && <p className="mt-1 text-xs text-red-600">{errors.partnershipTypes.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Objectives &amp; Target Developer Audience *</label>
        <textarea rows={4} placeholder="Tell us about your technology, developer education goals, or event ideas..." {...register('objectives')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.objectives && <p className="mt-1 text-xs text-red-600">{errors.objectives.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Preferred Timeline (optional)</label>
          <input placeholder="e.g. Q2 2027" {...register('timeline')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Additional Notes (optional)</label>
          <input {...register('notes')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#adb2a4]">
        <input type="checkbox" {...register('consent')} className="mt-0.5 h-4 w-4 accent-[#d8ff00]" />
        <span>I consent to HydBuilders reviewing this enquiry and contacting our organisation to prepare a customised partnership proposal.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
        {isSubmitting ? 'Submitting...' : 'Request Customised Proposal'}
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
