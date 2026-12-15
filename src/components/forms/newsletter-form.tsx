'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { newsletterSchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm({ source = 'homepage' }: { source?: string }) {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: '',
      consent: undefined,
      source,
      website_honeypot: '',
    },
  });

  async function onSubmit(values: NewsletterValues) {
    setSubmitError(null);
    if (values.website_honeypot) return;
    try {
      const res = await submitStaticForm('newsletter_subscribers', {
        email: values.email,
        source: values.source,
        consent_accepted: values.consent,
      });
      setResult(res);
      reset();
    } catch {
      setSubmitError('Unable to record your subscription right now. Please try again.');
    }
  }

  if (result) {
    return (
      <div className="border border-[#d9d2ec] bg-[#111507] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#d8ff00]" />
          <div>
            <p className="font-display text-lg font-medium text-[#f4f4ef]">
              You&apos;re on the list.
            </p>
            <p className="mt-1 text-sm text-[#adb2a4]">
              {result.mode === 'supabase'
                ? 'Your email and communication consent have been saved to HydBuilders updates.'
                : `Your subscription preference was recorded locally (${result.referenceId}). In static preview mode without a connected database, no external email is dispatched.`}
            </p>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="mt-3 text-xs font-medium text-[#d8ff00] underline underline-offset-4"
            >
              Subscribe another address
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register('website_honeypot')}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={`newsletter-email-${source}`} className="sr-only">
            Email address
          </label>
          <input
            id={`newsletter-email-${source}`}
            type="email"
            placeholder="you@domain.com"
            {...register('email')}
            className="w-full rounded-[2px] border border-[#414936] bg-black px-4 py-3.5 text-sm text-[#f4f4ef] placeholder-[#a2a59b] focus:border-[#d8ff00] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary shrink-0 disabled:opacity-60"
        >
          {isSubmitting ? 'Submitting...' : 'Subscribe'}
          <ArrowUpRight size={15} />
        </button>
      </div>

      {errors.email && (
        <p className="text-xs text-red-600" role="alert">
          {errors.email.message}
        </p>
      )}

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#adb2a4]">
        <input
          type="checkbox"
          {...register('consent')}
          className="mt-0.5 h-4 w-4 rounded-[2px] border-[#414936] accent-[#d8ff00]"
        />
        <span>
          I consent to receive occasional updates from HydBuilders about events, technical articles, and community opportunities.
        </span>
      </label>

      {errors.consent && (
        <p className="text-xs text-red-600" role="alert">
          {errors.consent.message}
        </p>
      )}

      {submitError && (
        <p className="text-xs text-red-600" role="alert">
          {submitError}
        </p>
      )}
    </form>
  );
}
