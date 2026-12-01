import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { INDIAN_STATES, getDistricts } from '../data/locations.ts';
import { BloodGroup, EmergencyPriority } from '../types/index.ts';
import { 
  ShieldAlert, 
  Hospital, 
  MapPin, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';

interface RequestBloodPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const RequestBloodPage: React.FC<RequestBloodPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  // Form State
  const [patientName, setPatientName] = useState('');
  const [requesterName, setRequesterName] = useState(user?.fullName || '');
  const [requesterPhone, setRequesterPhone] = useState(user?.phone || '');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [unitsRequired, setUnitsRequired] = useState<number>(2);
  const [state, setState] = useState('Karnataka');
  const [district, setDistrict] = useState('Bengaluru Urban');
  const [city, setCity] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [hospitalAddress, setHospitalAddress] = useState('');
  const [requiredDate, setRequiredDate] = useState(new Date().toISOString().split('T')[0]);
  const [requiredTime, setRequiredTime] = useState('Immediate / ASAP');
  const [emergencyPriority, setEmergencyPriority] = useState<EmergencyPriority>('Critical (<2 hrs)');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [confirmation, setConfirmation] = useState(false);

  const [districts, setDistricts] = useState(getDistricts('Karnataka'));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  const handleStateChange = (newState: string) => {
    setState(newState);
    const dList = getDistricts(newState);
    setDistricts(dList);
    setDistrict(dList.length > 0 ? dList[0].name : '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!confirmation) {
      setError('You must confirm that this is a genuine clinical requirement.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(localStorage.getItem('lifedrop_token') ? { Authorization: `Bearer ${localStorage.getItem('lifedrop_token')}` } : {})
        },
        body: JSON.stringify({
          patientName,
          requesterName,
          requesterPhone,
          bloodGroup,
          unitsRequired,
          state,
          district,
          city: city.trim() || district,
          hospitalName,
          hospitalAddress,
          requiredDate,
          requiredTime,
          emergencyPriority,
          additionalNotes,
          confirmation
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit request');
      setCreatedCode(data.confirmationNumber);
    } catch (err: any) {
      setError(err.message || 'Submission error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-xs font-bold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Emergency Blood Broadcast Form</span>
          </div>
          <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
            Request Blood for Patient
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto">
            Broadcast an urgent blood request to matching registered donors in your area and track fulfillment status.
          </p>
        </div>

        {/* Medical Availability Guarantee Warning */}
        <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-300 space-y-2">
          <div className="flex items-center gap-2 font-bold text-red-700 dark:text-red-300">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
            <span>Critical Emergency Notice</span>
          </div>
          <p className="leading-relaxed">
            LifeDrop is a voluntary donor-connection platform. <strong>LifeDrop does not guarantee donor availability or blood delivery.</strong> In life-critical situations, do not rely solely on this website—immediately contact your hospital's blood bank, nearest blood storage center, or dial <strong>108 / 104</strong>.
          </p>
        </div>

        {/* Form or Success Confirmation Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          {createdCode ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                  Blood Request Broadcasted!
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">
                  Your request has been logged and broadcasted to volunteer donors matching <strong className="text-red-600">{bloodGroup}</strong> in <strong className="text-neutral-900 dark:text-white">{district}, {state}</strong>.
                </p>
              </div>

              {/* Confirmation Tracking Number */}
              <div className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 max-w-sm mx-auto space-y-1">
                <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Your Request Tracking Number</p>
                <p className="text-2xl font-extrabold font-mono text-red-600 dark:text-red-400">
                  {createdCode}
                </p>
                <p className="text-[11px] text-neutral-500">
                  Save this number to track donor responses and update fulfillment.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('track-request', { trackingCode: createdCode })}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Track Live Status & Nearby Donors</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setCreatedCode(null);
                    setPatientName('');
                    setHospitalName('');
                  }}
                  className="px-4 py-2.5 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  Create Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {error && (
                <div className="p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Section 1: Patient & Urgency */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  1. Clinical Requirements & Urgency
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Required Blood Group *
                    </label>
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                      className="w-full px-3 py-2.5 text-xs font-extrabold text-red-600 dark:text-red-400 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-red-600"
                    >
                      <option value="A+">A Positive (A+)</option>
                      <option value="A-">A Negative (A-)</option>
                      <option value="B+">B Positive (B+)</option>
                      <option value="B-">B Negative (B-)</option>
                      <option value="AB+">AB Positive (AB+)</option>
                      <option value="AB-">AB Negative (AB-)</option>
                      <option value="O+">O Positive (O+)</option>
                      <option value="O-">O Negative (O-)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Units Required *
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={10}
                      value={unitsRequired}
                      onChange={(e) => setUnitsRequired(parseInt(e.target.value, 10))}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono focus:ring-2 focus:ring-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Emergency Urgency *
                    </label>
                    <select
                      value={emergencyPriority}
                      onChange={(e) => setEmergencyPriority(e.target.value as EmergencyPriority)}
                      className="w-full px-3 py-2.5 text-xs font-bold rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    >
                      <option value="Critical (<2 hrs)">Critical (Immediate &lt; 2 hrs)</option>
                      <option value="Urgent (<12 hrs)">Urgent (Within 12 hours)</option>
                      <option value="Standard (24-48 hrs)">Standard (Planned 24-48 hrs)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Patient Name / Age / Gender *
                    </label>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Rekha Murthy (Age 52, Female)"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                    <p className="text-[11px] text-neutral-400 mt-1">Shielded: Not exposed publicly on search engines.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Date & Time Needed *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        required
                        value={requiredDate}
                        onChange={(e) => setRequiredDate(e.target.value)}
                        className="w-full px-2 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                      />
                      <input
                        type="text"
                        value={requiredTime}
                        onChange={(e) => setRequiredTime(e.target.value)}
                        placeholder="e.g. 10:00 AM"
                        className="w-full px-2 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Hospital & Location */}
              <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  2. Hospital & Location Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      State *
                    </label>
                    <select
                      value={state}
                      onChange={(e) => handleStateChange(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    >
                      {INDIAN_STATES.map((s) => (
                        <option key={s.name} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      District *
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    >
                      {districts.map((d) => (
                        <option key={d.name} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      City / Area *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Koramangala or Davanagere"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Hospital Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={hospitalName}
                      onChange={(e) => setHospitalName(e.target.value)}
                      placeholder="e.g. Victoria Hospital or SSIMS Davanagere"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Hospital Address / Department / Ward *
                    </label>
                    <input
                      type="text"
                      required
                      value={hospitalAddress}
                      onChange={(e) => setHospitalAddress(e.target.value)}
                      placeholder="e.g. ICU Ward 3, 2nd Floor, Main Block"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Requester Details & Clinical Notes */}
              <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  3. Contact Person & Clinical Notes
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Requester Name (Attendant / Doctor) *
                    </label>
                    <input
                      type="text"
                      required
                      value={requesterName}
                      onChange={(e) => setRequesterName(e.target.value)}
                      placeholder="e.g. Dr. Rajesh or Anand (Brother)"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Requester Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={requesterPhone}
                      onChange={(e) => setRequesterPhone(e.target.value)}
                      placeholder="e.g. +91 98450 11223"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Clinical Notes / Surgery Reason / Doctor Prescription Details
                  </label>
                  <textarea
                    rows={3}
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    placeholder="e.g. Emergency bypass surgery scheduled for tomorrow morning. Replacement blood required for blood bank credit."
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Confirmation checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-700 dark:text-neutral-300">
                  <input
                    type="checkbox"
                    required
                    checked={confirmation}
                    onChange={(e) => setConfirmation(e.target.checked)}
                    className="mt-0.5 rounded border-neutral-300 text-red-600 focus:ring-red-600"
                  />
                  <span>
                    <strong>Confirmation of Authenticity:</strong> I confirm that this is a genuine clinical requirement for the stated patient and hospital. I understand that LifeDrop facilitates voluntary donations and does not replace emergency medical services.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldAlert className="w-4 h-4" />
                  {isSubmitting ? 'Submitting & Broadcasting...' : 'Submit Emergency Blood Request'}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
