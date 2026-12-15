'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { volunteerSchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type VolunteerValues = z.infer<typeof volunteerSchema>;

const AREAS = [
  'Workshop Facilitation & Mentoring',
  'Event Operations & Logistics',
  'Technical Writing & Documentation',
  'Design & Media',
  'Campus Outreach',
  'Open-Source Maintainer Support',
];

export function VolunteerForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerValues>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      city: 'Hyderabad',
      areasOfInterest: [],
      availability: '',
      experience: '',
      linkedinUrl: '',
      consent: undefined,
      website_honeypot: '',
    },
  });

  const selected = watch('areasOfInterest');
  function toggleArea(area: string) {
    const next = selected.includes(area)
      ? selected.filter((a) => a !== area)
      : [...selected, area];
    setValue('areasOfInterest', next, { shouldValidate: true });
  }

  async function onSubmit(values: VolunteerValues) {
    if (values.website_honeypot) return;
    const res = await submitStaticForm('volunteer_applications', {
      full_name: values.fullName,
      email: values.email,
      city: values.city,
      areas_of_interest: values.areasOfInterest,
      availability: values.availability,
      experience: values.experience,
      linkedin_url: values.linkedinUrl,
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
              Volunteer application recorded ({result.referenceId})
            </h3>
            <p className="mt-1.5 text-sm text-[#adb2a4]">
              Thank you for offering your time. Our organising team reviews volunteer interests as upcoming sessions are scheduled.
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
          <label className="block text-xs font-medium text-[#f4f4ef]">City *</label>
          <input {...register('city')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Availability *</label>
          <input placeholder="e.g. Weekends, 4 hrs/week" {...register('availability')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.availability && <p className="mt-1 text-xs text-red-600">{errors.availability.message}</p>}
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium text-[#f4f4ef]">Areas of Interest *</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {AREAS.map((area) => {
            const active = selected.includes(area);
            return (
              <button
                key={area}
                type="button"
                onClick={() => toggleArea(area)}
                className={`px-3 py-1.5 text-xs ${
                  active ? 'bg-[#d8ff00] text-black text-white' : 'border border-[#414936] bg-[#080a05] text-[#334155]'
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>
        {errors.areasOfInterest && <p className="mt-1 text-xs text-red-600">{errors.areasOfInterest.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Relevant Experience or Motivation *</label>
        <textarea rows={3} {...register('experience')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.experience && <p className="mt-1 text-xs text-red-600">{errors.experience.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">LinkedIn Profile (optional)</label>
        <input type="url" placeholder="https://linkedin.com/in/..." {...register('linkedinUrl')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2 text-xs" />
        {errors.linkedinUrl && <p className="mt-1 text-xs text-red-600">{errors.linkedinUrl.message}</p>}
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#adb2a4]">
        <input type="checkbox" {...register('consent')} className="mt-0.5 h-4 w-4 accent-[#d8ff00]" />
        <span>I consent to HydBuilders reviewing this volunteer application and contacting me regarding community operations.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
        {isSubmitting ? 'Submitting...' : 'Submit Volunteer Application'}
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
