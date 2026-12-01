import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { INDIAN_STATES, getDistricts } from '../data/locations.ts';
import { BloodGroup, AvailabilityStatus } from '../types/index.ts';
import { 
  HeartHandshake, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Lock, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  Droplet,
  Compass
} from 'lucide-react';

interface BecomeDonorPageProps {
  onNavigate: (page: string) => void;
}

export const BecomeDonorPage: React.FC<BecomeDonorPageProps> = ({ onNavigate }) => {
  const { registerDonor } = useAuth();

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [state, setState] = useState('Karnataka');
  const [district, setDistrict] = useState('Bengaluru Urban');
  const [city, setCity] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [availability, setAvailability] = useState<AvailabilityStatus>('Available');
  const [preferredContactMethod, setPreferredContactMethod] = useState<'Phone Call' | 'WhatsApp' | 'SMS' | 'In-App Request'>('Phone Call');
  const [consentSearch, setConsentSearch] = useState(true);
  const [consentTerms, setConsentTerms] = useState(false);
  const [coords, setCoords] = useState<{ lat?: number; lon?: number }>({});

  const [districts, setDistricts] = useState(getDistricts('Karnataka'));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleStateChange = (newState: string) => {
    setState(newState);
    const dList = getDistricts(newState);
    setDistricts(dList);
    setDistrict(dList.length > 0 ? dList[0].name : '');
  };

  const handleGetCoords = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!consentTerms) {
      setError('You must accept the Terms of Service and Privacy Policy.');
      return;
    }

    setIsSubmitting(true);
    const res = await registerDonor({
      fullName,
      email,
      phone,
      password,
      confirmPassword,
      bloodGroup,
      state,
      district,
      city: city.trim() || district,
      latitude: coords.lat,
      longitude: coords.lon,
      dateOfBirth,
      lastDonationDate: lastDonationDate || undefined,
      availability,
      preferredContactMethod,
      consentSearch,
      consentTerms
    });

    setIsSubmitting(false);

    if (!res.success) {
      setError(res.error || 'Registration failed');
    } else {
      setSuccess(true);
      setTimeout(() => {
        onNavigate('donor-dashboard');
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-xs font-bold">
            <Droplet className="w-3.5 h-3.5" />
            <span>Join the Voluntary Lifesaver Network</span>
          </div>
          <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
            Register as a Volunteer Blood Donor
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Your pledge helps patients in critical emergencies. We protect your privacy and only connect you when there is an authentic clinical requirement.
          </p>
        </div>

        {/* Medical disclaimer note */}
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 space-y-1">
          <div className="flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Important Medical Pre-condition</span>
          </div>
          <p className="leading-relaxed">
            Registering on LifeDrop registers you as a willing volunteer. LifeDrop does not declare anyone medically cleared. Final eligibility, hemoglobin check, and viral screening will be performed by certified doctors at the licensed hospital blood bank before donation.
          </p>
        </div>

        {/* Form Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          {success ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                Registration Successful!
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto">
                Thank you for becoming a volunteer blood donor. Redirecting you to your Donor Dashboard...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {error && (
                <div className="p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Section 1: Personal & Contact */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  1. Personal & Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ramesh Chandra"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Mobile Number (With WhatsApp / SMS) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98450 12345"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. ramesh@example.com"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Date of Birth (Must be 18 to 65) *
                    </label>
                    <input
                      type="date"
                      required
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      max="2008-01-01"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Password (min 6 characters) *
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Blood & Clinical Availability */}
              <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  2. Blood Group & Donation Status
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Blood Group *
                    </label>
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                      className="w-full px-3 py-2.5 text-xs font-bold rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-red-600 dark:text-red-400 focus:ring-2 focus:ring-red-600"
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
                      Current Availability *
                    </label>
                    <select
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    >
                      <option value="Available">Available (Ready to donate)</option>
                      <option value="Temporarily Unavailable">Temporarily Unavailable (Travel / Recent illness)</option>
                      <option value="Unavailable">Unavailable</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Preferred Contact Method
                    </label>
                    <select
                      value={preferredContactMethod}
                      onChange={(e) => setPreferredContactMethod(e.target.value as any)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    >
                      <option value="Phone Call">Direct Phone Call</option>
                      <option value="WhatsApp">WhatsApp Message</option>
                      <option value="SMS">SMS Text</option>
                      <option value="In-App Request">In-App Notification Only</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Date of Last Donation (If applicable)
                  </label>
                  <input
                    type="date"
                    value={lastDonationDate}
                    onChange={(e) => setLastDonationDate(e.target.value)}
                    className="w-full sm:w-1/2 px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">
                    Males should wait 90 days and females 120 days between whole blood donations.
                  </p>
                </div>
              </div>

              {/* Section 3: Location Support */}
              <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                    3. Location & Coverage Area
                  </h3>
                  <button
                    type="button"
                    onClick={handleGetCoords}
                    className="inline-flex items-center gap-1 text-xs text-red-600 dark:text-red-400 font-semibold hover:underline cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>{coords.lat ? 'Coordinates Captured ✓' : 'Attach GPS Pin'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      State *
                    </label>
                    <select
                      value={state}
                      onChange={(e) => handleStateChange(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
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
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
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
                      placeholder="e.g. Koramangala or Davanagere City"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Privacy & Legal Consent */}
              <div className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800 text-xs">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentSearch}
                    onChange={(e) => setConsentSearch(e.target.checked)}
                    className="mt-0.5 rounded border-neutral-300 text-red-600 focus:ring-red-600"
                  />
                  <span className="text-neutral-700 dark:text-neutral-300">
                    <strong>Search Visibility Consent:</strong> I agree to allow my blood group, city, district, and display name to be discovered by families and hospitals searching for donors on LifeDrop. (You can withdraw this consent at any time from your dashboard).
                  </span>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consentTerms}
                    onChange={(e) => setConsentTerms(e.target.checked)}
                    className="mt-0.5 rounded border-neutral-300 text-red-600 focus:ring-red-600"
                  />
                  <span className="text-neutral-700 dark:text-neutral-300">
                    I agree to the <button type="button" onClick={() => onNavigate('terms')} className="text-red-600 underline font-semibold">Terms of Service</button> and <button type="button" onClick={() => onNavigate('privacy-policy')} className="text-red-600 underline font-semibold">Privacy Policy</button>. I understand that donation is voluntary and non-remunerated in compliance with Indian National Blood Policy.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/30 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Registering...' : 'Complete Volunteer Registration'}
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
