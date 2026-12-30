import type { BlogPost } from './blogPosts';
import { TEAM_TRAINING_PRICE, priceFor } from './prices';

/**
 * Other providers' fees were read on their own pages on 30 December 2026.
 * Check each one again, and change CHECKED, before editing any figure here.
 */
const CHECKED = '30 December 2026';

const perPerson = (people: number) =>
  `BDT ${Math.round(priceFor('executive-ai-training')!.amount / people).toLocaleString('en-US')}`;

export const trainingCostGuide: BlogPost = {
  slug: 'corporate-ai-training-cost-bangladesh',
  title: `Corporate AI Training Cost in Bangladesh: Price Guide`,
  headline: `What Corporate AI Training Costs in Bangladesh, and How to Compare Quotes`,
  targetGroup: 'business',
  articleType: 'guide',
  metaDescription: `Fees we checked for corporate AI training in Bangladesh: BDT 3,000 a person for an open one-day course, up to BDT 56,700 a day for a private team session.`,
  metaKeywords: ['corporate ai training cost bangladesh', 'corporate ai training dhaka price', 'ai training for employees bangladesh', 'ai workshop for companies dhaka', 'chatgpt training for office staff'],
  author: 'Emon Hossain',
  publishDate: '2026-12-30',
  readTime: '6 min read',
  heroImageAlt: `A price comparison table for team training on a desk`,
  content: `<p>Among the providers we checked in Bangladesh, an open one-day AI course costs BDT 3,000 a person. A private session for your own team is priced per group: the published prices we found are ${TEAM_TRAINING_PRICE} for a half day and BDT 56,700 for a day. Some providers publish no company price and quote after a call.</p>

<p>SYSmoAI sells one of the options below, so read this as a guide from a provider. The other fees come from each provider's own page, read on ${CHECKED}, with a link so you can check them. Fees change, so confirm before you book.</p>

<h2>Published prices, side by side</h2>

<table>
<thead>
<tr><th>Provider</th><th>What you get</th><th>Published fee</th><th>Fee covers</th></tr>
</thead>
<tbody>
<tr><td><a href="https://dcci-dbi.edu.bd/training/training_details/154" rel="noopener">DCCI Business Institute</a></td><td>Open one-day course, "AI for Corporate Professionals", in Motijheel, Dhaka</td><td>BDT 3,000, before VAT and tax; 15% off for 10 or more from one organisation</td><td>One person</td></tr>
<tr><td><a href="https://biai.com.bd/guides/how-much-does-an-ai-course-cost-in-bangladesh" rel="noopener">BIAI</a></td><td>Open three-day generative AI bootcamp, live online, about 20 hours</td><td>BDT 9,999 list price; company training is quoted after a consultation</td><td>One person</td></tr>
<tr><td><a href="https://www.square1ai.com/corporate-ai-training/bangladesh" rel="noopener">Square1 Ai</a>, online</td><td>Live online courses for a team of five or more</td><td>BDT 8,509, plus tax where it applies</td><td>One person</td></tr>
<tr><td><a href="https://www.square1ai.com/corporate-ai-training/bangladesh" rel="noopener">Square1 Ai</a>, in person</td><td>An instructor in your office for a day, on request</td><td>BDT 56,700 a day, plus travel, and tax where it applies</td><td>Up to 20 people</td></tr>
<tr><td><a href="https://ictbangladesh.com.bd/ai-training/corporate-training" rel="noopener">ICT Bangladesh</a></td><td>Live online training for companies</td><td>On request</td><td>Depends on the quote</td></tr>
<tr><td><a href="/services/executive-ai-training">SYSmoAI</a></td><td>Half a day at your office in Dhaka, built on three of your team's own tasks, with a draft AI usage guideline and a check after 30 days</td><td>${TEAM_TRAINING_PRICE}</td><td>Up to 15 people</td></tr>
</tbody>
</table>

<p>These are not the same product. An open course teaches a general syllabus to people from many companies. A private session works on your team's own documents and rules. Compare a price only with others of the same kind.</p>

<h2>Price per person or price per group</h2>

<p>This is where most quotes get misread. A group price becomes cheaper per person as the room fills. At ${TEAM_TRAINING_PRICE} for a session, the cost works out like this:</p>

<table>
<thead>
<tr><th>People in the session</th><th>Cost per person</th></tr>
</thead>
<tbody>
<tr><td>5</td><td>${perPerson(5)}</td></tr>
<tr><td>10</td><td>${perPerson(10)}</td></tr>
<tr><td>15</td><td>${perPerson(15)}</td></tr>
</tbody>
</table>

<p>So if two or three people need a general introduction, an open course costs less. If ten or more people do similar work and you want them to practise on it together, a private session usually makes more sense.</p>

<h2>What moves the price</h2>

<ul>
<li><strong>Preparation.</strong> Exercises built from your own files take the trainer hours before the day. A standard slide deck does not.</li>
<li><strong>Length.</strong> A half day covers a few tasks well. A programme over several weeks costs more and suits deeper skills.</li>
<li><strong>Place.</strong> Training at your office saves your team the travel, but some providers add travel and accommodation to the fee.</li>
<li><strong>What is left behind.</strong> Written rules, templates and a follow-up call are work too. Ask whether they are included.</li>
<li><strong>Tools.</strong> Paid AI subscriptions are normally separate, and you pay them to the vendor.</li>
</ul>

<h2>Eight questions to ask before you accept a quote</h2>

<ol>
<li>Is the fee per person or for the whole group, and what is the maximum group size?</li>
<li>Are VAT and tax included?</li>
<li>Is travel included, and to which areas?</li>
<li>Will the exercises use our own tasks, or a standard syllabus?</li>
<li>What happens to the files we send, and when are they deleted?</li>
<li>What will people be able to do at the end, and how will we both see it?</li>
<li>What do we keep in writing: rules, templates, a recording?</li>
<li>Is there a follow-up, and what does it cost?</li>
</ol>

<p>Send the same eight questions to every provider. The answers make the quotes comparable. The sixth matters most: it separates a talk from training.</p>

<h2>When you should not buy training yet</h2>

<ul>
<li>Nobody has decided which AI tools staff may use or what data may go into them. Settle that first. Our guide to an <a href="/blog/ai-acceptable-use-policy-guide">AI acceptable use policy</a> shows what to include.</li>
<li>The real problem is one slow, repeated task. Automating that task may help more than teaching twenty people to do it a little faster. That is what a <a href="/services/build-sprint">Build Sprint</a> is for.</li>
<li>You are not sure where AI would help at all. Start with an <a href="/blog/ai-readiness-assessment-checklist">AI readiness checklist</a>.</li>
</ul>

<h2>How SYSmoAI's session works</h2>

<p>We start with a 30-minute call to choose three tasks your team really does. You send sample files with private details removed, and we build the exercises from them. In the session your team completes the three tasks. Afterwards you get a one-page draft AI usage guideline, a list of next steps, and a 45-minute call after 30 days. It costs ${TEAM_TRAINING_PRICE} for up to 15 people at your office in Dhaka. Online sessions for up to 6 people are quoted separately. The full scope and what is not included are on the <a href="/services/executive-ai-training">corporate AI training page</a>.</p>`,
  faq: [
    {
      question: `How much does corporate AI training cost in Bangladesh?`,
      answer: `The published fees we read on ${CHECKED} ran from BDT 3,000 a person for an open one-day course to BDT 56,700 a day for a private in-person session for up to 20 people. SYSmoAI charges ${TEAM_TRAINING_PRICE} for a half-day session at your office in Dhaka for up to 15 people.`,
    },
    {
      question: `Is it cheaper to send staff to an open course or train them together?`,
      answer: `For two or three people, an open course usually costs less. For ten or more people who do similar work, one price for the group can cost less per person, and they practise on your own tasks.`,
    },
    {
      question: `Do quotes include VAT?`,
      answer: `Not always. Some providers publish fees before VAT and tax. Ask each one for the full amount payable, in writing, before you compare.`,
    },
    {
      question: `How long should a first AI training session be?`,
      answer: `Half a day to one day is enough for a team to practise a few real tasks and agree basic rules. Building deeper skills, such as automation, takes a longer programme.`,
    },
  ],
  ctaService: 'Executive & Team AI Training',
  ctaPrice: '',
  ctaLink: '/services/executive-ai-training',
  relatedGroups: ['business'],
  internalLinks: [
    { href: '/services/executive-ai-training', text: 'Corporate AI Training in Dhaka' },
    { href: '/pricing', text: 'Prices' },
    { href: '/blog/ai-acceptable-use-policy-guide', text: 'AI Acceptable Use Policy' },
    { href: '/services/build-sprint', text: 'Build Sprint' },
  ],
};
