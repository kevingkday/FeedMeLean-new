import React, { useEffect } from 'react';

export type LegalDocType = 'privacy' | 'terms';

interface LegalPageProps {
  doc: LegalDocType;
  onNavigate: (path: '/' | '/privacy' | '/terms') => void;
}

const EFFECTIVE_DATE = 'December 1, 2026';
const CONTACT_EMAIL = 'support@feedmelean.com';

export const LegalPage: React.FC<LegalPageProps> = ({ doc, onNavigate }) => {
  const isPrivacy = doc === 'privacy';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = isPrivacy
      ? 'Privacy Policy — FeedMeLean'
      : 'Terms of Service — FeedMeLean';
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const targetCanonical = isPrivacy
      ? 'https://feedmelean.com/privacy'
      : 'https://feedmelean.com/terms';
    if (canonicalEl) {
      canonicalEl.href = targetCanonical;
    }
    return () => {
      document.title = 'FeedMeLean — Reach Your Target Body Fat';
      if (canonicalEl) {
        canonicalEl.href = 'https://feedmelean.com/';
      }
    };
  }, [isPrivacy]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: '/' | '/privacy' | '/terms'
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-xs">
              FL
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              FeedMe<span className="text-blue-600">Lean</span>
            </span>
          </a>

          <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Legal Navigation">
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
                isPrivacy
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition ${
                !isPrivacy
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Terms of Service
            </a>
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition"
            >
              Back to App
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 sm:py-12">
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-slate-200 pb-5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
              FeedMeLean Legal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Effective Date: {EFFECTIVE_DATE} · Applies to FeedMeLean (feedmelean.com)
            </p>
          </div>

          {isPrivacy ? <PrivacyPolicyContent /> : <TermsOfServiceContent />}
        </article>
      </main>

      <footer className="bg-slate-50 py-6 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} FeedMeLean. All rights reserved.</span>
          <div className="flex items-center gap-4 font-semibold">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-blue-600"
            >
              Home
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              className="hover:text-blue-600"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              className="hover:text-blue-600"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const PrivacyPolicyContent: React.FC = () => (
  <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
    <p>
      FeedMeLean (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy.
      This Privacy Policy explains what information we collect, how we use and protect it, how we
      handle Google Account data when you sign in with Google, and the choices you have regarding
      your data when using FeedMeLean.
    </p>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        1. Information We Collect
      </h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong className="text-slate-900">Account Information:</strong> Your email address,
          securely hashed password (if you register with email and password), account role, and
          account timestamps (creation and last login).
        </li>
        <li>
          <strong className="text-slate-900">Google Sign-In Data:</strong> If you choose to sign in
          using Google OAuth / Google Identity Services, we receive your verified email address from
          Google&rsquo;s ID token solely to create or authenticate your FeedMeLean account. We do
          not request access to your Google Drive, Gmail, Calendar, Contacts, or other Google
          workspace data.
        </li>
        <li>
          <strong className="text-slate-900">Profile &amp; Body-Composition Data:</strong> Details
          you voluntarily provide in Settings or Progress, such as age, sex, height, weight logs,
          activity level, current and target body-fat percentages, calorie deficit, protein target,
          unit preference, and timezone.
        </li>
        <li>
          <strong className="text-slate-900">Nutrition &amp; Meal Logs:</strong> Meal descriptions,
          calories, macronutrients (protein, carbs, fat), saved quick-access meals, and optional
          meal photos you submit for AI nutrition analysis. Meal photos are processed in real time
          to estimate nutritional values and are not permanently stored in our database.
        </li>
        <li>
          <strong className="text-slate-900">Technical &amp; Usage Data:</strong> Essential
          HTTP-only session cookies required to keep you signed in, IP-based rate-limiting counters
          to prevent abuse, and basic aggregated website analytics via Google Analytics.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>Authenticate your account, maintain your active session, and support password resets.</li>
        <li>
          Calculate your personalized body-composition metrics (such as lean body mass, daily
          calorie and protein targets, and 7-day rolling weight trends).
        </li>
        <li>
          Analyze natural-language meal descriptions, optional meal photos, and body-fat estimation
          inputs using AI services.
        </li>
        <li>Protect the service against spam, unauthorized access, and abuse.</li>
        <li>Monitor service reliability and improve FeedMeLean features.</li>
      </ul>
      <p>
        We do <strong className="text-slate-900">not</strong> sell your personal information, health
        data, or Google user data to third parties, and we do not use your personal data for
        third-party advertising.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        3. Google API Services User Data Policy (Limited Use)
      </h2>
      <p>
        FeedMeLean&rsquo;s use and transfer to any other app of information received from Google
        APIs adheres to the{' '}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. Specifically, we only use your verified Google
        email address to sign you into FeedMeLean and associate your saved meals and progress with
        your account. We never transfer Google user data to advertisers, data brokers, or
        generalized AI/ML model training pipelines.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        4. Third-Party Service Providers
      </h2>
      <p>
        To operate FeedMeLean, we rely on trusted infrastructure and API providers that process data
        strictly on our behalf:
      </p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong className="text-slate-900">Cloudflare:</strong> Application hosting (Cloudflare
          Workers) and database storage (Cloudflare D1).
        </li>
        <li>
          <strong className="text-slate-900">AI Nutrition Analysis Providers (e.g., OpenAI):</strong>{' '}
          Processes meal descriptions, optional meal photos, and non-identifying profile stats when
          you explicitly trigger AI meal analysis, body-fat estimation, or plan suggestions.
        </li>
        <li>
          <strong className="text-slate-900">Google:</strong> Provides Google Sign-In authentication
          and optional spam protection (reCAPTCHA) as well as Google Analytics for aggregated site
          traffic metrics.
        </li>
        <li>
          <strong className="text-slate-900">Resend:</strong> Delivers transactional password-reset
          emails when requested.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        5. Data Retention &amp; Account Deletion
      </h2>
      <p>
        We retain your account, profile, meal logs, and weight logs only for as long as your account
        remains active. You can permanently delete your account at any time from inside the app via{' '}
        <strong className="text-slate-900">Settings → Delete Account</strong>. Deleting your account
        immediately removes your user record, profile, meal logs, saved meals, weight logs, active
        sessions, and password reset tokens from our database.
      </p>
      <p>
        If you signed in with Google, you may also revoke FeedMeLean&rsquo;s access at any time in
        your{' '}
        <a
          href="https://myaccount.google.com/permissions"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          Google Account Third-Party Access settings
        </a>
        .
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        6. Security
      </h2>
      <p>
        We use HTTPS encryption in transit, salted cryptographic password hashing, HTTP-only session
        cookies, and strict access controls to protect your information. While no online service can
        guarantee absolute security, we take reasonable technical measures to safeguard your data.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        7. Children&rsquo;s Privacy
      </h2>
      <p>
        FeedMeLean is not intended for children under the age of 13 (or the minimum digital consent
        age in your jurisdiction), and we do not knowingly collect personal information from
        children.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        8. Changes to This Policy &amp; Contact Us
      </h2>
      <p>
        We may update this Privacy Policy periodically. Any updates will be posted on this page with
        a revised effective date. If you have questions or data deletion requests, contact us at{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-blue-600 hover:underline font-medium"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </section>
  </div>
);

const TermsOfServiceContent: React.FC = () => (
  <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
    <p>
      Welcome to FeedMeLean. By accessing or using FeedMeLean (the &ldquo;Service&rdquo;), you
      agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to
      these Terms, please do not use the Service.
    </p>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        1. Description of Service
      </h2>
      <p>
        FeedMeLean is a web-based nutrition and body-composition tracking application that allows
        users to log meals, estimate calories and macronutrients using AI, track weight trends, and
        monitor progress toward body-fat percentage goals.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        2. Health &amp; Medical Disclaimer
      </h2>
      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
        <strong>Important:</strong> FeedMeLean is provided for informational and personal tracking
        purposes only and does <strong>not</strong> provide medical, clinical, or dietetic advice.
        Calorie counts, macronutrient breakdowns, body-fat percentage estimates, and suggested
        calorie deficits are approximations—including AI-generated estimates—and may contain errors.
        Always consult a qualified physician or registered dietitian before making significant
        changes to your diet, exercise routine, or body weight.
      </div>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        3. Accounts &amp; Google Sign-In
      </h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          You must be at least 13 years old (or the minimum legal age in your jurisdiction) to
          create an account.
        </li>
        <li>
          You may register with an email address and password or authenticate via Google Sign-In. You
          are responsible for maintaining the security of your credentials and for all activity
          occurring under your account.
        </li>
        <li>
          You agree to provide accurate account information and to notify us promptly of any
          unauthorized use of your account.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        4. Acceptable Use
      </h2>
      <p>You agree not to:</p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          Use the Service for any unlawful purpose or attempt to disrupt, overload, or bypass
          rate limits or security controls.
        </li>
        <li>
          Upload malicious files, automated scraping traffic, or abusive content through the meal
          logging or AI analysis endpoints.
        </li>
        <li>
          Attempt to access another user&rsquo;s account, data, or administrative interfaces without
          authorization.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        5. AI-Generated Estimates
      </h2>
      <p>
        FeedMeLean uses third-party artificial intelligence models to estimate nutritional values
        from text or photos and to offer general body-fat or calorie-plan approximations. AI outputs
        are automated estimates and are not guaranteed to be accurate, complete, or suitable for
        specific medical or allergen requirements. You are solely responsible for reviewing and
        adjusting logged values.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        6. Account Termination
      </h2>
      <p>
        You may delete your account at any time in <strong className="text-slate-900">Settings</strong>.
        We reserve the right to suspend or terminate accounts that violate these Terms, abuse API
        resources, or compromise the security of the Service.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        7. Disclaimer of Warranties &amp; Limitation of Liability
      </h2>
      <p>
        The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
        without warranties of any kind, whether express or implied, including implied warranties of
        merchantability, fitness for a particular purpose, or non-infringement. To the fullest
        extent permitted by law, FeedMeLean and its operators shall not be liable for any indirect,
        incidental, special, consequential, or punitive damages, or any loss of data or health
        outcomes arising from your use of the Service.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-base sm:text-lg font-bold text-slate-900">
        8. Changes to Terms &amp; Contact
      </h2>
      <p>
        We may revise these Terms from time to time. Continued use of the Service after changes are
        posted constitutes your acceptance of the updated Terms. For questions regarding these
        Terms, please contact{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-blue-600 hover:underline font-medium"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </section>
  </div>
);
