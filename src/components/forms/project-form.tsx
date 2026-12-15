'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projectSubmissionSchema } from '@/lib/validation';
import { submitStaticForm, type SubmissionResult } from '@/lib/static-forms';
import type { z } from 'zod';

type ProjectValues = z.infer<typeof projectSubmissionSchema>;

export function ProjectSubmissionForm() {
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectValues>({
    resolver: zodResolver(projectSubmissionSchema),
    defaultValues: {
      name: '',
      summary: '',
      problemStatement: '',
      proposedSolution: '',
      techStack: '',
      developmentStatus: 'prototype',
      githubUrl: '',
      demoUrl: '',
      collaborationNeeds: '',
      submitterName: '',
      submitterEmail: '',
      consent: undefined,
      website_honeypot: '',
    },
  });

  async function onSubmit(values: ProjectValues) {
    if (values.website_honeypot) return;
    const res = await submitStaticForm('projects', {
      name: values.name,
      summary: values.summary,
      problem_statement: values.problemStatement,
      proposed_solution: values.proposedSolution,
      tech_stack: values.techStack.split(',').map((s) => s.trim()).filter(Boolean),
      development_status: values.developmentStatus,
      github_url: values.githubUrl,
      demo_url: values.demoUrl,
      collaboration_needs: values.collaborationNeeds,
      submitter_name: values.submitterName,
      submitter_email: values.submitterEmail,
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
              Project submission recorded ({result.referenceId})
            </h3>
            <p className="mt-1.5 text-sm text-[#adb2a4]">
              Your project details have been saved. In static mode, locally submitted projects also appear on your Project Showcase page.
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
          <label className="block text-xs font-medium text-[#f4f4ef]">Project Name *</label>
          <input {...register('name')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Development Status *</label>
          <select {...register('developmentStatus')} className="mt-1.5 w-full border border-[#414936] bg-black px-3.5 py-2.5 text-sm">
            <option value="idea">Idea / Exploring</option>
            <option value="prototype">Working Prototype</option>
            <option value="active">Active Development</option>
            <option value="open-source">Open-Source Release</option>
            <option value="paused">Paused / Seeking Maintainers</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">One-Line Summary *</label>
        <input {...register('summary')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        {errors.summary && <p className="mt-1 text-xs text-red-600">{errors.summary.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Problem Statement *</label>
        <textarea rows={3} {...register('problemStatement')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.problemStatement && <p className="mt-1 text-xs text-red-600">{errors.problemStatement.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Proposed Solution &amp; Architecture *</label>
        <textarea rows={3} {...register('proposedSolution')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
        {errors.proposedSolution && <p className="mt-1 text-xs text-red-600">{errors.proposedSolution.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Technology Stack (comma-separated) *</label>
        <input placeholder="Python, PyTorch, ESP32, MQTT, Next.js" {...register('techStack')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
        {errors.techStack && <p className="mt-1 text-xs text-red-600">{errors.techStack.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">GitHub Repository (optional)</label>
          <input type="url" placeholder="https://github.com/..." {...register('githubUrl')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2 text-xs" />
          {errors.githubUrl && <p className="mt-1 text-xs text-red-600">{errors.githubUrl.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Live Demo URL (optional)</label>
          <input type="url" placeholder="https://..." {...register('demoUrl')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2 text-xs" />
          {errors.demoUrl && <p className="mt-1 text-xs text-red-600">{errors.demoUrl.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#f4f4ef]">Collaboration Opportunities (optional)</label>
        <textarea rows={2} placeholder="Looking for embedded contributors, UI feedback, or evaluation datasets..." {...register('collaborationNeeds')} className="mt-1.5 w-full border border-[#414936] p-3 text-sm" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Your Name *</label>
          <input {...register('submitterName')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.submitterName && <p className="mt-1 text-xs text-red-600">{errors.submitterName.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-[#f4f4ef]">Your Email *</label>
          <input type="email" {...register('submitterEmail')} className="mt-1.5 w-full border border-[#414936] px-3.5 py-2.5 text-sm" />
          {errors.submitterEmail && <p className="mt-1 text-xs text-red-600">{errors.submitterEmail.message}</p>}
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#adb2a4]">
        <input type="checkbox" {...register('consent')} className="mt-0.5 h-4 w-4 accent-[#d8ff00]" />
        <span>I confirm this is my own or team&apos;s work and consent to HydBuilders reviewing it for the community showcase.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
        {isSubmitting ? 'Submitting...' : 'Submit Project'}
        <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
