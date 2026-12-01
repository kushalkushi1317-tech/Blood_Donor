import React from 'react';
import { AlertTriangle, ShieldCheck, Scale, FileCheck } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen py-16 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-xs font-bold">
            <Scale className="w-3.5 h-3.5" />
            <span>Legal Disclaimers & Transfusion Standards</span>
          </div>
          <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
            LifeDrop Terms of Service & Medical Disclaimer
          </h1>
          <p className="text-xs text-neutral-500">
            Last updated: October 2026 · Governing all LifeDrop platform operations
          </p>
        </div>

        {/* Content sections */}
        <div className="space-y-8 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          
          <section className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 space-y-2">
            <h2 className="text-sm font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>CRITICAL MEDICAL SAFETY NOTICE & LIMITATION OF LIABILITY</span>
            </h2>
            <p className="text-xs leading-relaxed">
              <strong>LifeDrop is not a blood bank, medical clinic, or blood storage facility.</strong> LifeDrop does not harvest, test, process, store, transport, or sell human blood or blood components. LifeDrop is strictly an online voluntary communication and discovery platform connecting voluntary donors with patient attendants and hospitals.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              1. Non-Guarantee of Donor Availability
            </h3>
            <p>
              LifeDrop provides an active listing of registered volunteer donors. However, <strong>LifeDrop cannot and does not guarantee that any registered donor will be reachable, available, willing, or medically fit to donate</strong> at the specific hour or location required.
            </p>
            <p>
              In life-critical emergency trauma situations, attendants and clinical staff must never rely exclusively on LifeDrop. You must immediately notify hospital emergency personnel, activate the hospital blood bank's emergency reserves, and dial <strong>108 / 104</strong>.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              2. Absolute Prohibition of Commercial Blood Sales
            </h3>
            <p>
              In strict compliance with the Supreme Court of India ruling (Common Cause vs. Union of India, 1996) and the Drugs and Cosmetics Act, 1940:
            </p>
            <div className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1.5 text-xs text-red-700 dark:text-red-400 font-semibold">
              <p>• Commercial blood trading, buying, or paying any donor a monetary fee is STRICTLY ILLEGAL in India.</p>
              <p>• Any user or donor found demanding money, compensation, or gifts will have their profile terminated immediately and reported to law enforcement authorities.</p>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              3. Mandatory Blood Bank Testing & Clinical Clearance
            </h3>
            <p>
              A donor's presence on LifeDrop does not constitute medical clearance. <strong>Every voluntary donor must be individually evaluated and cleared by a registered medical practitioner at the licensed blood bank</strong> prior to phlebotomy.
            </p>
            <p>
              Licensed blood bank personnel are exclusively responsible for conducting:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-neutral-500">
              <li>Donor hemoglobin and vital signs verification.</li>
              <li>ABO and Rh(D) forward and reverse blood grouping.</li>
              <li>Pre-transfusion serological cross-matching.</li>
              <li>Mandatory screening for Transfusion-Transmissible Infections (TTIs) including HIV 1/2, Hepatitis B (HBsAg), Hepatitis C (Anti-HCV), Syphilis, and Malaria.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              4. Code of Conduct for Donors and Requesters
            </h3>
            <p>
              Users agree to provide accurate, honest, and up-to-date information. Misrepresenting patient requirements, filing fabricated blood requests, or utilizing contact details for non-medical solicitation will result in permanent platform suspension.
            </p>
          </section>

        </div>

        <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
          <button
            onClick={() => onNavigate('privacy-policy')}
            className="text-xs font-bold text-red-600 hover:underline"
          >
            ← View Privacy Policy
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
