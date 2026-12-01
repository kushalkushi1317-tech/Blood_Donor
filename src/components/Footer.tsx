import React from 'react';
import { LifeDropLogo } from './LifeDropLogo.tsx';
import { PhoneCall, AlertTriangle, ShieldCheck, Heart, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-neutral-900 text-neutral-300 border-t border-neutral-800 transition-colors">
      {/* Emergency Guidance Banner Strip */}
      <div className="bg-red-950/80 border-b border-red-900/60 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-red-200">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>
              <strong>Emergency Medical Notice:</strong> If you are in immediate need of rare blood or trauma care, immediately call national emergency helplines.
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0 font-mono text-white text-xs">
            <span className="flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-red-400" />
              National Emergency: <strong className="text-red-400">112 / 108</strong>
            </span>
            <span className="hidden sm:inline text-neutral-600">|</span>
            <span className="flex items-center gap-1.5">
              Health Helpline: <strong className="text-red-400">104</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <LifeDropLogo size="md" className="brightness-125" />
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              LifeDrop is an emergency voluntary blood donor connection platform dedicated to bridging critical shortages across Karnataka and India. We connect families in need with verified, willing donors while strictly guarding donor privacy.
            </p>
            <div className="flex items-center gap-3 text-xs text-neutral-400 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Zero-fee, non-remunerated voluntary donor initiative.</span>
            </div>
            <div className="text-xs text-neutral-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span>Headquartered in Bengaluru & Davanagere, Karnataka, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white">Platform</p>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <button onClick={() => onNavigate('find-donors')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Find Blood Donors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('become-donor')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Register as Donor
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('request-blood')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Request Blood
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('track-request')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Track Blood Request
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('emergency-guidance')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Blood Compatibility Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Safety & Legal */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white">Trust & Policies</p>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <button onClick={() => onNavigate('privacy-policy')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Privacy Policy & PII
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Terms of Service
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('emergency-guidance')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Medical Safety Disclaimers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Medical Advisory Board
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Hospital Partnerships
                </button>
              </li>
            </ul>
          </div>

          {/* Official Helplines */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white">Verified Resources</p>
            <div className="space-y-2.5 text-xs text-neutral-400">
              <div className="p-2.5 rounded-lg bg-neutral-800/80 border border-neutral-700/60 space-y-1">
                <p className="font-semibold text-neutral-200">e-RaktKosh Portal</p>
                <p className="text-[11px] text-neutral-400">Ministry of Health & Family Welfare</p>
                <a 
                  href="https://eraktkosh.mohfw.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-medium"
                >
                  eraktkosh.mohfw.gov.in <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="p-2.5 rounded-lg bg-neutral-800/80 border border-neutral-700/60 space-y-1">
                <p className="font-semibold text-neutral-200">Red Cross Blood Bank</p>
                <p className="text-[11px] text-neutral-400">National Blood Bank HQ</p>
                <span className="font-mono text-neutral-200">011-23711551</span>
              </div>
            </div>
          </div>

        </div>

        {/* Medical Liability Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-neutral-800 space-y-4">
          <p className="text-xs text-neutral-300 leading-relaxed text-center sm:text-left">
            <strong>Medical Disclaimer:</strong> LifeDrop is a voluntary discovery and connection platform. LifeDrop does not store blood, operate a blood bank, or provide medical clearance. Final compatibility testing, serological screening, cross-matching, and transfusion authorization MUST always be conducted in accordance with the National Blood Transfusion Council (NBTC) guidelines by licensed blood banks and certified medical personnel.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 pt-2">
            <p>© {new Date().getFullYear()} LifeDrop – Blood Donor Finder. Built for voluntary emergency healthcare support.</p>
            <div className="flex items-center gap-1 text-neutral-300">
              <span>Made with</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span>for patient care</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
