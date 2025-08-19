
"use client";

import React from 'react';
import Link from 'next/link';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-cyan-400">Terms of Service</h1>
            <Link href="/profile" className="no-underline">
                <button className="text-gray-400 hover:text-white">
                    <i className="fas fa-times text-2xl"></i>
                </button>
            </Link>
        </div>
        
        <div className="space-y-6 bg-gray-800 p-6 rounded-lg">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">1. Introduction</h2>
            <p className="text-gray-300 leading-relaxed">
              Welcome to LIFE I AM. These Terms of Service ("Terms") govern your use of our mobile application and any related services provided by us. By accessing or using our Service, you agree to be bound by these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">2. Using Our Service</h2>
            <p className="text-gray-300 leading-relaxed">
              You must be at least 13 years old to use our Service. You are responsible for your account and all the activity on it. You agree to use our Service in compliance with all applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">3. Your Content</h2>
            <p className="text-gray-300 leading-relaxed">
              You retain ownership of any content you submit to the Service. By submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute such content.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">4. Subscriptions</h2>
            <p className="text-gray-300 leading-relaxed">
              Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring and periodic basis. Subscriptions automatically renew unless canceled.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">5. Termination</h2>
            <p className="text-gray-300 leading-relaxed">
              We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">6. Limitation of Liability</h2>
            <p className="text-gray-300 leading-relaxed">
              In no event shall LIFE I AM, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">7. Changes to Terms</h2>
            <p className="text-gray-300 leading-relaxed">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice before any new terms taking effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">8. Contact Us</h2>
            <p className="text-gray-300 leading-relaxed">
              If you have any questions about these Terms, please contact us at support@lifeiam.com.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
