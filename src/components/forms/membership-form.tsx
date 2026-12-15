'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { membershipSchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type MembershipValues = z.infer<typeof membershipSchema>;

const INTEREST_OPTIONS = [
  'Artificial Intelligence & ML',
  'Generative AI & AI Agents',
  'Web3 & Blockchain',
  'Decentralised Infrastructure',
  'IoT & Embedded Systems',
  'Robotics & Automation',
  'Cloud & DevOps',
  'Cybersecurity',
  'Open Source & Developer Tools',
  'Quantum & Spatial Computing',
];

export function MembershipForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MembershipValues>({
    resolver: zodResolver(membershipSchema),
    defaultValues: {
      fullName: '',
      email: '',
      city: 'Hyderabad',
      organisation: '',
      statusType: 'student',
      experienceLevel: 'beginner',
      interests: [],
      linkedinUrl: '',
      githubUrl: '',
      websiteUrl: '',
      buildingGoal: '',
      contributionGoal: '',
      communicationConsent: undefined,
      website_honeypot: '',
    },
  });

  const selectedInterests = watch('interests');

  function toggleInterest(item: string) {
    const current = selectedInterests || [];
    const next = current.includes(item)
      ? current.filter((i) => i !== item)
      : [...current, item];
    setValue('interests', next, { shouldValidate: true });
  }

  async function nextStep() {
    if (step === 1) {
      const ok = await trigger(['fullName', 'email', 'city', 'organisation']);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await trigger(['statusType', 'experienceLevel', 'interests']);
      if (ok) setStep(3);
    }
  }

  async function onSubmit(values: MembershipValues) {
    if (values.website_honeypot) return;
    const res = await submitStaticForm('member_profiles', {
      full_name: values.fullName,
      email: values.email,
      city: values.city,
      organisation: values.organisation,
      status_type: values.statusType,
      experience_level: values.experienceLevel,
      interests: values.interests,
      linkedin_url: values.linkedinUrl,
      github_url: values.githubUrl,
      website_url: values.websiteUrl,
      building_goal: values.buildingGoal,
      contribution_goal: values.contributionGoal,
      communication_consent: values.communicationConsent,
    });
    setResult(res);
  }

  if (result) {
    return (
      <div className="border border-[#d9d2ec] bg-[#111507] p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-[#d8ff00]" />
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#d8ff00]">
              APPLICATION RECORDED // {result.referenceId}
            </span>
            <h2 className="font-display mt-2 text-2xl font-medium text-[#f4f4ef]">
              Welcome to HydBuilders.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#adb2a4]">
              {result.mode === 'supabase'
                ? 'Your membership application has been saved securely. We will reach out as relevant programmes and events open.'
                : 'Your membership application was validated and saved locally in your browser for this static site preview. Connect Supabase environment variables to persist applications to a live database.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-[#292d22] bg-black p-6 sm:p-8"
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register('website_honeypot')}
      />

      {/* Progress Bar */}
      <div className="mb-8 border-b border-[#292d22] pb-6">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono-tech uppercase tracking-[0.12em] text-[#d8ff00]">
            STEP 0{step} OF 03
          </span>
          <span className="text-[#a2a59b]">
            {step === 1 && 'Identity & Location'}
            {step === 2 && 'Background & Interests'}
            {step === 3 && 'Goals & Consent'}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 transition-colors ${
                s <= step ? 'bg-[#d8ff00] text-black' : 'bg-[#e7e9f0]'
              }`}
            />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="Aarav Sharma"
                {...register('fullName')}
                className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm text-[#f4f4ef]"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="you@domain.com"
                {...register('email')}
                className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm text-[#f4f4ef]"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                City *
              </label>
              <input
                type="text"
                placeholder="Hyderabad"
                {...register('city')}
                className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm text-[#f4f4ef]"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                College or Organisation *
              </label>
              <input
                type="text"
                placeholder="University, company, or independent"
                {...register('organisation')}
                className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm text-[#f4f4ef]"
              />
              {errors.organisation && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.organisation.message}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                Current Role / Status *
              </label>
              <select
                {...register('statusType')}
                className="mt-1.5 w-full border border-[#414936] bg-black px-3.5 py-2.5 text-sm text-[#f4f4ef]"
              >
                <option value="student">Student</option>
                <option value="developer">Software Developer</option>
                <option value="engineer">Systems / Hardware Engineer</option>
                <option value="founder">Founder</option>
                <option value="researcher">Researcher</option>
                <option value="mentor">Mentor / Practitioner</option>
                <option value="enthusiast">Technology Enthusiast</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                Experience Level *
              </label>
              <select
                {...register('experienceLevel')}
                className="mt-1.5 w-full border border-[#414936] bg-black px-3.5 py-2.5 text-sm text-[#f4f4ef]"
              >
                <option value="beginner">Beginner / Exploring</option>
                <option value="intermediate">Intermediate / Building</option>
                <option value="advanced">Advanced / Production</option>
                <option value="principal">Principal / Research Lead</option>
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#f4f4ef]">
              Technology Interests * (select all that apply)
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((item) => {
                const active = selectedInterests?.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`px-3 py-1.5 text-xs transition-colors ${
                      active
                        ? 'bg-[#d8ff00] text-black text-white'
                        : 'border border-[#414936] bg-[#080a05] text-[#334155] hover:border-[#d8ff00]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            {errors.interests && (
              <p className="mt-2 text-xs text-red-600">{errors.interests.message}</p>
            )}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                LinkedIn (optional)
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/..."
                {...register('linkedinUrl')}
                className="mt-1.5 w-full border border-[#414936] px-3 py-2 text-xs text-[#f4f4ef]"
              />
              {errors.linkedinUrl && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.linkedinUrl.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                GitHub (optional)
              </label>
              <input
                type="url"
                placeholder="https://github.com/..."
                {...register('githubUrl')}
                className="mt-1.5 w-full border border-[#414936] px-3 py-2 text-xs text-[#f4f4ef]"
              />
              {errors.githubUrl && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.githubUrl.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-[#f4f4ef]">
                Website (optional)
              </label>
              <input
                type="url"
                placeholder="https://..."
                {...register('websiteUrl')}
                className="mt-1.5 w-full border border-[#414936] px-3 py-2 text-xs text-[#f4f4ef]"
              />
              {errors.websiteUrl && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.websiteUrl.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#f4f4ef]">
              What do you want to explore or build? *
            </label>
            <textarea
              rows={3}
              placeholder="Share a problem, technology, or prototype you are curious about..."
              {...register('buildingGoal')}
              className="mt-1.5 w-full border border-[#414936] p-3 text-sm text-[#f4f4ef]"
            />
            {errors.buildingGoal && (
              <p className="mt-1 text-xs text-red-600">
                {errors.buildingGoal.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#f4f4ef]">
              How would you like to participate or contribute? *
            </label>
            <textarea
              rows={2}
              placeholder="Workshops, collaborating on open-source projects, mentoring, or learning..."
              {...register('contributionGoal')}
              className="mt-1.5 w-full border border-[#414936] p-3 text-sm text-[#f4f4ef]"
            />
            {errors.contributionGoal && (
              <p className="mt-1 text-xs text-red-600">
                {errors.contributionGoal.message}
              </p>
            )}
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#adb2a4]">
            <input
              type="checkbox"
              {...register('communicationConsent')}
              className="mt-0.5 h-4 w-4 accent-[#d8ff00]"
            />
            <span>
              I consent to HydBuilders storing this application to review membership and share relevant community communications.
            </span>
          </label>
          {errors.communicationConsent && (
            <p className="text-xs text-red-600">
              {errors.communicationConsent.message}
            </p>
          )}
        </div>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-[#292d22] pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((step - 1) as 1 | 2)}
            className="btn-secondary"
          >
            <ArrowLeft size={14} />
            Back
          </button>
        ) : (
          <div />
        )}

        {step < 3 ? (
          <button type="button" onClick={nextStep} className="btn-primary">
            Continue
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary disabled:opacity-60"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
            <ArrowUpRight size={15} />
          </button>
        )}
      </div>
    </form>
  );
}
