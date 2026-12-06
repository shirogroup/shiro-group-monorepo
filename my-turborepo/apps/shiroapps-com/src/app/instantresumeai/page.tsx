import Link from 'next/link'
import B2BFooterCTA from '@/components/B2BFooterCTA'
import JsonLd from '@/components/JsonLd'
import { appPageJsonLd, pageMetadata } from '@/lib/seo'

const title = 'InstantResumeAI - AI-Powered Resume Builder & Enhancement Tool'
const description = 'Upload your resume, add a job description, and get an AI-enhanced, ATS-optimized resume back in minutes.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/instantresumeai',
  keywords: 'AI resume builder, resume enhancement, ATS optimization, InstantResumeAI',
})

const PLANS = [
  {
    name: 'Freemium',
    price: '$0',
    period: '',
    description: 'Perfect for getting started and trying out the basics.',
    features: ['Max Enhancements: 10 / month', 'Resume Preview: No', 'Resume Download: Yes'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Starter',
    price: '$12',
    period: '/month',
    description: 'For job seekers applying to multiple roles.',
    features: ['Max Enhancements: 30 / month', 'Enable Preview: Yes', 'Resume Download: Yes', 'Limited ATS: Yes'],
    cta: 'Choose Starter',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$24',
    period: '/month',
    description: 'For power users and professionals.',
    features: ['Max Enhancements: 100 / month', 'Enable Preview: Yes', 'Full ATS: Yes', 'Resume Match: Yes'],
    cta: 'Choose Pro',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Contact Us',
    period: '',
    description: 'Custom solutions for teams and businesses.',
    features: ['Max Enhancements: Custom', 'Features: Customised', 'Dedicated Support: Yes', 'Team Management: Yes'],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export default function InstantResumeAIPage() {
  return (
    <>
    <JsonLd
      data={appPageJsonLd({
        title,
        description,
        path: '/instantresumeai',
        name: 'InstantResumeAI',
        applicationCategory: 'AI Resume Builder',
        applicationUrl: 'https://instantresumeai.com',
        offers: [
          { name: 'Freemium', price: '0', description: 'Perfect for getting started and trying out the basics.' },
          { name: 'Starter', price: '12', description: 'For job seekers applying to multiple roles. Billed monthly.' },
          { name: 'Pro', price: '24', description: 'For power users and professionals. Billed monthly.' },
        ],
      })}
    />
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                📄 AI Resume Builder
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Create ATS-Optimized Resumes <span className="gradient-text">in Minutes</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Stop struggling with formatting. Let AI write your perfect resume that passes Applicant Tracking Systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://instantresumeai.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg text-white px-8 py-4 rounded-lg font-semibold text-center hover:opacity-90 transition-opacity"
                >
                  Start Building Free →
                </a>
                <Link 
                  href="#features"
                  className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-center hover:bg-primary/5 transition-colors"
                >
                  See Features
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <p className="text-gray-400">Resume Builder Screenshot</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-red-900 mb-3">❌ The Problem</h3>
              <p className="text-red-700">
                Over 85% of resumes are filtered out by Applicant Tracking Systems before they ever reach human eyes.
              </p>
            </div>
            <div className="bg-gray-50 border-l-4 border-secondary p-6 rounded-lg">
              <h3 className="text-xl font-bold text-secondary mb-3">✓ Our Solution</h3>
              <p className="text-gray-700">
                InstantResumeAI optimizes every section for ATS compatibility while maintaining professional formatting that impresses hiring managers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to land your dream job</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Generation</h3>
              <p className="text-gray-600">
                Smart suggestions based on your job description. Our AI writes compelling bullet points that highlight your achievements.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">ATS Optimization</h3>
              <p className="text-gray-600">
                Compare your resume with a job description and get suggestions for missing skills and keywords.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">DOCX Resume Files</h3>
              <p className="text-gray-600">
                Upload a DOC or DOCX resume (DOCX files only, max 10MB) and download the optimized resume as a DOCX file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Get job-ready in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Enter Your Info</h3>
              <p className="text-gray-600">Upload your LinkedIn profile or fill out a simple form with your experience.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Writes Your Resume</h3>
              <p className="text-gray-600">Our intelligent system generates compelling content optimized for your target role.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Download & Apply</h3>
              <p className="text-gray-600">Download your optimized resume as a DOCX file.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing — names, prices, and feature labels copied from instantresumeai.com */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple Pricing</h2>
            <p className="text-xl text-gray-600">Transparent pricing. No hidden fees. Cancel anytime.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-xl p-8 border-2 relative ${
                  plan.highlighted ? 'shadow-2xl border-primary' : 'shadow-lg border-gray-200'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">Most Popular</span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                <div className="text-4xl font-bold text-gray-900 mb-6">
                  {plan.price}
                  {plan.period && <span className="text-lg text-gray-600">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start text-gray-700 text-sm">
                      <svg className="w-5 h-5 text-primary mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://instantresumeai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center px-6 py-3 rounded-lg font-semibold ${
                    plan.highlighted
                      ? 'gradient-bg text-white hover:opacity-90 transition-opacity'
                      : 'border-2 border-primary text-primary hover:bg-primary/5 transition-colors'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Does InstantResumeAI work with ATS systems?</h3>
              <p className="text-gray-600">
                Yes. InstantResumeAI is an ATS-friendly resume optimizer. Upload your resume and a job description, and it suggests missing skills and keywords.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Can I edit the AI-generated resume?</h3>
              <p className="text-gray-600">
                Absolutely. Our editor gives you full control to customize every section, add or remove content, and adjust formatting to match your style.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">What file formats are supported?</h3>
              <p className="text-gray-600">
                Upload a DOC or DOCX resume. Download the optimized resume as a DOCX file.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How long does it take to create a resume?</h3>
              <p className="text-gray-600">
                Most users complete their resume in minutes. The AI does the heavy lifting, you just review and refine.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Can I cancel my subscription anytime?</h3>
              <p className="text-gray-600">
                Yes, you can cancel anytime with no penalties. You'll retain access until the end of your billing period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Land Your Dream Job?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of job seekers who've created winning resumes with InstantResumeAI.
          </p>
          <a 
            href="https://instantresumeai.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Create Your Resume Now - 100% Free to Start →
          </a>
        </div>
      </section>

      {/* B2B Footer CTA */}
      <B2BFooterCTA 
        product="InstantResumeAI"
        timeline="6 weeks"
        budget="under $10K"
      />
    </div>
    </>
  )
}
