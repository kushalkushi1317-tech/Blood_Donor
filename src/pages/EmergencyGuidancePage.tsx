import React from 'react';
import { 
  AlertTriangle, 
  PhoneCall, 
  ShieldCheck, 
  Hospital, 
  Droplet, 
  Check, 
  X, 
  ExternalLink,
  HeartPulse
} from 'lucide-react';

interface EmergencyGuidancePageProps {
  onNavigate: (page: string) => void;
}

export const EmergencyGuidancePage: React.FC<EmergencyGuidancePageProps> = ({ onNavigate }) => {
  // Blood compatibility matrix
  const compatibilityMatrix = [
    { recipient: 'O-', canReceiveFrom: ['O-'], canDonateTo: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], note: 'Universal Red Cell Donor' },
    { recipient: 'O+', canReceiveFrom: ['O-', 'O+'], canDonateTo: ['O+', 'A+', 'B+', 'AB+'], note: 'Most common blood type in India (~37%)' },
    { recipient: 'A-', canReceiveFrom: ['O-', 'A-'], canDonateTo: ['A-', 'A+', 'AB-', 'AB+'], note: 'Rare in South Asia (~0.5%)' },
    { recipient: 'A+', canReceiveFrom: ['O-', 'O+', 'A-', 'A+'], canDonateTo: ['A+', 'AB+'], note: 'Second most common (~22%)' },
    { recipient: 'B-', canReceiveFrom: ['O-', 'B-'], canDonateTo: ['B-', 'B+', 'AB-', 'AB+'], note: 'Very rare (~1.5%)' },
    { recipient: 'B+', canReceiveFrom: ['O-', 'O+', 'B-', 'B+'], canDonateTo: ['B+', 'AB+'], note: 'High frequency in India (~32%)' },
    { recipient: 'AB-', canReceiveFrom: ['O-', 'A-', 'B-', 'AB-'], canDonateTo: ['AB-', 'AB+'], note: 'Extremely rare (~0.3%)' },
    { recipient: 'AB+', canReceiveFrom: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], canDonateTo: ['AB+'], note: 'Universal Red Cell Recipient' },
  ];

  return (
    <div className="min-h-screen py-12 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Urgent Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-xs font-bold">
            <HeartPulse className="w-4 h-4 text-red-600 animate-pulse" />
            <span>Emergency Medical Transfusion Guidance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
            Emergency Blood Donation & Safety Protocol
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Essential instructions for patient families, trauma attendants, and voluntary blood donors facing urgent requirements.
          </p>
        </div>

        {/* 24/7 Helplines Action Bar */}
        <div className="p-6 sm:p-8 rounded-2xl bg-red-600 text-white shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-200">Immediate Crisis? Dial Now</p>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">National Emergency Health Hotlines</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <a href="tel:108" className="px-4 py-2.5 rounded-xl bg-white text-red-600 font-bold hover:bg-red-50 flex items-center gap-2 shadow-sm">
                <PhoneCall className="w-4 h-4" />
                <span>108 (Ambulance & Trauma)</span>
              </a>
              <a href="tel:104" className="px-4 py-2.5 rounded-xl bg-neutral-900 text-white font-bold hover:bg-neutral-800 flex items-center gap-2">
                <PhoneCall className="w-4 h-4" />
                <span>104 (Blood Bank Helpline)</span>
              </a>
            </div>
          </div>
          <p className="text-xs text-red-100 leading-relaxed">
            Under NBTC directives, state health helplines coordinate with certified blood storage centers and licensed blood banks to locate active units during critical surgeries and postpartum complications.
          </p>
        </div>

        {/* What To Do in a Trauma Emergency (Step-by-Step) */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              What To Do When Blood is Urgently Needed
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Standard clinical procedure for attendants and hospital coordinators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
              <span className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold text-sm">
                1
              </span>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                Obtain Requisition Form
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Ensure the treating surgeon or intensivist issues an official Blood Requisition Form specifying patient blood group, units, and blood component (Whole Blood, PRBC, FFP, Platelets).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
              <span className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold text-sm">
                2
              </span>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                Check In-House Hospital Stock
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Contact the hospital blood bank first to verify in-stock compatibility. Check the government e-RaktKosh portal for real-time district inventory before seeking replacement donors.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
              <span className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950 text-red-600 flex items-center justify-center font-bold text-sm">
                3
              </span>
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                Mobilize Volunteer Donors
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Use LifeDrop to broadcast an urgent request and contact nearby verified volunteers. Request donors to report directly to the hospital blood bank for pre-donation screening.
              </p>
            </div>
          </div>
        </div>

        {/* ABO & Rh Blood Compatibility Matrix */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              ABO & Rh Transfusion Compatibility Chart
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Red blood cell compatibility rules governed by ABO antigens and Rh(D) protein.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 text-neutral-400 uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4">Patient (Recipient)</th>
                  <th className="py-3 px-4">Compatible Donors (Can Receive From)</th>
                  <th className="py-3 px-4">Can Donate Red Cells To</th>
                  <th className="py-3 px-4">Clinical Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {compatibilityMatrix.map((item) => (
                  <tr key={item.recipient} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30">
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                        {item.recipient}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-neutral-800 dark:text-neutral-200">
                      {item.canReceiveFrom.join(', ')}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-neutral-600 dark:text-neutral-400">
                      {item.canDonateTo.join(', ')}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-500 text-[11px]">
                      {item.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mandatory Pre-Donation Tests & Screenings */}
        <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
          <h3 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span>Mandatory Tests Mandated by Drugs & Cosmetics Act</span>
          </h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            By Indian law, every unit of blood collected by a blood bank must undergo rigorous testing before release for patient infusion:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900 dark:text-white">HIV 1 & 2 Testing</p>
              <p className="text-[11px] text-neutral-500">Antibody/Antigen (ELISA / CLIA / NAT)</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900 dark:text-white">Hepatitis B & C</p>
              <p className="text-[11px] text-neutral-500">HBsAg and Anti-HCV screening</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900 dark:text-white">Syphilis (VDRL/RPR)</p>
              <p className="text-[11px] text-neutral-500">Treponema pallidum screening</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900 dark:text-white">Malaria Parasite</p>
              <p className="text-[11px] text-neutral-500">Blood smear or antigen rapid assay</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900 dark:text-white">ABO & Rh Cross-match</p>
              <p className="text-[11px] text-neutral-500">Major and minor serological cross-match</p>
            </div>
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 space-y-1">
              <p className="font-bold text-neutral-900 dark:text-white">Hemoglobin Screening</p>
              <p className="text-[11px] text-neutral-500">Minimum 12.5 g/dL verified on site</p>
            </div>
          </div>
        </div>

        {/* Emergency Guidance Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-neutral-100 dark:bg-neutral-900">
          <div>
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Need to Find Donors Now?</h4>
            <p className="text-xs text-neutral-500">Search voluntary donors across Karnataka and major metros.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('find-donors')}
              className="px-5 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl cursor-pointer"
            >
              Search Donors
            </button>
            <button
              onClick={() => onNavigate('request-blood')}
              className="px-5 py-2.5 text-xs font-bold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-800 cursor-pointer"
            >
              Broadcast Request
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
