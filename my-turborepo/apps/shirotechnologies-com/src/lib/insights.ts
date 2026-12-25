export type InsightSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type InsightArticle = {
  slug: string
  title: string
  date: string
  datePublished: string
  category: string
  summary: string
  description: string
  keywords: string[]
  sections: InsightSection[]
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'gartner-2025-agentic-ai-enterprise-apps',
    title: 'Gartner 2025: 40% of Enterprise Apps to Feature Agentic AI by 2026',
    date: 'December 2025',
    datePublished: '2025-12-01',
    category: 'Market Trends',
    summary:
      'Gartner predicts explosive growth in task-specific AI agents, rising from <5% in 2025 to 40% by end of 2026.',
    description:
      'Gartner predicts that 40% of enterprise applications will feature task-specific agentic AI by the end of 2026, up from less than 5% in 2025. What that shift means for enterprise software teams.',
    keywords: [
      'Gartner 2025',
      'agentic AI',
      'enterprise applications',
      'task-specific AI agents',
      'AI transformation 2026',
    ],
    sections: [
      {
        heading: 'The prediction in brief',
        paragraphs: [
          'Gartner predicts explosive growth in task-specific AI agents. The share of enterprise applications that feature agentic AI is expected to rise from less than 5% in 2025 to 40% by the end of 2026.',
          'That is a short window. Organizations that treat agentic AI as a 2027 or 2028 experiment will be planning against a market that has already moved. The useful question is which applications should gain task-specific agents first, and how those agents will sit next to existing RPA, IPA, and generative AI work.',
        ],
      },
      {
        heading: 'What “task-specific agentic AI” means in practice',
        paragraphs: [
          'Task-specific agents are built to complete a defined job: gather inputs, decide the next step, call the right tools, and finish the work with a human able to review exceptions. They are narrower than a general assistant and more autonomous than a scripted bot.',
          'On SHIRO’s ATx – AI Transformation path, this sits above rule-based RPA and intelligent process automation. RPA repeats structured steps. IPA adds document understanding and decision support. Agentic systems plan, execute multi-step work, orchestrate tools, and correct course when a step fails.',
        ],
        bullets: [
          'Autonomous planning across a defined business task',
          'Multi-step execution instead of a single scripted click-path',
          'Tool orchestration across the systems the task already uses',
          'Self-correction and exception handling with a human review path',
        ],
      },
      {
        heading: 'Why the 2025-to-2026 jump matters',
        paragraphs: [
          'A move from less than 5% to 40% of enterprise applications is not a feature toggle. It changes how software is specified, tested, secured, and operated. Applications will be expected to act, not only to display records and wait for a person to click.',
          'Teams that start now can pick a small set of high-volume tasks, put agents on those tasks, and learn the operating model before agentic features become a default expectation in packaged enterprise software. Teams that wait will inherit vendor roadmaps instead of setting their own.',
        ],
      },
      {
        heading: 'How SHIRO approaches the shift',
        paragraphs: [
          'SHIRO Technologies treats this Gartner window as a planning input for ATx – AI Transformation. The work starts with an AI readiness assessment, then workflow design, custom agent development, and multiagent orchestration where a single agent is not enough.',
          'The goal is practical: put task-specific agents on processes that already consume staff time, keep humans on exceptions and judgment, and leave a path from today’s automation estate to the 2026 application landscape Gartner describes.',
        ],
      },
    ],
  },
  {
    slug: 'vertical-ai-saas-revenue-multiples',
    title: 'Why Vertical AI SaaS Commands 8-12x Revenue Multiples',
    date: 'December 2025',
    datePublished: '2025-12-01',
    category: 'Valuation',
    summary:
      'Industry-specific AI platforms achieving premium valuations through defensible moats and high switching costs.',
    description:
      'Industry-specific AI platforms can command 8-12x revenue multiples when they combine vertical workflow depth, defensible moats, and high switching costs.',
    keywords: [
      'vertical AI SaaS',
      'revenue multiples',
      'SaaS valuation',
      'switching costs',
      'AI SaaS portfolio',
    ],
    sections: [
      {
        heading: 'The multiple is a statement about durability',
        paragraphs: [
          'Vertical AI SaaS is valued differently from a horizontal tool that can be swapped at the next renewal. Industry-specific AI platforms can command 8-12x revenue multiples when buyers believe the product is hard to replace and the revenue can keep compounding inside one workflow.',
          'The premium is not a slogan. It is the market’s shorthand for defensible moats and high switching costs: data that accumulates in the product, process knowledge that is expensive to rebuild, and daily use that makes a rip-and-replace project unattractive.',
        ],
      },
      {
        heading: 'What creates the moat',
        paragraphs: [
          'A vertical product wins when it is built around one industry’s records, roles, and exceptions. Horizontal AI can draft text. A vertical system has to post a job, score a candidate, route a compliance record, or finish a recruiting step the way that industry actually works.',
          'Switching costs rise when the product becomes the system of record for that work. Historical decisions, templates, supplier relationships, and audit trails live in the platform. Leaving means exporting more than a CSV; it means retraining the team and reconstructing the process.',
        ],
        bullets: [
          'Workflow depth in one vertical, not a thin wrapper around a general model',
          'Proprietary operating data that improves with use',
          'Integrations and documents that sit inside the customer’s daily process',
          'Switching costs that make a cheaper lookalike expensive to adopt',
        ],
      },
      {
        heading: 'Why AI changes the valuation conversation',
        paragraphs: [
          'AI raises the ceiling when it reduces the labor inside the vertical workflow, not when it is a chat box on top of a generic database. Buyers pay for software that finishes work: sourcing, matching, document handling, outreach, and exception routing.',
          'The same AI also raises the bar. A vertical product that cannot show retention, expansion, and a clear reason customers stay will not hold an 8-12x conversation. The multiple follows evidence that the product is embedded, not evidence that a model was added to the marketing page.',
        ],
      },
      {
        heading: 'How this shows up in SHIRO’s portfolio',
        paragraphs: [
          'SHIRO Technologies builds vertical AI SaaS products across workforce intelligence, career tools, and professional education. Each product is aimed at a specific, high-value problem rather than a general productivity suite.',
          'The company model pairs that portfolio with services revenue so product work can continue without treating every release as a fundraising event. The valuation thesis is the same one this article describes: industry-specific platforms, defensible moats, and switching costs that come from doing the work inside the product.',
        ],
      },
    ],
  },
  {
    slug: 'rpa-vs-ipa-process-automation',
    title: 'RPA vs IPA: Understanding the Evolution of Process Automation',
    date: 'November 2025',
    datePublished: '2025-11-01',
    category: 'Technology',
    summary:
      'From rule-based RPA to intelligent process automation with AI-powered decision making and document processing.',
    description:
      'RPA automates structured, rule-based work. IPA adds AI-powered decision making and document processing. How the two fit together on the path to agentic systems.',
    keywords: [
      'RPA',
      'IPA',
      'intelligent process automation',
      'robotic process automation',
      'document processing',
    ],
    sections: [
      {
        heading: 'Two layers of the same automation stack',
        paragraphs: [
          'Robotic process automation (RPA) and intelligent process automation (IPA) are often sold as competing labels. They are better understood as successive layers. RPA repeats structured steps a person already performs in a known system. IPA keeps that execution layer and adds AI-powered decision making and document processing so the process can handle variation.',
          'Most enterprises still have both kinds of work. Invoice posting, report generation, and data entry between stable screens are RPA problems. Unstructured packets, mixed document types, and cases that need a judgment call are IPA problems. Treating every process as if it were one or the other is how automation programs stall.',
        ],
      },
      {
        heading: 'What RPA does well',
        paragraphs: [
          'RPA is the foundation. A bot follows rules, moves data, and completes repetitive tasks across existing applications, including legacy systems that have no modern API. The work is predictable, the audit trail is straightforward, and the implementation risk is lower than a full AI program.',
          'SHIRO delivers this class of work on the UiPath platform: robotic process automation, workflow automation, and legacy system integration. Typical RPA candidates include data entry, invoice processing, and report generation.',
        ],
        bullets: [
          'Rule-based automation of repetitive, structured tasks',
          'Stable screens, known fields, and low exception rates',
          'Legacy system integration without rewriting the core application',
          'A foundation that later AI and agent work can sit on',
        ],
      },
      {
        heading: 'Where IPA extends the process',
        paragraphs: [
          'IPA starts where rules run out. Intelligent document processing reads invoices, forms, and correspondence that do not arrive in a single template. Decision support uses that extracted data to route, flag, or complete the next step instead of parking every exception in a human queue.',
          'The evolution is practical. RPA still clicks and types. IPA decides what should be clicked and typed when the input is messy. Together they cover a larger share of an operations process than either layer alone.',
        ],
      },
      {
        heading: 'What comes after IPA',
        paragraphs: [
          'IPA is not the end of the path. Generative AI adds drafting, summarization, and knowledge work. Agentic systems go further: they plan a multi-step task, call tools, and keep going until the task is done or a person must intervene.',
          'SHIRO’s ATx – AI Transformation work treats RPA and IPA as the operating base. Organizations that skip that base and jump straight to agents often discover that the underlying process was never stable enough to automate. The sequence still matters: structure the work, add intelligence to documents and decisions, then give agents room to run.',
        ],
      },
    ],
  },
  {
    slug: 'services-to-saas-founders-playbook',
    title: "The Services-to-SaaS Transition: A Founder's Playbook",
    date: 'November 2025',
    datePublished: '2025-11-01',
    category: 'Strategy',
    summary:
      'How strategic services revenue funds SaaS innovation without dilution, with real metrics and timelines.',
    description:
      'A founder playbook for using services revenue to fund SaaS products without dilution, including SHIRO’s published timeline from a services baseline to a SaaS-weighted mix.',
    keywords: [
      'services to SaaS',
      'founder playbook',
      'SaaS without dilution',
      'services revenue',
      'SaaS portfolio',
    ],
    sections: [
      {
        heading: 'Why the transition exists',
        paragraphs: [
          'A services firm sells time. A SaaS company sells a product that can be delivered again without hiring in lockstep with revenue. The founder problem is cash: product work needs a runway, and equity is an expensive way to buy that runway if the services engine already produces predictable revenue.',
          'The services-to-SaaS transition uses strategic services revenue to fund SaaS innovation without dilution. Services stay the cash engine. Product work is sequenced against that engine instead of against the next financing round.',
        ],
      },
      {
        heading: 'The operating rules',
        paragraphs: [
          'The playbook only works if services and product are managed as one system. Services cannot be treated as a distraction, and product cannot be treated as a side project that gets leftover hours.',
        ],
        bullets: [
          'Keep a services baseline that covers delivery cost and a defined product budget',
          'Choose product bets that reuse domain knowledge the services team already has',
          'Ship narrow vertical products rather than a horizontal platform with no owner',
          'Measure mix: services cash, SaaS recurring revenue, and the share of revenue that is product',
          'Avoid dilution while the services engine can still fund the next product milestone',
        ],
      },
      {
        heading: 'Metrics and timelines SHIRO already publishes',
        paragraphs: [
          'SHIRO Technologies has operated as a services company since 2001. The current strategic framework, published on the About page, is a concrete version of this playbook rather than a generic maturity model.',
          'The published sequence is: 2026 as a foundation year, with 3-4 agentic SaaS MVPs alongside a $500K+ services ARR baseline; 2027 for traction, with SaaS scaled to $2M ARR and services to $1.5M, reaching a 60%+ SaaS revenue mix; 2028 for SaaS reaching $5M ARR at 70% of revenue; and 2029-2031 for exit readiness at $25M+ SaaS ARR, an 85%+ revenue mix, and a $150M-$200M valuation target.',
          'Those figures are SHIRO’s own planning targets. They are useful because they force a mix conversation. A founder who cannot say what share of next year’s revenue should be product is not running a transition; they are running two unconnected businesses.',
        ],
      },
      {
        heading: 'What founders should watch',
        paragraphs: [
          'The failure mode is using services cash to subsidize a product that never finds a buyer, or starving services so badly that the funding engine breaks. The other failure mode is raising capital too early and giving up ownership before the product mix has earned a SaaS multiple.',
          'The playbook is slower than a venture-funded sprint and more durable when the services work is real. Fund the product from delivery, keep the vertical focus, and let the revenue mix — not a pitch deck — show that the company has crossed from services to SaaS.',
        ],
      },
    ],
  },
  {
    slug: 'offshore-development-2026',
    title: 'Offshore Development in 2026: Beyond Cost Arbitrage',
    date: 'October 2025',
    datePublished: '2025-10-01',
    category: 'Global Delivery',
    summary:
      'Follow-the-sun development, specialized talent pools, and the evolving value proposition of offshore partnerships.',
    description:
      'Offshore development in 2026 is a delivery model: follow-the-sun coverage, specialized talent, and 50-70% cost savings versus US/EU rates, not a race to the lowest hourly rate.',
    keywords: [
      'offshore development 2026',
      'follow-the-sun',
      'nearshore development',
      'global delivery',
      'India offshore',
    ],
    sections: [
      {
        heading: 'Cost is still real. It is no longer the whole offer.',
        paragraphs: [
          'Offshore development still delivers 50-70% cost savings versus US/EU rates. That gap remains part of the value proposition. In 2026 it is no longer a sufficient explanation of why a company should run a global delivery model.',
          'Buyers now ask for coverage, specialized talent, and a partnership that can carry product work, QA, and support — not only a cheaper bench for overflow tickets. The offshore conversation has moved from cost arbitrage to operating design.',
        ],
      },
      {
        heading: 'Follow-the-sun as a delivery system',
        paragraphs: [
          'SHIRO’s global presence spans the United States, Canada, and India. Americas hours cover client meetings, strategic planning, product management, and delivery oversight. India overlap hours cover handoffs, code reviews, stand-ups, and issue resolution. India business hours cover active development, testing, support, and documentation.',
          'The combined window is 16+ hours of development coverage. That is the practical meaning of follow-the-sun: work continues after the US day ends, and the next morning starts with progress rather than a cold restart.',
        ],
        bullets: [
          'US headquarters for strategy, product, and client relationships',
          'Canada nearshore teams for development, QA automation, and time-zone overlap',
          'India offshore engineering, AI/ML development, and 24/7 support',
          'A 16+ hour development window instead of a single-region day',
        ],
      },
      {
        heading: 'Specialized talent, not a generic pool',
        paragraphs: [
          'The 2026 offshore partnership is organized around skills the work actually needs: AI/ML development, QA automation, compliance, product delivery, and support. A generalist staffing pitch does not match how agentic products and enterprise automation are built.',
          'SHIRO’s India center, operating since 2008 in Mysuru, is the offshore engineering hub. Canada provides nearshore capacity. The US team holds product and client accountability. The value is the combination, not a single low-cost location.',
        ],
      },
      {
        heading: 'What a serious offshore partnership looks like now',
        paragraphs: [
          'A 2026 engagement should spell out who owns architecture, who owns the overnight build, how handoffs work, and how quality is reviewed across time zones. Dedicated teams and project-based work can both fit, as long as the operating model is explicit.',
          'Cost savings remain part of the math. The larger point is capacity: specialized talent, follow-the-sun coverage, and a delivery partnership that can keep a product moving when a single-region team has gone home.',
        ],
      },
    ],
  },
  {
    slug: 'multiagent-ai-systems-enterprise-automation',
    title: 'Multiagent AI Systems: The Next Frontier in Enterprise Automation',
    date: 'October 2025',
    datePublished: '2025-10-01',
    category: 'Technology',
    summary:
      'Coordinating multiple specialized AI agents to handle complex, multi-step business processes autonomously.',
    description:
      'Multiagent AI systems coordinate specialized agents so complex, multi-step business processes can run with less hand-holding. How they extend RPA, IPA, and single-agent automation.',
    keywords: [
      'multiagent AI systems',
      'enterprise automation',
      'AI agents',
      'agent orchestration',
      'ATx AI transformation',
    ],
    sections: [
      {
        heading: 'One agent is rarely the whole process',
        paragraphs: [
          'A single AI agent can own a bounded task. Enterprise processes are rarely bounded that way. An order, a hire, a claim, or a compliance review crosses systems, roles, and exception paths. Multiagent AI systems coordinate multiple specialized agents so that complex, multi-step business processes can run with less constant human steering.',
          'Each agent is built for a job: retrieve records, read a document, draft a response, check a rule, or update a system of record. The orchestration layer decides which agent acts, in what order, and when a person must take over.',
        ],
      },
      {
        heading: 'How this differs from earlier automation',
        paragraphs: [
          'RPA follows a script. IPA adds document intelligence and decision support. A single agent can plan and execute one task with tools. A multiagent system is the next step when the process needs several of those capabilities at once, with handoffs between them.',
          'The design problem is coordination. Agents need a shared view of the case, a clear owner for each step, and a way to stop when confidence is low. Without that, a collection of agents is just a faster way to create conflicting updates.',
        ],
        bullets: [
          'Specialized agents instead of one general assistant for every step',
          'Orchestration of tools, data, and handoffs across the process',
          'Exception paths that return work to a person with context intact',
          'An audit trail of which agent acted and why',
        ],
      },
      {
        heading: 'Where multiagent systems earn their keep',
        paragraphs: [
          'The fit is strongest on processes that already have volume, multiple systems, and a mix of structured and unstructured inputs. Recruiting operations, document-heavy back office work, and support queues that bounce between teams are typical candidates.',
          'The wrong first project is a vague “automate the department” mandate. The right first project is one process with a known start, a known finish, and a short list of systems. Agents can then be added as the process map requires them.',
        ],
      },
      {
        heading: 'How SHIRO implements the pattern',
        paragraphs: [
          'Multiagent orchestration is part of SHIRO ATx – AI Transformation, alongside readiness assessment, workflow design, and custom agent development. The work sits on top of existing RPA and IPA investments rather than requiring those investments to be thrown away.',
          'Gartner’s prediction that 40% of enterprise applications will feature task-specific agentic AI by the end of 2026 is the market backdrop. Multiagent systems are how those task-specific agents become an operating process instead of a set of isolated demos.',
        ],
      },
    ],
  },
]

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug)
}

export function getInsightPath(slug: string): string {
  return `/insights/${slug}`
}
