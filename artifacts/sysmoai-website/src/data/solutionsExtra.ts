/**
 * Additional solution pages: the same SYSmoAI engagements seen from a use case
 * people search for by name. Same claim rules as offers.ts: no prices, no
 * client names or results, no guarantees, no 24/7, no unlimited work, no
 * vendor certification or partnership claims, and human approval before
 * anything customer-facing is sent.
 */

import type { Offer } from './offers';

export const SOLUTIONS_EXTRA: Offer[] = [
  {
    slug: 'ai-agent-development',
    number: 'Solution',
    name: 'AI Agent Development',
    short: 'AI agent development services: custom agents that triage, draft, retrieve and route work, with set permissions, full logging and human approval.',
    headline: 'Custom AI agents that work within limits you set.',
    summary:
      'We design and build custom AI agents that take on defined parts of your operations: triaging incoming work, drafting replies and documents, retrieving information from your systems and routing tasks to the right person. Each agent acts only within the permissions you agree, logs what it does, and hands anything sensitive to a person for approval.',
    forWhom: [
      'Operations teams handling a steady flow of requests, tickets or documents across several systems',
      'Companies that have tried general AI chat tools and now need an agent connected to their own data and processes',
      'Product and engineering teams that want an agent inside an existing platform, built so their engineers can maintain it',
    ],
    outcomes: [
      'Agents that act only within clearly defined permissions, with every important action logged and reviewable',
      'People approving anything that reaches a customer or touches money, contracts or records',
      'An evaluation set that shows how the agent performs on your real cases, and where it fails',
    ],
    deliverables: [
      'Agent design: tasks, tools, data access, permissions and approval points, agreed in writing',
      'The agents themselves, connected to your CRM, helpdesk, documents or internal systems',
      'Evaluation set built from your real examples, with test results for accuracy and failure cases',
      'Action logging, monitoring and alerts, so you can see what each agent did and why',
      'Human approval steps for sensitive actions and anything customer-facing',
      'Technical documentation, runbook and handover to your team',
    ],
    process: [
      { step: 'Discovery', detail: 'We map the work the agent will take on, the systems it needs, and the risks, often through an AI Workflow Assessment.' },
      { step: 'Architecture', detail: 'A written design and phased plan: what the agent may do on its own, what needs approval, and how it is evaluated.' },
      { step: 'Build in phases', detail: 'Each phase ends in a working, tested agent capability you can use on real cases.' },
      { step: 'Hardening and handover', detail: 'Evaluation, monitoring, documentation and training, with ownership of every account and credential transferred.' },
    ],
    notIncluded: [
      'Fully autonomous actions on payments, contracts or customer messages without a person approving them',
      'Unofficial integrations or scraping that break a platform’s terms',
      'Model provider, API, hosting and tool subscription costs, all billed to you directly',
    ],
    timeline: 'Phased. A first working agent typically takes four to ten weeks; each later phase is scoped on its own, so you can stop at any phase.',
    commercial: 'Delivered as AI Systems & Agents: a scoped proposal per phase.',
    faq: [
      {
        q: 'What is the difference between an AI agent and an automation?',
        a: 'An automation follows fixed steps; an agent decides which steps to take within limits you set. Many good systems combine both: fixed automation for the predictable parts, and an agent only where judgement on unstructured input is needed. The design will say which parts need an agent and which do not.',
      },
      {
        q: 'How do you stop an agent from doing something it should not?',
        a: 'Through permissions, approval steps and testing. The agent can only use the tools and data it is given, sensitive actions wait for a person to approve them, and every action is logged. Before go-live we test it against an evaluation set that includes the failure cases you care about.',
      },
      {
        q: 'Which models and frameworks do you use?',
        a: 'Whichever fits your data rules, budget and team. We work with the major model providers and with workflow platforms such as n8n, and we prefer designs your own engineers can understand and maintain over ones tied to a single framework.',
      },
      {
        q: 'Who owns the agent and its data?',
        a: 'You do. The agent runs in your accounts, and every prompt, configuration, credential and evaluation set is handed over at the end of each phase.',
      },
    ],
  },
  {
    slug: 'rag-knowledge-assistant',
    number: 'Solution',
    name: 'RAG Knowledge Assistant',
    short: 'A RAG chatbot for business that answers from your own documents, shows its sources, respects access rights and says plainly when it does not know.',
    headline: 'Answers from your own documents, with the sources shown.',
    summary:
      'We build a retrieval-augmented (RAG) assistant that answers questions from your policies, manuals, contracts and records, and shows the passages each answer came from. It respects who is allowed to see what, is tested against a written evaluation set, and says so when the documents do not hold the answer rather than guessing.',
    forWhom: [
      'Teams that spend time searching shared drives, wikis and old emails for answers that already exist',
      'Support and operations staff who need consistent answers grounded in current policy',
      'Companies that want an internal assistant but cannot accept answers without a source',
    ],
    outcomes: [
      'An assistant that answers from your approved documents and shows the source for each answer',
      'Answers limited to what each user is allowed to see, following your existing access rules',
      'A clear, honest response when the documents do not contain the answer, with a route to a person',
    ],
    deliverables: [
      'Document inventory and design: which sources are included, how they are kept current, and who can see what',
      'The ingestion and retrieval pipeline over your documents, in your accounts',
      'The assistant interface, in a tool your team already uses or a simple web page',
      'Evaluation set of real questions with expected answers, and test results before go-live',
      'Fallback behaviour for questions it cannot answer, including hand-off to a named person or team',
      'Runbook covering how to add, update and remove documents, plus a handover session',
    ],
    process: [
      { step: 'Scope', detail: 'We agree the questions it must answer, the documents it may use, and who will use it.' },
      { step: 'Build', detail: 'We set up ingestion, retrieval, access control and the interface, and show progress on real questions.' },
      { step: 'Evaluate', detail: 'We run the evaluation set with your team, including questions it should decline, and fix what fails.' },
      { step: 'Handover', detail: 'Training, documentation and ownership of every account, index and credential.' },
    ],
    notIncluded: [
      'Writing or correcting the source documents themselves: the assistant is only as current as what it reads',
      'Customer-facing answers sent without review, unless that is explicitly designed and approved in writing',
      'Model provider, vector database, hosting and API costs, all billed to you directly',
    ],
    timeline: 'Typically two to six weeks for a single assistant over a defined set of documents; broader rollouts are phased.',
    commercial: 'Delivered as a Build Sprint for a single assistant, or as AI Systems & Agents when it spans several teams or systems.',
    faq: [
      {
        q: 'What is a RAG chatbot?',
        a: 'A RAG (retrieval-augmented generation) chatbot looks up relevant passages in your own documents first, then writes an answer from those passages only. That keeps answers grounded in your material and lets the assistant show where each answer came from.',
      },
      {
        q: 'What happens when the assistant does not know the answer?',
        a: 'It says so. If the documents do not support an answer, the assistant tells the user plainly and points them to the person or team responsible, rather than guessing. This behaviour is part of the evaluation set and is tested before go-live.',
      },
      {
        q: 'Can different staff see different documents?',
        a: 'Yes. Access control is part of the design: the assistant only retrieves from documents the user is allowed to see, usually by following the permissions already set in your drive, wiki or document system.',
      },
      {
        q: 'Does our data get used to train AI models?',
        a: 'We design for it not to. We use provider settings and plans that do not train on your data where they are available, and the design states which providers process your documents, where, and for how long.',
      },
    ],
  },
  {
    slug: 'whatsapp-business-automation',
    number: 'Solution',
    name: 'WhatsApp Business Automation',
    short: 'WhatsApp Business automation on the official Cloud API: enquiry routing, approved templates, reply drafting with human approval, and no bulk spam.',
    headline: 'WhatsApp automation on the official platform, done within the rules.',
    summary:
      'We build WhatsApp workflows on the official WhatsApp Business Platform (Cloud API), through Meta directly or an official Business Solution Provider of your choice. Enquiries are captured, sorted and routed, replies are drafted for a person to approve where needed, and everything respects opt-in, message templates and the 24-hour customer-service window.',
    forWhom: [
      'Businesses where customers already enquire and order through WhatsApp, and messages are getting missed',
      'Teams running WhatsApp from one shared phone who need routing, history and more than one person replying',
      'Companies that want order updates, reminders or follow-ups sent only to customers who opted in',
    ],
    outcomes: [
      'Incoming WhatsApp enquiries captured, labelled and routed to the right person or team',
      'Replies drafted from your own information, with a person approving anything sensitive before it is sent',
      'Outbound messages that follow WhatsApp’s rules on opt-in, approved templates and messaging windows',
    ],
    deliverables: [
      'Workflow design and written acceptance test, signed off before build',
      'Set-up guidance for your WhatsApp Business Platform account, phone number and message templates, all in your name',
      'Enquiry capture, labelling and routing into your CRM, helpdesk or spreadsheet',
      'Reply drafting from your own product, price and policy information, with approval steps',
      'Opt-in records and template-based outbound messages where you need them',
      'Runbook, recorded walkthrough, live handover session and a defined support window set out in the proposal',
    ],
    process: [
      { step: 'Design', detail: 'We agree which conversations are automated, what needs approval, and how opt-in and templates will work.' },
      { step: 'Build', detail: 'We build on the official Cloud API in your accounts and show progress on real conversations.' },
      { step: 'Test', detail: 'We run the acceptance test with your team, including edge cases and messages outside the service window.' },
      { step: 'Handover', detail: 'Training, documentation and ownership of every account, number, template and credential.' },
    ],
    notIncluded: [
      'Unofficial WhatsApp tools, modified apps or browser automation that break WhatsApp’s terms',
      'Bulk or unsolicited messaging to people who have not opted in',
      'WhatsApp conversation charges, Business Solution Provider fees and other platform costs, all billed to you directly',
      'Messages to customers sent without a person approving them, where the content is sensitive',
    ],
    timeline: 'Typically two to six weeks from signed scope, depending on account verification and the systems involved.',
    commercial: 'Delivered as a Build Sprint: fixed price for a fixed scope, set out in the proposal.',
    faq: [
      {
        q: 'Is this the official WhatsApp API?',
        a: 'Yes. We only build on the official WhatsApp Business Platform (Cloud API), accessed through Meta directly or through an official Business Solution Provider. We do not use unofficial tools, which put your number at risk of being restricted.',
      },
      {
        q: 'Can we send promotional messages to all our contacts?',
        a: 'Only to people who have opted in to hear from you, and only with message templates approved by WhatsApp. We do not build bulk unsolicited messaging. Outside the 24-hour window after a customer last messaged you, WhatsApp only allows template messages, and the workflow is built around that rule.',
      },
      {
        q: 'Can we keep using the WhatsApp Business app on our phone?',
        a: 'It depends on your set-up and on what WhatsApp currently supports for your number. In many cases the number moves to the platform and replies are handled in a shared inbox instead. We check the options for your account during design, before anything is changed.',
      },
      {
        q: 'Are you a Meta partner?',
        a: 'No. SYSmoAI is an independent studio and does not hold any partner status with Meta. WhatsApp is a trademark of its owner; we build on the official platform for clients, in the client’s own accounts.',
      },
    ],
  },
  {
    slug: 'ai-document-processing',
    number: 'Solution',
    name: 'AI Document Processing',
    short: 'AI document processing for invoices, orders and forms: extraction, rule checks, a review queue for unclear fields, and export to your accounting tools.',
    headline: 'Invoices, orders and forms, read and checked before anyone retypes them.',
    summary:
      'We build AI document extraction workflows that read invoices, purchase orders and forms, pull out the fields you need and check them against your business rules. Fields the system is unsure about go to a review queue for a person, and approved data is exported to your accounting system, ERP or spreadsheets.',
    forWhom: [
      'Finance and back-office teams retyping supplier invoices or customer orders into another system',
      'Operations teams receiving forms in mixed formats: PDFs, scans, photos and email attachments',
      'Companies that want AI invoice processing but need every uncertain field checked by a person',
    ],
    outcomes: [
      'Documents read and the agreed fields extracted, without manual retyping of routine cases',
      'Each record checked against your rules, such as supplier, totals, tax and purchase order matches',
      'A review queue where a person confirms or corrects low-confidence fields before anything is exported',
    ],
    deliverables: [
      'Field list, validation rules and written acceptance test, signed off before build',
      'Document intake from email, shared folders or upload, with extraction of the agreed fields',
      'Validation checks against your rules and reference data',
      'Human review queue for low-confidence or failed fields, with a record of every correction',
      'Export to your accounting system, ERP or spreadsheets in the format they expect',
      'Test record using your real documents, runbook and live handover session',
    ],
    process: [
      { step: 'Design', detail: 'We collect real sample documents and agree the fields, rules and confidence thresholds.' },
      { step: 'Build', detail: 'We build intake, extraction, validation and the review queue in your accounts.' },
      { step: 'Test', detail: 'We run the acceptance test on a set of your documents, including poor scans and exceptions, and fix what fails.' },
      { step: 'Handover', detail: 'Training for reviewers, documentation and ownership of every account and credential.' },
    ],
    notIncluded: [
      'Approving payments or posting to your ledger without a person signing off',
      'Bookkeeping, accounting or tax advice',
      'Extraction service, model, storage and software subscription costs, all billed to you directly',
    ],
    timeline: 'Typically two to six weeks from signed scope, depending on the number of document types and target systems.',
    commercial: 'Delivered as a Build Sprint: fixed price for a fixed scope, set out in the proposal.',
    faq: [
      {
        q: 'How accurate is AI document extraction?',
        a: 'It varies with document quality and layout, which is why we do not rely on accuracy alone. The workflow scores its confidence for each field, checks values against your rules, and sends anything uncertain to a person. We measure performance on your own documents during testing and report the results.',
      },
      {
        q: 'Which documents can it handle?',
        a: 'Typed PDFs, scans, photos and email attachments are all workable, including invoices, purchase orders, delivery notes and application forms. Handwriting and very poor scans are harder; the sample review during design shows what is realistic for your documents.',
      },
      {
        q: 'Which accounting systems and ERPs can it export to?',
        a: 'Any system with a supported import or API, as well as spreadsheets. We confirm the integration route for your system during design, and prefer official APIs and import formats over workarounds.',
      },
    ],
  },
  {
    slug: 'ai-lead-qualification',
    number: 'Solution',
    name: 'AI Lead Qualification',
    short: 'AI lead qualification that scores enquiries against criteria you write, updates your CRM, drafts replies for approval and routes leads to the right person.',
    headline: 'Every enquiry read, scored against your criteria and routed to a person.',
    summary:
      'We build a lead qualification workflow that captures enquiries from your forms, inbox and chat, scores them against criteria your team writes, and updates your CRM. Replies are drafted for a person to approve, and each lead is routed to the right salesperson with the context they need.',
    forWhom: [
      'Sales teams where enquiries arrive through several channels and some are answered late or not at all',
      'Founders and small teams who sort every enquiry by hand and want a consistent first pass',
      'Companies whose CRM is out of date because nobody has time to enter and update leads',
    ],
    outcomes: [
      'Every enquiry captured in one place and logged in your CRM',
      'Leads scored against written criteria your team owns and can change, with the reasoning shown',
      'Reply drafts ready for a person to approve, and each lead routed to a named owner',
    ],
    deliverables: [
      'Qualification criteria workshop and written acceptance test, signed off before build',
      'Enquiry intake from your website forms, inbox and other agreed channels',
      'Scoring against your criteria, with a short explanation recorded for each lead',
      'CRM updates: new records, fields, notes and tasks',
      'Reply drafting from your own templates and information, with approval before sending',
      'Routing rules, runbook, recorded walkthrough and a live handover session',
    ],
    process: [
      { step: 'Criteria', detail: 'Your team writes down what a good lead looks like; we turn it into clear, testable rules.' },
      { step: 'Build', detail: 'We connect intake, scoring, CRM updates and routing in your accounts.' },
      { step: 'Test', detail: 'We run the acceptance test on real past enquiries and compare the scores with your team’s judgement.' },
      { step: 'Handover', detail: 'Training, documentation and ownership of every workflow, prompt and credential.' },
    ],
    notIncluded: [
      'Buying contact lists, scraping or cold outreach to people who have not contacted you',
      'Replies sent to prospects without a person approving them',
      'CRM, model and tool subscription costs, all billed to you directly',
    ],
    timeline: 'Typically two to six weeks from signed scope, depending on the number of channels and your CRM.',
    commercial: 'Delivered as a Build Sprint: fixed price for a fixed scope, set out in the proposal.',
    faq: [
      {
        q: 'Who decides what counts as a qualified lead?',
        a: 'Your team does. You write the criteria, such as company type, need, timing and budget signals, and the workflow applies them consistently. The criteria live in a document your team can edit, and every score records which criteria it was based on.',
      },
      {
        q: 'Will the AI reply to leads on its own?',
        a: 'No. It drafts replies from your own templates and information, and a person approves each one before it is sent. Routing and CRM updates can run on their own because they do not reach the customer.',
      },
      {
        q: 'Which CRMs does it work with?',
        a: 'Most CRMs with an official API, as well as spreadsheets for smaller teams. We confirm the integration for your CRM during design.',
      },
    ],
  },
  {
    slug: 'make-zapier-automation',
    number: 'Solution',
    name: 'Make and Zapier Automation',
    short: 'Make and Zapier automation from an independent expert: scenarios and zaps built, fixed or taken over, with proper error handling and documentation.',
    headline: 'Make scenarios and Zapier zaps that keep working after handover.',
    summary:
      'We build new Make scenarios and Zapier zaps, fix ones that fail, and take over automations that only one person understands. Each is built with error handling and alerts and documented for your team, and we give a straight answer on whether moving to n8n would help or simply add work.',
    forWhom: [
      'Teams on Make or Zapier whose automations fail silently, run up costs or have become hard to change',
      'Companies that inherited zaps or scenarios from a former employee or contractor',
      'Operations leaders deciding whether to stay on Make or Zapier or move some workflows to n8n',
    ],
    outcomes: [
      'Working scenarios and zaps in your account, passing the acceptance test agreed at the start',
      'Error handling and alerts, so a failed run is seen and not discovered weeks later',
      'A clear, written recommendation on staying, consolidating or moving specific workflows',
    ],
    deliverables: [
      'Review of existing scenarios and zaps, where you have them, with a list of risks and fixes',
      'Workflow design and written acceptance test, signed off before build',
      'The scenarios or zaps themselves, built or rebuilt in your account, with AI steps where they help',
      'Error handling, retries and failure alerts to a channel your team already watches',
      'Test record against the acceptance criteria, using your real examples',
      'Runbook, recorded walkthrough, live handover session and a defined support window set out in the proposal',
    ],
    process: [
      { step: 'Review', detail: 'We look at what exists, what breaks and what it costs to run, before proposing any change.' },
      { step: 'Build', detail: 'We build or rebuild in your Make or Zapier account in short cycles, on real cases.' },
      { step: 'Test', detail: 'We run the acceptance test with your team, including failure cases, and fix what fails.' },
      { step: 'Handover', detail: 'Documentation, training and ownership of every scenario, zap and connection.' },
    ],
    notIncluded: [
      'Open-ended scope: anything beyond the agreed workflows is quoted separately',
      'Make and Zapier subscriptions, and API and model usage costs, all billed to you directly',
      'Unofficial integrations or scraping that break a platform’s terms',
      'Messages to customers sent without a person approving them first',
    ],
    timeline: 'Typically two to six weeks from signed scope, depending on the number of workflows and systems involved.',
    commercial: 'Delivered as a Build Sprint: fixed price for a fixed scope, set out in the proposal.',
    faq: [
      {
        q: 'Should we move from Zapier or Make to n8n?',
        a: 'Only if it solves a real problem. Moving can make sense for high-volume workflows, complex logic or data you want on your own infrastructure, but it also means rebuilding and maintaining something new. For many teams, fixing and documenting what they have is the better answer, and we will say so.',
      },
      {
        q: 'Can you fix zaps or scenarios someone else built?',
        a: 'Yes. We start with a review of what exists. If a workflow needs to be rebuilt to be reliable, we say so and quote it before taking it on.',
      },
      {
        q: 'Make or Zapier: which is better?',
        a: 'Neither is better for everyone. Zapier is often quicker for simple, linear workflows across many apps; Make gives more control over branching, data handling and complex scenarios. We recommend based on your workflows and who will maintain them.',
      },
      {
        q: 'Are you affiliated with Make or Zapier?',
        a: 'No. SYSmoAI is an independent studio with no partner or official status with Make or Zapier. Make and Zapier are trademarks of their owners; we build on the platforms for clients.',
      },
    ],
  },
];
