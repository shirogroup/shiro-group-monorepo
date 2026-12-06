import React from 'react';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, webPageJsonLd } from '@/lib/seo';

const title = 'Case Studies | AI Development Portfolio - SHIRO Apps';
const description = 'Portfolio of AI-powered applications: InstantResumeAI, ResumeBlast.ai, CloudSourceHRM. Custom AI development case studies.';

export const metadata = pageMetadata({
  title,
  description,
  path: '/case-studies',
  keywords: 'AI case studies, custom AI development portfolio, AI applications, resume AI, HR automation',
});

export default function CaseStudiesPage() {
  const studies = [
    {
      title: 'InstantResumeAI',
      category: 'AI-Powered SaaS',
      description: 'AI resume builder helping job seekers create ATS-optimized resumes in minutes',
      challenge: 'Over 85% of resumes are filtered out by applicant tracking systems before a person sees them.',
      solution: 'AI resume enhancement against a job description, with suggestions for missing skills and keywords.',
      results: ['2,000+ resumes generated', '40% faster than manual creation', '85% ATS pass rate'],
      tech: ['Next.js', 'OpenAI GPT-4', 'Stripe', 'Supabase'],
      link: 'https://instantresumeai.com',
    },
    {
      title: 'ResumeBlast.ai',
      category: 'AI Recruiter Outreach',
      description: 'Sends your resume by email to verified recruiters. The free tier reaches 11 recruiters; campaigns use a 3-wave drip.',
      challenge: 'Send your resume directly to recruiters.',
      solution: 'AI-powered 3-wave email campaigns that send the resume directly to verified recruiters.',
      results: ['Free tier: 11 verified recruiters', 'Paid outreach reaches 250–500 recruiters', 'Start free, no credit card needed'],
      tech: ['3-wave email drip', 'Verified recruiter list'],
      link: 'https://resumeblast.ai',
    },
    {
      title: 'CloudSourceHRM',
      category: 'Staffing Platform',
      description: 'A staffing and recruitment platform for staffing companies, with outreach, contacts, and hotlists in one workspace.',
      challenge: 'Recruiters juggle job emails, vendor threads, and scattered contact lists.',
      solution: 'Email campaigns, candidate hotlists, and a contact database. Free to start; Standard is $95/mo.',
      results: ['Free plan, no credit card required', 'Standard plan at $95/mo', 'Email campaigns, hotlists, and contacts in one workspace'],
      tech: ['Email campaigns', 'Candidate hotlists', 'Contact database'],
      link: 'https://cloudsourcehrm.us',
    },
  ];

  return (
    <>
      <JsonLd data={webPageJsonLd({ title, description, path: '/case-studies' })} />
      <section className="bg-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">Case Studies</h1>
          <p className="text-xl text-gray-300">
            Real-world AI applications built by SHIRO Apps
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {studies.map((study, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-sm text-primary font-semibold mb-2">{study.category}</div>
                  <h2 className="text-3xl font-bold">{study.title}</h2>
                </div>
              </div>

              <p className="text-gray-600 mb-6">{study.description}</p>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div>
                  <h3 className="font-bold mb-2">Challenge</h3>
                  <p className="text-sm text-gray-600">{study.challenge}</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Solution</h3>
                  <p className="text-sm text-gray-600">{study.solution}</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Results</h3>
                  <ul className="space-y-1">
                    {study.results.map((result, j) => (
                      <li key={j} className="text-sm text-gray-600">• {result}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex gap-2">
                  {study.tech.map((tech, j) => (
                    <span key={j} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <a 
                  href={study.link} 
                  className="text-primary font-semibold hover:text-primary-dark transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Product →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to Build Your AI Product?</h2>
          <a 
            href="/contact" 
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold inline-block hover:bg-primary-dark transition"
          >
            Get Started
          </a>
        </div>
      </section>
    </>
  );
}
