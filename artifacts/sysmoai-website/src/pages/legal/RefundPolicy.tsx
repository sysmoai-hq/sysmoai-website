import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

export default function RefundPolicy() {
  React.useEffect(() => { document.title = 'Refund Policy | SYSmoAI'; }, []);
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 pt-32 md:pb-24 md:pt-40">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Refund Policy</h1>
          <p className="text-slate-500 mb-10">Last updated: December 28, 2026</p>

          <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">No universal refund promise</h2>
              <p>SYSmoAI does not use this website page to impose one refund or cancellation formula across every project. Different engagements can have materially different scope, dependencies, third-party costs, milestones, and delivery risks.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Written agreement controls</h2>
              <p>Before a paid engagement begins, the written scope or proposal should state the payment schedule, cancellation conditions, refund rules if any, milestone treatment, third-party costs, and the acceptance method for that project.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Do not rely on older package pages</h2>
              <p>Any older SYSmoAI page, cached search result, screenshot, or previous package description that lists a standard refund percentage, fixed delivery guarantee, or universal commercial promise is superseded by the current written engagement agreement.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Questions and refund requests</h2>
              <p>For questions about the terms of a specific engagement, or to ask for a refund under them, use the contact details in the applicable proposal or email <a href="mailto:hello@sysmoai.com" className="text-blue-600 hover:underline">hello@sysmoai.com</a>.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
