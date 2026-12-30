/**
 * SYSmoAI engagement catalogue — premium English site (2026-12).
 *
 * Source drafts: Drive BP03 / SYS-COM-03 offer catalog, O03-C07 (Workflow
 * Assessment copy), O04-C07 (One-Workflow Build Sprint copy), O05-C01
 * (Advisory Retainer card). The owner approved two prices on 2026-12-30: the
 * standard Build Sprint and the on-site team training session. No other price
 * is approved: everything else is quoted as a fixed scope in a written proposal.
 *
 * Claim rules (U01 charter + BP03 §C): no guaranteed ROI, revenue, time saved
 * or rankings; no 24/7; no unlimited work; no client names or results without
 * written consent; human approval before anything customer-facing is sent.
 */

import { BUILD_SPRINT_PRICE, TEAM_TRAINING_PRICE } from './prices';

export interface Offer {
  slug: string;
  number: string;
  name: string;
  short: string;
  headline: string;
  summary: string;
  forWhom: string[];
  outcomes: string[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  notIncluded: string[];
  timeline: string;
  commercial: string;
  /** What to send with a first message. Shown as a "How to start" block when present. */
  enquiry?: string[];
  /** Price, size, time and place, shown as an "At a glance" block under the page heading when present. */
  facts?: { label: string; value: string }[];
  faq: { q: string; a: string }[];
}

export const OFFERS: Offer[] = [
  {
    slug: 'ai-workflow-assessment',
    number: '01',
    name: 'AI Workflow Assessment',
    short: 'Find the real bottleneck before you spend on automation.',
    headline: 'Before you automate, find the actual bottleneck.',
    summary:
      'A fixed-scope diagnostic of the workflows that cost you the most time, money or risk. We map how the work really happens, compare every option — including buying nothing — and hand you a written decision you can act on with us or without us.',
    forWhom: [
      'Leadership teams under pressure to "do something with AI" who want a grounded plan first',
      'Operations leaders with a costly, repetitive process and no clear owner for fixing it',
      'Companies that tried AI tools and saw little change in how work actually gets done',
    ],
    outcomes: [
      'A clear view of where AI helps, where simpler fixes win, and where nothing should change',
      'A ranked shortlist of opportunities with effort, cost categories and risk for each',
      'A recommended first build with a written acceptance test, ready to scope',
    ],
    deliverables: [
      'Current-state map of each workflow in scope: steps, people, tools, hand-offs and failure points',
      'Options comparison per workflow: process change, off-the-shelf tool, custom build, or no change',
      'Data, security and privacy notes for each option',
      'Indicative cost categories for build and running (your tools, APIs, hosting, support)',
      'A written decision report and a 60-minute walkthrough with your team',
    ],
    process: [
      { step: 'Scoping call', detail: 'We agree which workflows are in scope and who we need to speak with.' },
      { step: 'Interviews and walkthroughs', detail: 'We watch the work being done and collect real examples, not just the process document.' },
      { step: 'Analysis', detail: 'We test options against your constraints: data, budget, team skills and risk appetite.' },
      { step: 'Decision report', detail: 'You receive the written report and we walk through it together.' },
    ],
    notIncluded: [
      'Building or configuring any system (that is a Build Sprint)',
      'Promises of savings or revenue — we show the evidence and the trade-offs, you decide',
    ],
    timeline: 'Usually one to three weeks, depending on how many workflows and people are involved.',
    commercial: 'Fixed fee, agreed in writing before we start.',
    faq: [
      {
        q: 'What if the answer is "do not use AI here"?',
        a: 'Then that is the recommendation. A process change or an existing tool is often the better answer, and the report will say so.',
      },
      {
        q: 'Do we have to build with you afterwards?',
        a: 'No. The report is written so that your own team or another provider can act on it.',
      },
    ],
  },
  {
    slug: 'build-sprint',
    number: '02',
    name: 'Build Sprint',
    short: 'One workflow, built properly, tested and handed over.',
    headline: 'One repeated task, automated and tested, for a fixed price.',
    summary:
      'AI workflow automation for businesses in Bangladesh and teams elsewhere. We take one task your team repeats every week and build a workflow that does the preparation, inside the tools you already use. AI drafts, a person approves, and nothing goes out on its own. Scope and the acceptance test are fixed in writing before any build work begins.',
    forWhom: [
      'Teams that do the same task by hand every week, such as a weekly report, an order or enquiry log, or first drafts of quotations',
      'Businesses where that task takes at least three hours a week and someone can own the result',
      'Companies that completed an assessment and want the first build done right',
    ],
    outcomes: [
      'One working workflow in your own accounts, tested on five of your real examples',
      'A person approves every draft before it reaches a customer',
      'Your team knows how to run it, with a recorded walkthrough to go back to',
    ],
    deliverables: [
      'A written acceptance test, agreed before build',
      'One workflow with up to two connected tools, built in your accounts',
      'A test record showing the result on five of your real examples',
      'Written instructions and a recorded walkthrough',
      'A one-hour live handover call',
      'Fixes for faults in the agreed workflow for 14 days after handover',
      'One round of revisions within the agreed scope',
    ],
    process: [
      { step: 'Agree the task', detail: 'You show us how it is done today. We write down the scope and what "working" means.' },
      { step: 'Build', detail: 'We build in your accounts and show progress on your real cases, not demos.' },
      { step: 'Test', detail: 'We run five of your real examples with you and fix what fails.' },
      { step: 'Handover', detail: 'Live call, instructions and recording. Every account and credential stays yours.' },
    ],
    notIncluded: [
      'Replies sent to customers without a person approving them',
      'WhatsApp Business API set-up, payment handling, a new website or cleaning up old data: each is scoped and quoted separately',
      'Third-party subscription, API and hosting costs, which are billed to you directly',
      'Anything beyond the agreed workflow, which is quoted in writing before it starts',
    ],
    timeline:
      'About 10 working days for one standard workflow, counted from signed scope and access to your accounts. Larger builds usually take two to six weeks.',
    // Approved by the owner 2026-12-30. Shown on the service page and in the /pricing table.
    commercial: `${BUILD_SPRINT_PRICE} for one standard workflow, as described on the Build Sprint page. Larger builds are quoted in the proposal.`,
    facts: [
      { label: 'Price', value: `${BUILD_SPRINT_PRICE} for one standard workflow` },
      { label: 'Time', value: 'About 10 working days from signed scope and account access' },
      { label: 'Scope', value: 'One workflow, up to two connected tools, in your own accounts' },
      { label: 'Testing', value: 'Five of your real examples, then 14 days of fault fixes' },
    ],
    enquiry: [
      'The task you want off your hands, in one or two sentences',
      'How often it is done, and roughly how long it takes each time',
      'The tools it touches today, such as email, spreadsheets or a CRM',
      'One example with names, numbers and other private details removed',
    ],
    faq: [
      {
        q: 'How much does it cost to automate one workflow?',
        a: `${BUILD_SPRINT_PRICE} for one standard workflow: up to two connected tools, a test on five of your real examples, a handover call and 14 days of fault fixes. Tool subscriptions, API use and hosting are billed to you directly. Larger builds are quoted in writing.`,
      },
      {
        q: 'Which tasks suit a Build Sprint?',
        a: 'Tasks with a clear start and finish that repeat often: preparing a report, sorting enquiries into a list, drafting a quotation from your own template. If your task is not worth automating, we will say so.',
      },
      {
        q: 'Which tools do you build with?',
        a: 'Whatever fits your stack and team: workflow platforms such as n8n or Make, the major model providers, and your existing CRM, helpdesk, documents and spreadsheets. We prefer tools your team can maintain.',
      },
      {
        q: 'What if we want to change the scope halfway?',
        a: 'We pause, write down the change and quote it. You decide before any extra work starts.',
      },
      {
        q: 'Who owns the result?',
        a: 'You do. Everything is built in your accounts, and every credential, prompt and configuration is handed over.',
      },
    ],
  },
  {
    slug: 'ai-systems-and-agents',
    number: '03',
    name: 'AI Systems & Agents',
    short: 'Custom agents and connected systems for complex operations.',
    headline: 'Custom AI systems, designed for the way your business runs.',
    summary:
      'For work that spans several teams, systems or data sources: AI agents that triage, draft, retrieve and route work; assistants that answer from your own documents; and integrations that connect your CRM, helpdesk, data and messaging. Engineered with evaluation, logging and human control from day one.',
    forWhom: [
      'Organisations with high-volume, multi-step operations across several systems',
      'Teams that need answers grounded in their own documents and data',
      'Companies that need an AI capability inside an existing product or platform',
    ],
    outcomes: [
      'Agents and assistants that act within clearly defined permissions',
      'Every important action logged and reviewable; people approve what matters',
      'A system your engineers can extend, with documentation and tests',
    ],
    deliverables: [
      'Architecture and data-flow design, including security and privacy review points',
      'Agents, retrieval over your documents, and integrations with your systems',
      'Evaluation set and test results for accuracy and failure cases',
      'Monitoring, logging and approval steps for sensitive actions',
      'Technical documentation and handover to your team',
    ],
    process: [
      { step: 'Discovery', detail: 'Systems, data, users and risks — usually through an AI Workflow Assessment.' },
      { step: 'Architecture', detail: 'A written design and phased plan, priced phase by phase.' },
      { step: 'Build in phases', detail: 'Each phase ends in a working, tested increment you can use.' },
      { step: 'Hardening and handover', detail: 'Evaluation, monitoring, documentation and team training.' },
    ],
    notIncluded: [
      'Fully autonomous actions on payments, contracts or customer messages without human approval',
      'Unsupported or unofficial integrations that break a platform’s terms',
    ],
    timeline: 'Phased. Each phase is scoped and priced on its own, so you can stop at any phase.',
    commercial: 'Scoped proposal per phase.',
    faq: [
      {
        q: 'Do you train custom models?',
        a: 'Rarely needed. Most business problems are solved better with existing models, good retrieval over your data, and careful workflow design. If fine-tuning is genuinely the better route, the design will show why.',
      },
      {
        q: 'How do you handle sensitive data?',
        a: 'Data handling is part of the design: what leaves your systems, which providers process it, retention, and access. We agree it in writing before build.',
      },
    ],
  },
  {
    slug: 'managed-ai-operations',
    number: '04',
    name: 'Managed AI Operations',
    short: 'Ongoing care, monitoring and improvement for your AI systems.',
    headline: 'Your AI systems, looked after every month.',
    summary:
      'AI systems drift: models change, tools update, your processes evolve. A capped monthly engagement to keep what we built — or what you already run — working, measured and improving, with a named person responsible.',
    forWhom: [
      'Companies running AI workflows in daily operations',
      'Teams without in-house capacity to monitor and maintain them',
      'Leaders who want a regular, written view of what their AI systems are doing',
    ],
    outcomes: [
      'Problems caught and fixed before they reach customers',
      'A monthly written report on usage, issues and improvements',
      'A planned backlog of improvements, prioritised with you',
    ],
    deliverables: [
      'Monitoring of agreed workflows and their failure alerts',
      'A capped number of hours each month for fixes and improvements',
      'Monthly report and review call',
      'Replies on business days, with the response target set out in the agreement',
    ],
    process: [
      { step: 'Onboarding', detail: 'We review the systems in scope and agree what is monitored and how.' },
      { step: 'Monthly cycle', detail: 'Monitor, fix, improve, report — within the agreed hours.' },
      { step: 'Quarterly review', detail: 'We revisit priorities and the scope of the engagement with you.' },
    ],
    notIncluded: [
      'Unlimited work: hours are capped, and new builds are scoped separately',
      'Round-the-clock on-call cover',
    ],
    timeline: 'Monthly, after an onboarding review.',
    commercial: 'Monthly fee for a capped scope, set out in the agreement.',
    faq: [
      {
        q: 'Can you look after systems you did not build?',
        a: 'Yes, after an onboarding review. If something needs to be rebuilt to be maintainable, we will say so before taking it on.',
      },
    ],
  },
  {
    slug: 'executive-ai-training',
    number: '05',
    name: 'Executive & Team AI Training',
    short: 'Practical AI capability for leaders and teams.',
    headline: 'Corporate AI training in Dhaka, built on three of your team’s own tasks.',
    summary:
      'A hands-on session at your office or online, built from your own files, not generic demos. Your team completes three real tasks before the session ends and leaves with a one-page draft guideline on using AI safely. We check in again after 30 days.',
    forWhom: [
      'Office teams that spend hours on email, reports, proposals or spreadsheets',
      'Leaders who want clear rules on what may and may not go into an AI tool',
      'Organisations preparing an internal AI usage policy',
    ],
    outcomes: [
      'Three of your real tasks completed with AI during the session',
      'A shared set of rules on data, checking and approval',
      'A short list of what to improve next, in order',
    ],
    deliverables: [
      'A 30-minute call before the session to choose the three tasks',
      'Practice exercises prepared from your own files',
      'One hands-on session: half a day at your office in Dhaka for up to 15 people, or three hours online for up to 6',
      'A one-page draft AI usage guideline, with one round of revisions',
      'A next-steps list',
      'A 45-minute follow-up call after 30 days',
    ],
    process: [
      { step: 'Choose the tasks', detail: 'A 30-minute call. You pick three tasks your team really does.' },
      { step: 'Prepare', detail: 'You send sample files with private details removed. We build the exercises from them.' },
      { step: 'Session', detail: 'Your team does the work, on site in Dhaka or live online, and we help as they go.' },
      { step: 'Follow-up', detail: 'Guideline and next-steps list, then a check after 30 days.' },
    ],
    notIncluded: [
      'Certification or accreditation',
      'Legal sign-off of your AI policy: we draft, your counsel approves',
      'AI tool subscriptions, travel outside Dhaka and building software',
    ],
    timeline:
      'Usually within 7 working days of receiving your files. Executive briefings and programmes of several sessions are scheduled separately.',
    // Approved by the owner 2026-12-30. Shown on the service page and in the /pricing table.
    commercial:
      `${TEAM_TRAINING_PRICE} for one half-day session at your office in Dhaka, for up to 15 people. Online sessions and longer programmes are quoted separately.`,
    facts: [
      { label: 'Price', value: `${TEAM_TRAINING_PRICE} on site, for the whole group` },
      { label: 'Group', value: 'Up to 15 people on site; up to 6 online' },
      { label: 'Time', value: 'Half a day on site; three hours online' },
      { label: 'Place', value: 'Your office in Dhaka, or live online' },
    ],
    enquiry: [
      'How many people would join, and what their roles are',
      'Two or three tasks that take the team the most time',
      'The AI tools the team already uses, if any',
      'On site in Dhaka or online, and dates that suit you',
    ],
    faq: [
      {
        q: 'How much does corporate AI training cost in Dhaka?',
        a: `SYSmoAI charges ${TEAM_TRAINING_PRICE} for one half-day session at your office in Dhaka, for up to 15 people. It is one price for the group, not a fee per person. Online sessions and longer programmes are quoted separately.`,
      },
      {
        q: 'Do you come to our office?',
        a: 'Yes, within Dhaka. Travel outside Dhaka is quoted separately. Teams in other cities or countries can join live online: a three-hour session for up to 6 people.',
      },
      {
        q: 'Is this a course?',
        a: 'No. It is built around your team’s own work, tools and rules, so what people practise is what they will do the next working day.',
      },
      {
        q: 'Do we need paid AI tools?',
        a: 'Not always. We work with what your team already has and tell you before the session if a task needs a paid plan. Any subscription is in your own account.',
      },
      {
        q: 'What happens to the files we send?',
        a: 'Remove names and private details first. Before you send anything, we agree in writing how the files are used and when they are deleted.',
      },
      {
        q: 'Can you train a larger group or run several sessions?',
        a: 'Yes. Larger groups, executive briefings and longer programmes are scoped and quoted separately.',
      },
    ],
  },
];

/**
 * Solution pages: the same engagements seen from one tool or use case that
 * people search for by name. Each has its own URL under /services/, but they
 * are not extra catalogue entries, so they stay out of the numbered lists
 * (home, pricing, footer, contact form) that read OFFERS.
 */
import { SOLUTIONS_EXTRA } from './solutionsExtra';

export const SOLUTIONS: Offer[] = [
  {
    slug: 'n8n-automation',
    number: 'Solution',
    name: 'n8n Workflow Automation',
    short: 'n8n workflows designed, built, tested and handed over in your own n8n workspace, to a written acceptance test.',
    headline: 'n8n automation, built to a written acceptance test.',
    summary:
      'We design, build and test workflows in n8n: connecting your CRM, inbox, spreadsheets, forms and AI models so routine work moves without copy and paste. Everything runs in your own n8n workspace, on n8n Cloud or self-hosted, and is handed over with documentation your team can follow.',
    forWhom: [
      'Teams that have chosen n8n, or are comparing it with Make or Zapier, and want the first workflows built properly',
      'Companies with n8n workflows that fail silently, are hard to change, or that only one person understands',
      'Operations leaders who want AI steps (drafting, classifying, extracting) inside a workflow with human approval',
    ],
    outcomes: [
      'Working n8n workflows in your account, passing the acceptance test agreed at the start',
      'Error handling and alerts, so a failed run is seen and not discovered weeks later',
      'Documentation and a handover session, so your team can run and change the workflows',
    ],
    deliverables: [
      'Workflow design and written acceptance test, signed off before build',
      'The n8n workflows themselves: triggers, nodes, credentials set up in your workspace, and AI steps where they help',
      'Error workflow and failure alerts to a channel your team already watches',
      'Test record against the acceptance criteria, using your real examples',
      'Runbook, recorded walkthrough and a live handover session',
      'A defined support window after go-live, set out in the proposal',
    ],
    process: [
      { step: 'Design', detail: 'We agree the workflow, the systems it touches, and what "working" means in measurable terms.' },
      { step: 'Build', detail: 'We build in your n8n workspace in short cycles and show progress on real cases.' },
      { step: 'Test', detail: 'We run the acceptance test with your team, including failure cases, and fix what fails.' },
      { step: 'Handover', detail: 'Documentation, training and ownership of every workflow and credential.' },
    ],
    notIncluded: [
      'Open-ended scope: anything beyond the agreed workflows is quoted separately',
      'n8n Cloud subscription, server hosting, and API and model usage costs, all billed to you directly',
      'Unofficial integrations or scraping that break a platform’s terms',
      'Messages to customers sent without a person approving them first',
    ],
    timeline: 'Typically two to six weeks from signed scope, depending on the number of systems involved.',
    commercial: 'Delivered as a Build Sprint: fixed price for a fixed scope, set out in the proposal.',
    faq: [
      {
        q: 'n8n Cloud or self-hosted: which should we use?',
        a: 'It depends on your data rules and who will maintain it. n8n Cloud means no server to look after; self-hosting keeps data on infrastructure you control but needs someone to patch and back it up. We set out the trade-off in the design and build on whichever you choose.',
      },
      {
        q: 'Can you fix or take over workflows we already have?',
        a: 'Yes. We start with a review of what exists. If a workflow needs to be rebuilt to be reliable, we say so before taking it on.',
      },
      {
        q: 'Is n8n always the right tool?',
        a: 'No. For some teams Make, Zapier or a feature already in your CRM is simpler and cheaper to run. If that is the case, we will tell you. An AI Workflow Assessment compares the options when the choice is unclear.',
      },
      {
        q: 'Are you affiliated with n8n?',
        a: 'No. SYSmoAI is an independent studio. n8n is a trademark of its owner; we build on the platform for clients.',
      },
    ],
  },
];

SOLUTIONS.push(...SOLUTIONS_EXTRA);

/** Every page under /services/: catalogue offers plus solution pages. */
export const SERVICE_PAGES: Offer[] = [...OFFERS, ...SOLUTIONS];

export const offerBySlug = (slug: string) => SERVICE_PAGES.find((o) => o.slug === slug);

export const PRINCIPLES = [
  {
    title: 'A written acceptance test',
    body: 'Every build starts with a written definition of “working”, agreed before any build work. We are done when it passes.',
  },
  {
    title: 'People approve what matters',
    body: 'Where a system drafts something a customer will see, or touches money or contracts, a person approves it first.',
  },
  {
    title: 'You own everything',
    body: 'Systems are built in your accounts. Every credential, prompt, configuration and document is yours at handover.',
  },
  {
    title: 'Simplest option first',
    body: 'We compare process changes and existing tools before custom builds — and say so when AI is not the answer.',
  },
  {
    title: 'Fixed scope, in writing',
    body: 'Scope, exclusions, timeline and price are agreed in a written proposal. Changes are quoted, never assumed.',
  },
  {
    title: 'No invented proof',
    body: 'We do not publish client names, logos or results without written consent. What you read here is what we do.',
  },
];

export const PROCESS = [
  { n: '01', title: 'Discovery call', body: '30 minutes to understand your situation and whether we are the right fit. No charge.' },
  { n: '02', title: 'Assessment', body: 'Where the right first step is unclear, a fixed-fee assessment produces a written decision.' },
  { n: '03', title: 'Proposal', body: 'Fixed scope, exclusions, acceptance test, timeline and price — in writing.' },
  { n: '04', title: 'Build and test', body: 'Short cycles on your real cases, finishing with the agreed acceptance test.' },
  { n: '05', title: 'Handover', body: 'Training, documentation and full ownership transfer.' },
  { n: '06', title: 'Run and improve', body: 'Optional managed operations to keep systems healthy as things change.' },
];

export const CAPABILITIES = [
  {
    title: 'Customer operations',
    body: 'Enquiry triage, reply drafting with approval, routing, and follow-up tracking across email, chat and messaging channels.',
  },
  {
    title: 'Sales operations',
    body: 'Lead qualification, CRM updates, meeting preparation and proposal drafting from your own templates.',
  },
  {
    title: 'Back office',
    body: 'Document intake and extraction, invoice and order processing, reconciliation checks and reporting.',
  },
  {
    title: 'Knowledge access',
    body: 'Internal assistants that answer from your policies, manuals and records — with sources shown.',
  },
  {
    title: 'Marketing operations',
    body: 'Content workflows with editorial review, and visibility in search engines and AI answer engines.',
  },
  {
    title: 'Product and engineering',
    body: 'AI features inside your product, model and tool integrations, and connectors for your internal systems.',
  },
];
