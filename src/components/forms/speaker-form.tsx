'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { speakerSchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type SpeakerValues = z.infer<typeof speakerSchema>;

export function SpeakerForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SpeakerValues>({
    resolver: zodResolver(speakerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      organisation: '',
      roleTitle: '',
      sessionTitle: '',
      format: 'tech-talk',
      technologyTrack: 'Artificial Intelligence',
      abstract: '',
      keyTakeaways: '',
      linkedinUrl: '',
      githubUrl: '',
      consent: undefined,
      website_honeypot: '',
    },
  });

  async function onSubmit(values: SpeakerValues) {
    if (values.website_honeypot) return;
    const res = await submitStaticForm('speaker_applications', {
      full_name: values.fullName,
      email: values.email,
      organisation: values.organisation,
      role_title: values.roleTitle,
      session_title: values.sessionTitle,
      format: values.format,
      technology_track: values.technologyTrack,
      abstract: values.abstract,
      key_takeaways: values.keyTakeaways,
      linkedin_url: values.linkedinUrl,
      github_url: values.githubUrl,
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
              Speaker proposal recorded ({result.referenceId})
            </h3>
            <p className="mt-1.5 text-sm text-[#adb2a4]">
              Thank you for proposing a session. Our curriculum team reviews proposals for upcoming workshops, tech talks, and conferences.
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
          <label className="block text-xs font-medium text-[#f4f4ef]">Organisation (optional)</label>
          <input {...register('organisation')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Role / Title (optional)</label>
          <input {...register('roleTitle')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Proposed Session Title *</label>
        <input {...register('sessionTitle')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        {errors.sessionTitle && <p className="mt-1 text-xs text-red-600">{errors.sessionTitle.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Format *</label>
          <select {...register('format')} className="mt-1.5 w-full border border-[#414936] bg-black px-3.5 py-2.5 text-sm">
            <option value="tech-talk">Tech Talk (30–45 min)</option>
            <option value="workshop">Hands-on Workshop (2–3 hrs)</option>
            <option value="panel">Panel Discussion</option>
            <option value="bootcamp">Bootcamp Module</option>
            <option value="demo">Live Architecture Demo</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Technology Track *</label>
          <select {...register('technologyTrack')} className="mt-1.5 w-full border border-[#414936] bg-black px-3.5 py-2.5 text-sm">
            <option value="Artificial Intelligence">Artificial Intelligence &amp; Agents</option>
            <option value="Web3 & Blockchain">Web3 &amp; Blockchain</option>
            <option value="IoT & Embedded">IoT &amp; Embedded Systems</option>
            <option value="Robotics">Robotics &amp; Automation</option>
            <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Open Source">Open Source &amp; DevTools</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Session Abstract *</label>
        <textarea rows={4} {...register('abstract')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.abstract && <p className="mt-1 text-xs text-red-600">{errors.abstract.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Key Takeaways for Attendees *</label>
        <textarea rows={2} {...register('keyTakeaways')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.keyTakeaways && <p className="mt-1 text-xs text-red-600">{errors.keyTakeaways.message}</p>}
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#adb2a4]">
        <input type="checkbox" {...register('consent')} className="mt-0.5 h-4 w-4 accent-[#d8ff00]" />
        <span>I consent to HydBuilders reviewing this speaker proposal and contacting me regarding scheduling.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
        {isSubmitting ? 'Submitting...' : 'Submit Speaker Proposal'}
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
