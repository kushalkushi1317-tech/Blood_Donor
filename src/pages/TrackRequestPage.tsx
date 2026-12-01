import React, { useState, useEffect } from 'react';
import { BloodRequest, PublicDonorCard, RequestStatus } from '../types/index.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { ContactDonorModal } from '../components/ContactDonorModal.tsx';
import { 
  Search, 
  Hospital, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Share2, 
  UserCheck, 
  ArrowLeft,
  PhoneCall
} from 'lucide-react';

interface TrackRequestPageProps {
  initialCode?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const TrackRequestPage: React.FC<TrackRequestPageProps> = ({ initialCode, onNavigate }) => {
  const { user, authFetch } = useAuth();
  const [trackingInput, setTrackingInput] = useState(initialCode || 'REQ-2026-8819');
  const [request, setRequest] = useState<BloodRequest | null>(null);
  const [matchingDonors, setMatchingDonors] = useState<PublicDonorCard[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDonor, setSelectedDonor] = useState<PublicDonorCard | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const fetchRequest = async (code: string) => {
    if (!code.trim()) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/requests/track/${encodeURIComponent(code.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Blood request not found');
      }
      setRequest(data);

      // Fetch matching donors for this request
      const donorsRes = await fetch(
        `/api/donors?bloodGroup=${encodeURIComponent(data.bloodGroup)}&state=${encodeURIComponent(data.state)}&district=${encodeURIComponent(data.district)}&limit=6`
      );
      const donorsData = await donorsRes.json();
      setMatchingDonors(donorsData.donors || []);
    } catch (err: any) {
      setError(err.message || 'Error tracking request');
      setRequest(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode) {
      setTrackingInput(initialCode);
      fetchRequest(initialCode);
    } else {
      fetchRequest('REQ-2026-8819');
    }
  }, [initialCode]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchRequest(trackingInput);
  };

  const handleUpdateStatus = async (newStatus: RequestStatus) => {
    if (!request) return;
    setIsUpdatingStatus(true);
    try {
      const res = await authFetch(`/api/requests/${request.id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (res.ok) {
        setRequest(data.request);
      } else {
        alert(data.error || 'Failed to update status');
      }
    } catch {
      alert('Network error updating status');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const statusSteps: RequestStatus[] = [
    'Pending',
    'Donors Contacted',
    'Partially Fulfilled',
    'Fulfilled'
  ];

  const getStatusIndex = (s: RequestStatus) => {
    if (s === 'Cancelled') return -1;
    return statusSteps.indexOf(s);
  };

  return (
    <div className="min-h-screen py-10 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation back */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <button
            onClick={() => onNavigate('request-blood')}
            className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
          >
            + Create New Blood Request
          </button>
        </div>

        {/* Search Tracker Input Bar */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter confirmation tracking code (e.g. REQ-2026-8819)"
                className="w-full pl-10 pr-4 py-2.5 text-xs font-mono rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white uppercase focus:ring-2 focus:ring-red-600"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              {isLoading ? 'Tracking...' : 'Track Request Status'}
            </button>
          </form>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Request Details View */}
        {request && (
          <div className="space-y-6">
            
            {/* Status Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold">
                      {request.confirmationNumber}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold">
                      {request.emergencyPriority}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-neutral-900 dark:text-white mt-2">
                    {request.unitsRequired} Units of {request.bloodGroup} Blood Required
                  </h2>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Created on {new Date(request.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="text-right">
                  <span className={`inline-block px-4 py-1.5 text-xs font-bold rounded-xl ${
                    request.status === 'Fulfilled'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : request.status === 'Cancelled'
                      ? 'bg-neutral-200 dark:bg-neutral-800 text-neutral-600'
                      : 'bg-red-600 text-white shadow-sm'
                  }`}>
                    Status: {request.status}
                  </span>
                </div>
              </div>

              {/* Progress Steps Timeline */}
              {request.status !== 'Cancelled' ? (
                <div className="py-2">
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    {statusSteps.map((step, idx) => {
                      const currentIdx = getStatusIndex(request.status);
                      const isComplete = idx <= currentIdx;
                      return (
                        <div key={step} className="space-y-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              isComplete ? 'bg-red-600' : 'bg-neutral-200 dark:bg-neutral-800'
                            }`}
                          />
                          <span className={`font-semibold ${
                            isComplete ? 'text-neutral-900 dark:text-white' : 'text-neutral-400'
                          }`}>
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-300">
                  This blood request was cancelled by the requester or hospital.
                </div>
              )}

              {/* Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Hospital & Location
                  </h3>
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 space-y-2 text-xs">
                    <p className="font-bold text-neutral-900 dark:text-white flex items-center gap-1.5">
                      <Hospital className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{request.hospitalName}</span>
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-300 flex items-start gap-1.5">
                      <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span>{request.hospitalAddress}, {request.city}, {request.district}, {request.state}</span>
                    </p>
                    <p className="text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>Required by: <strong>{request.requiredDate} ({request.requiredTime})</strong></span>
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Patient & Contact
                  </h3>
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 space-y-2 text-xs">
                    <p className="text-neutral-700 dark:text-neutral-300">
                      Patient: <strong className="text-neutral-900 dark:text-white">{request.patientName}</strong>
                    </p>
                    <p className="text-neutral-700 dark:text-neutral-300">
                      Requester/Attendant: <strong className="text-neutral-900 dark:text-white">{request.requesterName}</strong>
                    </p>
                    <p className="text-neutral-700 dark:text-neutral-300">
                      Contact: <strong className="font-mono text-neutral-900 dark:text-white">{request.requesterPhone}</strong>
                    </p>
                    {request.additionalNotes && (
                      <p className="text-neutral-500 italic pt-1 border-t border-neutral-200 dark:border-neutral-700">
                        "{request.additionalNotes}"
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Update Controls (If signed in as requester or admin) */}
              {(user?.role === 'admin' || (user && user.fullName === request.requesterName)) && (
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                    Manage Request Status:
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleUpdateStatus('Donors Contacted')}
                      disabled={isUpdatingStatus}
                      className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                    >
                      Mark Donors Contacted
                    </button>
                    <button
                      onClick={() => handleUpdateStatus('Partially Fulfilled')}
                      disabled={isUpdatingStatus}
                      className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                    >
                      Mark Partially Fulfilled
                    </button>
                    <button
                      onClick={() => handleUpdateStatus('Fulfilled')}
                      disabled={isUpdatingStatus}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
                    >
                      Mark Fully Fulfilled
                    </button>
                    <button
                      onClick={() => handleUpdateStatus('Cancelled')}
                      disabled={isUpdatingStatus}
                      className="px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                    >
                      Cancel Request
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Nearby Matching Donors Strip */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                    Matching Donors in {request.district} ({matchingDonors.length} found)
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Registered volunteer donors who match blood group <strong>{request.bloodGroup}</strong>.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('find-donors', { bloodGroup: request.bloodGroup, state: request.state, district: request.district })}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  View more →
                </button>
              </div>

              {matchingDonors.length === 0 ? (
                <div className="p-6 text-center text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                  No registered donors currently listed in {request.district}. Broadcast has been logged for regional volunteers.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {matchingDonors.map((donor) => (
                    <div
                      key={donor.id}
                      className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-bold text-xs text-neutral-900 dark:text-white">{donor.displayName}</p>
                          <p className="text-[11px] text-neutral-500">{donor.city}, {donor.district}</p>
                        </div>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-extrabold">
                          {donor.bloodGroup}
                        </span>
                      </div>

                      <div className="text-[11px] text-neutral-500">
                        Status: <strong className="text-neutral-700 dark:text-neutral-300">{donor.availability}</strong>
                      </div>

                      <button
                        onClick={() => setSelectedDonor(donor)}
                        className="w-full py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                      >
                        Contact this Donor
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* Contact Donor Modal */}
      <ContactDonorModal
        donor={selectedDonor}
        onClose={() => setSelectedDonor(null)}
      />
    </div>
  );
};
