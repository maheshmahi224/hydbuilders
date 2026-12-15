import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (val) => val === '' || /^https?:\/\/.+/.test(val),
    'Enter a valid URL starting with http:// or https://'
  );

export const newsletterSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  consent: z.literal(true, {
    message: 'Please confirm your consent to receive HydBuilders updates',
  }),
  source: z.string().trim(),
  website_honeypot: z.string().max(0),
});

export const membershipSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(120),
  email: z.string().trim().email('Enter a valid email address'),
  city: z.string().trim().min(2, 'Enter your city').max(100),
  organisation: z.string().trim().min(2, 'Enter your college or organisation').max(150),
  statusType: z.enum(['student', 'developer', 'engineer', 'founder', 'researcher', 'mentor', 'enthusiast']),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced', 'principal']),
  interests: z.array(z.string()).min(1, 'Select at least one technology interest'),
  linkedinUrl: optionalUrl,
  githubUrl: optionalUrl,
  websiteUrl: optionalUrl,
  buildingGoal: z.string().trim().min(15, 'Share at least a short sentence about what you want to build').max(1500),
  contributionGoal: z.string().trim().min(10, 'Share how you would like to participate or contribute').max(1500),
  communicationConsent: z.literal(true, {
    message: 'Communication consent is required to process your application',
  }),
  website_honeypot: z.string().max(0),
});

export const partnershipEnquirySchema = z.object({
  organisationName: z.string().trim().min(2, 'Enter your organisation name').max(150),
  contactName: z.string().trim().min(2, 'Enter your full name').max(120),
  contactEmail: z.string().trim().email('Enter a valid work email address'),
  roleTitle: z.string().trim().max(120),
  websiteUrl: optionalUrl,
  partnershipTypes: z.array(z.string()).min(1, 'Select at least one partnership area'),
  objectives: z.string().trim().min(20, 'Describe your partnership objectives').max(2000),
  timeline: z.string().trim().max(200),
  notes: z.string().trim().max(2000),
  consent: z.literal(true, {
    message: 'Please confirm consent so our team can respond to your enquiry',
  }),
  website_honeypot: z.string().max(0),
});

export const projectSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Enter a project name').max(120),
  summary: z.string().trim().min(20, 'Provide a concise summary (at least 20 characters)').max(500),
  problemStatement: z.string().trim().min(20, 'Describe the problem being explored').max(2000),
  proposedSolution: z.string().trim().min(20, 'Describe your approach or architecture').max(2000),
  techStack: z.string().trim().min(2, 'List the key technologies used').max(300),
  developmentStatus: z.enum(['idea', 'prototype', 'active', 'paused', 'open-source']),
  githubUrl: optionalUrl,
  demoUrl: optionalUrl,
  collaborationNeeds: z.string().trim().max(1000),
  submitterName: z.string().trim().min(2, 'Enter your name').max(120),
  submitterEmail: z.string().trim().email('Enter a valid email address'),
  consent: z.literal(true, {
    message: 'Confirm permission to review and list this submission',
  }),
  website_honeypot: z.string().max(0),
});

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your name').max(120),
  email: z.string().trim().email('Enter a valid email address'),
  category: z.string().trim().min(2),
  subject: z.string().trim().min(3, 'Enter a subject').max(180),
  message: z.string().trim().min(15, 'Enter your message (at least 15 characters)').max(3000),
  consent: z.literal(true, {
    message: 'Please confirm consent to respond to your message',
  }),
  website_honeypot: z.string().max(0),
});

export const volunteerSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(120),
  email: z.string().trim().email('Enter a valid email address'),
  city: z.string().trim().min(2, 'Enter your city').max(100),
  areasOfInterest: z.array(z.string()).min(1, 'Select at least one area'),
  availability: z.string().trim().min(3, 'Describe your general availability').max(300),
  experience: z.string().trim().min(10, 'Share relevant background or motivation').max(1500),
  linkedinUrl: optionalUrl,
  consent: z.literal(true, {
    message: 'Please confirm consent to process your volunteer application',
  }),
  website_honeypot: z.string().max(0),
});

export const speakerSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(120),
  email: z.string().trim().email('Enter a valid email address'),
  organisation: z.string().trim().max(150),
  roleTitle: z.string().trim().max(120),
  sessionTitle: z.string().trim().min(5, 'Enter a proposed session title').max(180),
  format: z.enum(['tech-talk', 'workshop', 'panel', 'bootcamp', 'demo']),
  technologyTrack: z.string().trim().min(2, 'Select a technology track'),
  abstract: z.string().trim().min(30, 'Provide a session abstract (at least 30 characters)').max(2500),
  keyTakeaways: z.string().trim().min(15, 'List key takeaways for attendees').max(1200),
  linkedinUrl: optionalUrl,
  githubUrl: optionalUrl,
  consent: z.literal(true, {
    message: 'Please confirm consent to review your speaker proposal',
  }),
  website_honeypot: z.string().max(0),
});
