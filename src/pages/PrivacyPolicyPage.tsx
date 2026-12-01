import React from 'react';
import { ShieldCheck, Lock, EyeOff, UserX, FileText } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onNavigate: (page: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen py-16 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Digital Personal Data Protection (DPDP) Act 2023 Compliance</span>
          </div>
          <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
            LifeDrop Privacy & Medical Data Shield Policy
          </h1>
          <p className="text-xs text-neutral-500">
            Last updated: October 2026 · Effective across Karnataka & India
          </p>
        </div>

        {/* Content sections */}
        <div className="space-y-8 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-red-600" />
              <span>1. Our Fundamental Commitment to Donor Privacy</span>
            </h2>
            <p>
              At LifeDrop, we believe that voluntary blood donors are humanitarian lifesavers who must never be subjected to unwanted marketing calls, harassment, spam, or public exposure of their private phone numbers and addresses.
            </p>
            <p>
              We adhere strictly to the Indian <strong>Digital Personal Data Protection (DPDP) Act 2023</strong> and international healthcare data privacy principles. We collect only what is strictly necessary to enable emergency donor matching.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-red-600" />
              <span>2. The Privacy-Shielded Contact Request Mechanism</span>
            </h2>
            <p>
              Unlike traditional phone directories, <strong>LifeDrop never publishes your phone number or exact address in public search results</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-neutral-500">
              <li>Public searches only display your first name and initial, blood group, city, district, and last-confirmed availability.</li>
              <li>When a patient requires blood, they must submit an official contact request detailing the patient name, hospital, and clinical urgency.</li>
              <li>You receive an in-dashboard notification and review the request. <strong>Your phone number is revealed to the requester ONLY if you explicitly click "Accept & Share Contact".</strong></li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              3. Information We Collect
            </h2>
            <div className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2 text-xs">
              <p><strong>Account Data:</strong> Full legal name, verified email address, mobile number, cryptographic password hash (PBKDF2 salted, never stored in plain text).</p>
              <p><strong>Clinical Donor Attributes:</strong> ABO and Rh blood group, date of birth (for age verification 18-65), date of last blood donation, preferred contact channel.</p>
              <p><strong>Location Coordinates:</strong> State, district, and city/locality. Approximate GPS coordinates are used exclusively for distance sorting and are never exposed as exact street addresses.</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
              <UserX className="w-4 h-4 text-red-600" />
              <span>4. Right to Withdraw Consent & Complete Account Deletion</span>
            </h2>
            <p>
              Your consent is 100% voluntary. You may at any moment:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-neutral-500">
              <li>Toggle your search visibility off from your Donor Dashboard to pause new incoming requests.</li>
              <li>Mark your availability as "Temporarily Unavailable" (e.g. after travel or vaccination).</li>
              <li>Execute <strong>"Delete Donor Account"</strong> to permanently purge your profile, location data, and contact history from our production databases.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              5. Non-Commercialization Guarantee
            </h2>
            <p>
              LifeDrop will never sell, lease, or monetize user data. Blood donor data is never shared with third-party advertisers, insurance agencies, pharmaceutical marketing companies, or loan providers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              6. Data Protection Officer (DPO)
            </h2>
            <p className="text-xs">
              For any privacy inquiries or data rights requests, contact our designated Data Protection Officer at: <strong className="font-mono text-neutral-900 dark:text-white">privacy@lifedrop.org</strong>.
            </p>
          </section>

        </div>

        <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <button
            onClick={() => onNavigate('terms')}
            className="text-xs font-bold text-red-600 hover:underline"
          >
            Read Terms & Conditions →
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
          >
            Return to Homepage
          </button>
        </div>

      </div>
    </div>
  );
};
