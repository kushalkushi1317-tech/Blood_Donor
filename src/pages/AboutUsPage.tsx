import React from 'react';
import { LifeDropLogo } from '../components/LifeDropLogo.tsx';
import { ShieldCheck, Heart, Users, Award, MapPin, ArrowRight } from 'lucide-react';

interface AboutUsPageProps {
  onNavigate: (page: string) => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen py-16 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Hero Banner */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-xs font-bold">
            <Heart className="w-3.5 h-3.5 fill-red-600 text-red-600" />
            <span>Voluntary Healthcare Mission</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Saving Lives, One Drop at a Time
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            LifeDrop is a voluntary, non-commercial healthcare initiative founded in Karnataka, India, to ensure that no life is lost due to delays in finding compatible blood donors.
          </p>
        </div>

        {/* Mission & Vision Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Our Mission</h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              To build India's most responsive, trusted, and privacy-shielded blood donor discovery platform, enabling immediate coordination between emergency patient families and nearby willing donors.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Our Core Values</h3>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              We operate under the principles of zero-fee altruism, unconditional respect for donor data privacy, and strict adherence to the National Blood Policy prohibiting the sale or commercialization of blood.
            </p>
          </div>
        </div>

        {/* Karnataka Regional Focus */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-red-950/40 to-neutral-900 border border-red-900/60 text-white space-y-4">
          <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Karnataka & Regional Healthcare Network</span>
          </div>
          <h2 className="text-2xl font-bold">Bridging Rural & Urban Shortages</h2>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-3xl">
            From major metropolitan super-specialty hospitals in Bengaluru and Mysuru to regional district centers in Davanagere, Hubballi, Belagavi, Mangaluru, and Shivamogga, LifeDrop empowers communities to mobilize rapid voluntary blood donations close to where patients receive care.
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
            {['Bengaluru', 'Davanagere', 'Mysuru', 'Hubballi', 'Mangaluru', 'Shivamogga', 'Ballari', 'Belagavi', 'Tumakuru'].map((city) => (
              <span key={city} className="px-2.5 py-1 rounded bg-neutral-800/80 border border-neutral-700 text-neutral-200">
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* Leadership & Medical Advisors */}
        <div className="space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Medical Advisory Board</h3>
            <p className="text-xs text-neutral-500 mt-1">Guiding clinical safety and voluntary donation ethics</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold text-xl mx-auto">
                RK
              </div>
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Dr. Ramesh Kulkarni</h4>
              <p className="text-xs text-red-600 font-semibold">Chief Medical Director</p>
              <p className="text-[11px] text-neutral-500">Transfusion Medicine Specialist & Former District Blood Officer</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold text-xl mx-auto">
                SG
              </div>
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Dr. Shwetha Gopinath</h4>
              <p className="text-xs text-red-600 font-semibold">Clinical Hematologist</p>
              <p className="text-[11px] text-neutral-500">Thalassemia & Rare Blood Disorders Care Advisor</p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold text-xl mx-auto">
                VN
              </div>
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Vinay Narayanswamy</h4>
              <p className="text-xs text-red-600 font-semibold">Director of Volunteer Operations</p>
              <p className="text-[11px] text-neutral-500">Community Outreach & Red Cross Liaison</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-2xl bg-neutral-100 dark:bg-neutral-900 text-center space-y-4">
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Ready to Save a Life in Your City?</h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
            It takes just 3 minutes to register. Your availability could be the turning point for a patient in emergency surgery.
          </p>
          <button
            onClick={() => onNavigate('become-donor')}
            className="px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>Register as a Volunteer Donor</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
