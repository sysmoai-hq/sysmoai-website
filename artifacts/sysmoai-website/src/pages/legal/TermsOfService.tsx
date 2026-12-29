import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

export default function TermsOfService() {
  React.useEffect(() => { document.title = 'Terms of Service | SYSmoAI'; }, []);
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 pt-32 md:pb-24 md:pt-40">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Terms of Service</h1>
          <p className="text-slate-500 mb-10">Last updated: December 30, 2026</p>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">1. Services</h2>
              <p>SYSmoAI provides AI consulting, automation development, Notion OS builds, AI agent development, training, and related services. The specific scope, deliverables, and timeline for each engagement are agreed upon in writing (WhatsApp, email, or formal proposal) before work begins.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">2. Payment terms</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>The price, payment schedule and due dates for each engagement are set out in its written scope or proposal before work begins. This page does not set a standard payment schedule.</li>
                <li>Accepted payment methods are confirmed at the proposal stage. All payments are processed through official channels only.</li>
                <li>If the written scope or proposal asks for a payment before work starts, work begins once that payment is confirmed.</li>
                <li>Packages and payment schedules shown on older SYSmoAI pages are no longer offered. Terms already agreed in writing for an engagement are not changed by this page.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">3. Scope & revisions</h2>
              <p>All projects include one free revision cycle. Additional revisions or scope changes may incur additional charges, which will be communicated and agreed upon before implementation. Changes to agreed scope that require significant additional work will be treated as a new project or add-on.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">4. Delivery & timelines</h2>
              <p>Delivery timelines are estimates based on agreed scope and our current workload. If we are waiting for something we need from you, such as an approval, information or access, the delivery date moves by at least the length of that delay. We will communicate any delays proactively.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">5. Intellectual property</h2>
              <p>Upon full payment, clients own the deliverables created for their project. SYSmoAI retains the right to use project work in portfolios and case studies (anonymized where requested). Third-party tools and platforms used (Notion, n8n, etc.) are subject to their own terms of service.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">6. Limitation of liability</h2>
              <p>SYSmoAI is not liable for business outcomes, revenue changes, or consequential damages resulting from the use or non-use of systems we build. Our liability is limited to the amount paid for the specific service in question.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">7. Governing law</h2>
              <p>These terms are governed by the laws of Bangladesh. Any disputes will first be addressed through good-faith negotiation. If unresolved, they will be subject to the jurisdiction of courts in Dhaka, Bangladesh.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">8. Contact</h2>
              <p>Questions about these terms: <a href="mailto:hello@sysmoai.com" className="text-blue-600 hover:underline">hello@sysmoai.com</a></p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
