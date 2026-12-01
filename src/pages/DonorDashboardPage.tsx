import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { ContactRequest, AvailabilityStatus } from '../types/index.ts';
import { INDIAN_STATES, getDistricts } from '../data/locations.ts';
import { 
  Droplet, 
  MapPin, 
  Calendar, 
  Phone, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  LogOut, 
  Save, 
  Trash2,
  Bell
} from 'lucide-react';

interface DonorDashboardPageProps {
  onNavigate: (page: string) => void;
}

export const DonorDashboardPage: React.FC<DonorDashboardPageProps> = ({ onNavigate }) => {
  const { user, donorProfile, updateDonorProfile, deleteDonorAccount, authFetch } = useAuth();
  
  // Tab
  const [activeTab, setActiveTab] = useState<'requests' | 'profile' | 'history' | 'settings'>('requests');

  // Contact Requests
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState(true);

  // Profile Form
  const [availability, setAvailability] = useState<AvailabilityStatus>(donorProfile?.availability || 'Available');
  const [preferredContact, setPreferredContact] = useState(donorProfile?.preferredContactMethod || 'Phone Call');
  const [state, setState] = useState(donorProfile?.state || 'Karnataka');
  const [district, setDistrict] = useState(donorProfile?.district || 'Bengaluru Urban');
  const [city, setCity] = useState(donorProfile?.city || '');
  const [lastDonationDate, setLastDonationDate] = useState(donorProfile?.lastDonationDate || '');
  const [totalDonations, setTotalDonations] = useState(donorProfile?.totalDonations || 0);
  const [consentSearch, setConsentSearch] = useState(donorProfile?.consentSearch ?? true);

  const [districts, setDistricts] = useState(getDistricts(state));
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (donorProfile) {
      setAvailability(donorProfile.availability);
      setPreferredContact(donorProfile.preferredContactMethod);
      setState(donorProfile.state);
      setDistrict(donorProfile.district);
      setCity(donorProfile.city);
      setLastDonationDate(donorProfile.lastDonationDate || '');
      setTotalDonations(donorProfile.totalDonations);
      setConsentSearch(donorProfile.consentSearch);
      setDistricts(getDistricts(donorProfile.state));
    }
  }, [donorProfile]);

  const fetchContactRequests = async () => {
    setIsLoadingRequests(true);
    try {
      const res = await authFetch('/api/donor/contact-requests');
      const data = await res.json();
      if (res.ok) {
        setContactRequests(data || []);
      }
    } catch (err) {
      console.error('Error fetching contact requests:', err);
    } finally {
      setIsLoadingRequests(false);
    }
  };

  useEffect(() => {
    fetchContactRequests();
  }, []);

  const handleQuickAvailabilityChange = async (newStatus: AvailabilityStatus) => {
    setAvailability(newStatus);
    const res = await updateDonorProfile({ availability: newStatus });
    if (res.success) {
      setSaveMessage(`Status updated to ${newStatus}`);
      setTimeout(() => setSaveMessage(null), 3000);
    }
  };

  const handleRespondToRequest = async (requestId: string, status: 'Accepted' | 'Declined') => {
    try {
      const res = await authFetch(`/api/donor/contact-requests/${requestId}/respond`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchContactRequests();
      }
    } catch {
      alert('Error updating contact response');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage(null);

    const res = await updateDonorProfile({
      availability,
      preferredContactMethod: preferredContact as any,
      state,
      district,
      city,
      lastDonationDate,
      totalDonations: Number(totalDonations),
      consentSearch
    });

    setIsSaving(false);
    if (res.success) {
      setSaveMessage('Donor profile updated successfully!');
      setTimeout(() => setSaveMessage(null), 4000);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to withdraw your donor profile? Your records will be deleted and you will no longer appear in search results.')) {
      await deleteDonorAccount();
      onNavigate('home');
    }
  };

  if (!donorProfile && user?.role !== 'donor') {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <p className="text-base font-bold text-neutral-800 dark:text-neutral-200">
            You do not have a volunteer donor profile registered.
          </p>
          <button
            onClick={() => onNavigate('become-donor')}
            className="px-5 py-2.5 text-xs font-bold text-white bg-red-600 rounded-xl"
          >
            Register as a Donor
          </button>
        </div>
      </div>
    );
  }

  // Calculate next eligible donation date (approx 90 days after last donation)
  let nextEligibleDate = 'Eligible Now';
  if (lastDonationDate) {
    const lastDate = new Date(lastDonationDate);
    const nextDate = new Date(lastDate.getTime() + 90 * 24 * 60 * 60 * 1000);
    const today = new Date();
    if (nextDate > today) {
      nextEligibleDate = nextDate.toLocaleDateString('en-IN', { dateStyle: 'medium' });
    }
  }

  return (
    <div className="min-h-screen py-10 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Profile Summary Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-red-600 text-white flex items-center justify-center font-mono font-extrabold text-2xl shadow-md shadow-red-600/30 shrink-0">
              {donorProfile?.bloodGroup || 'O+'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-neutral-900 dark:text-white">
                  {donorProfile?.fullName}
                </h1>
                {donorProfile?.isVerified && (
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                )}
              </div>
              <p className="text-xs text-neutral-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span>{donorProfile?.city}, {donorProfile?.district}, {donorProfile?.state}</span>
              </p>
              <p className="text-xs text-neutral-500">
                Registered Contact: <strong className="font-mono text-neutral-700 dark:text-neutral-300">{donorProfile?.phone}</strong> (Privacy Shielded)
              </p>
            </div>
          </div>

          {/* Quick Availability Status Selector */}
          <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-2">
            <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              Live Donation Availability Status:
            </p>
            <div className="flex items-center gap-1.5">
              {(['Available', 'Temporarily Unavailable', 'Unavailable'] as AvailabilityStatus[]).map((status) => (
                <button
                  key={status}
                  onClick={() => handleQuickAvailabilityChange(status)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    availability === status
                      ? status === 'Available'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-amber-600 text-white shadow-sm'
                      : 'bg-white dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
            {saveMessage && (
              <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                ✓ {saveMessage}
              </p>
            )}
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-1 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'requests'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Emergency Contact Requests</span>
            {contactRequests.filter((r) => r.status === 'Pending').length > 0 && (
              <span className="w-5 h-5 rounded-full bg-white text-red-600 text-xs flex items-center justify-center font-bold font-mono">
                {contactRequests.filter((r) => r.status === 'Pending').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            Edit Profile & Location
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            Donation Activity & Health
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            Privacy & Settings
          </button>
        </div>

        {/* TAB 1: CONTACT REQUESTS */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                  Incoming Patient Emergency Requests
                </h2>
                <p className="text-xs text-neutral-500">
                  Review verified requests. Accept to reveal your phone number to the patient's attendant.
                </p>
              </div>
            </div>

            {isLoadingRequests ? (
              <div className="p-8 text-center text-xs text-neutral-500">Loading requests...</div>
            ) : contactRequests.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-neutral-400 mx-auto" />
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  No Pending Contact Requests
                </h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  When a patient or hospital in {donorProfile?.city || donorProfile?.district} requests blood of your type, you will receive an alert here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contactRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold font-mono">
                          Need: {req.bloodGroup}
                        </span>
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white mt-1">
                          Patient: {req.patientName}
                        </h4>
                        <p className="text-xs text-neutral-500">{req.hospitalName}</p>
                      </div>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                        req.status === 'Accepted'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : req.status === 'Declined'
                          ? 'bg-neutral-200 text-neutral-600'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      }`}>
                        {req.status}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 text-xs text-neutral-700 dark:text-neutral-300 italic">
                      "{req.message}"
                    </div>

                    <div className="text-xs text-neutral-500 space-y-1">
                      <p>Requester: <strong className="text-neutral-800 dark:text-neutral-200">{req.requesterName}</strong></p>
                      <p>Requester Mobile: <strong className="font-mono text-neutral-800 dark:text-neutral-200">{req.requesterPhone}</strong></p>
                    </div>

                    {req.status === 'Pending' && (
                      <div className="pt-2 flex items-center gap-2">
                        <button
                          onClick={() => handleRespondToRequest(req.id, 'Accepted')}
                          className="flex-1 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                        >
                          Accept & Share Contact
                        </button>
                        <button
                          onClick={() => handleRespondToRequest(req.id, 'Declined')}
                          className="py-2 px-3 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROFILE & LOCATION */}
        {activeTab === 'profile' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              Edit Volunteer Profile & Coverage
            </h2>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    State
                  </label>
                  <select
                    value={state}
                    onChange={(e) => {
                      setState(e.target.value);
                      const dList = getDistricts(e.target.value);
                      setDistricts(dList);
                      setDistrict(dList.length > 0 ? dList[0].name : '');
                    }}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s.name} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    District
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  >
                    {districts.map((d) => (
                      <option key={d.name} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    City / Locality
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Preferred Contact Method
                  </label>
                  <select
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  >
                    <option value="Phone Call">Phone Call</option>
                    <option value="WhatsApp">WhatsApp Message</option>
                    <option value="SMS">SMS Text</option>
                    <option value="In-App Request">In-App Notification Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Total Lifetime Blood Donations
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={totalDonations}
                    onChange={(e) => setTotalDonations(parseInt(e.target.value, 10) || 0)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? 'Saving Changes...' : 'Save Profile Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: DONATION ACTIVITY & HEALTH */}
        {activeTab === 'history' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              Donation Activity & Eligibility Calculator
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-1">
                <p className="text-xs text-neutral-500">Lifetime Donations</p>
                <p className="text-2xl font-bold font-mono text-neutral-900 dark:text-white">{donorProfile?.totalDonations || 0}</p>
                <p className="text-[11px] text-emerald-600">~{((donorProfile?.totalDonations || 0) * 3)} lives impacted</p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-1">
                <p className="text-xs text-neutral-500">Last Donation Date</p>
                <p className="text-lg font-bold font-mono text-neutral-900 dark:text-white">{lastDonationDate || 'Not recorded'}</p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-1">
                <p className="text-xs text-neutral-500">Next Eligible Date</p>
                <p className="text-lg font-bold font-mono text-red-600 dark:text-red-400">{nextEligibleDate}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-300 space-y-2">
              <p className="font-bold text-neutral-900 dark:text-white">Log a New Donation:</p>
              <div className="flex items-center gap-3">
                <input
                  type="date"
                  value={lastDonationDate}
                  onChange={(e) => setLastDonationDate(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setTotalDonations((prev) => prev + 1);
                    updateDonorProfile({ lastDonationDate, totalDonations: totalDonations + 1 });
                    alert('Donation recorded! Thank you for giving the gift of life.');
                  }}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                >
                  Record Donation (+1)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRIVACY & SETTINGS */}
        {activeTab === 'settings' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              Privacy Settings & Account Management
            </h2>

            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700">
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                    Appear in Public Donor Directory Search
                  </h4>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    When disabled, you will be hidden from searches and will not receive new emergency requests.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={consentSearch}
                  onChange={async (e) => {
                    const newVal = e.target.checked;
                    setConsentSearch(newVal);
                    await updateDonorProfile({ consentSearch: newVal });
                  }}
                  className="w-5 h-5 text-red-600 rounded cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 space-y-3">
                <h4 className="text-xs font-bold text-red-700 dark:text-red-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Withdraw Consent & Delete Account</span>
                </h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Permanently deletes your donor profile, location preferences, and contact history from LifeDrop servers.
                </p>
                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Donor Account</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
