import React, { useState } from 'react';

const Legal = ({ type }) => {
  const [view, setView] = useState(type || 'terms');

  return (
    <div className="max-w-4xl mx-auto p-6 py-12 min-h-[80vh]">
      <div className="flex justify-center mb-8">
        <div className="glass inline-flex p-1 rounded-lg">
          <button 
            onClick={() => setView('terms')}
            className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${
              view === 'terms' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            Terms of Service
          </button>
          <button 
            onClick={() => setView('privacy')}
            className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${
              view === 'privacy' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            Privacy Policy
          </button>
        </div>
      </div>

      <div className="glass p-8 md:p-12 bg-black/50 border border-gray-800">
        {view === 'terms' ? <TermsContent /> : <PrivacyContent />}
      </div>
      
      <div className="text-center mt-8">
        <button onClick={() => window.history.back()} className="text-blue-400 hover:underline">
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

const TermsContent = () => (
  <div className="prose prose-invert max-w-none">
    <h1 className="text-3xl font-bold text-white mb-6">Terms of Service</h1>
    <p className="text-gray-400 mb-8">Last Updated: December 11, 2026</p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">1. Acceptance of Terms</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      By accessing and using CryptoWealthPro ("the Site"), you agree to be bound by these Terms of Service. If you do not agree, you may not use this service.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">2. Investment Risks</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      Cryptocurrency investments carry inherent risks. The value of Bitcoin, Ethereum, and Solana can fluctuate significantly. While our plans offer daily yields, past performance is not indicative of future results. You are responsible for managing your own wallet and depositing the correct amount of cryptocurrency.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">3. Eligibility</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      You must be at least 18 years old to use this platform. By registering, you represent that you meet this requirement.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">4. Deposits and Withdrawals</h2>
    <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-4">
      <li>Deposits are subject to blockchain confirmation times.</li>
      <li>Withdrawals are processed after admin approval.</li>
      <li>CryptoWealthPro reserves the right to suspend accounts showing suspicious activity.</li>
    </ul>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">5. Limitation of Liability</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      CryptoWealthPro is not liable for any direct or indirect damages resulting from the use of our site, including but not limited to network delays, wallet address changes, or blockchain failures.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">6. Contact</h2>
    <p className="text-gray-300 leading-relaxed">
      For support, please contact us via Telegram: <a href="https://t.me/cryptowealthpro_support" className="text-blue-400 hover:underline">@CryptoWealthPro_Support</a>.
    </p>
  </div>
);

const PrivacyContent = () => (
  <div className="prose prose-invert max-w-none">
    <h1 className="text-3xl font-bold text-white mb-6">Privacy Policy</h1>
    <p className="text-gray-400 mb-8">Last Updated: December 11, 2026</p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">1. Information We Collect</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      We collect information you provide directly, such as your email address when you register. We also collect wallet addresses associated with your deposits.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">2. How We Use Your Information</h2>
    <ul className="list-disc pl-6 text-gray-300 space-y-2 mb-4">
      <li>To process your deposits and withdrawals.</li>
      <li>To calculate and distribute daily interest.</li>
      <li>To notify you of account suspensions or maintenance.</li>
    </ul>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">3. Data Security</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      We use industry-standard encryption (SSL) to protect your data. However, please note that no transmission over the internet is 100% secure.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">4. Third-Party Links</h2>
    <p className="text-gray-300 leading-relaxed mb-4">
      Our site may contain links to external sites (like Telegram). We are not responsible for the privacy practices of these external services.
    </p>

    <h2 className="text-xl font-semibold text-blue-400 mt-6 mb-3">5. Changes to This Policy</h2>
    <p className="text-gray-300 leading-relaxed">
      We may update this policy from time to time. Significant changes will be notified via email or site announcement.
    </p>
  </div>
);

export default Legal;
