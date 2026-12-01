import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { BloodRequest, ContactRequest } from '../types/index.ts';
import { 
  HeartHandshake, 
  Plus, 
  MapPin, 
  Hospital, 
  Clock, 
  PhoneCall, 
  ShieldCheck, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';

interface RequesterDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const RequesterDashboardPage: React.FC<RequesterDashboardPageProps> = ({ onNavigate }) => {
  const { user, authFetch } = useAuth();
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [reqRes, contRes] = await Promise.all([
        authFetch('/api/requester/requests'),
        authFetch('/api/requester/contact-requests')
      ]);

      if (reqRes.ok) {
        const reqData = await reqRes.json();
        setRequests(reqData || []);
      }
      if (contRes.ok) {
        const contData = await contRes.json();
        setContactRequests(contData || []);
      }
    } catch (err) {
      console.error('Error fetching requester data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen py-10 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white">
              Requester Blood Control Center
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Manage your emergency patient broadcasts and view direct responses from volunteer donors.
            </p>
          </div>

          <button
            onClick={() => onNavigate('request-blood')}
            className="px-5 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Blood Request</span>
          </button>
        </div>

        {/* Accepted Donor Responses (Phone Numbers Revealed) */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              Donor Contact Responses ({contactRequests.filter((c) => c.status === 'Accepted').length} Accepted)
            </h2>
          </div>

          {contactRequests.length === 0 ? (
            <p className="text-xs text-neutral-500 italic py-2">
              No direct donor contact requests sent yet. You can find and contact donors from the "Find Donors" page.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactRequests.map((cont) => (
                <div
                  key={cont.id}
                  className={`p-4 rounded-xl border space-y-2 ${
                    cont.status === 'Accepted'
                      ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-xs text-neutral-900 dark:text-white">
                        Donor: {cont.donorName} ({cont.bloodGroup})
                      </p>
                      <p className="text-[11px] text-neutral-500">For Patient: {cont.patientName} at {cont.hospitalName}</p>
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      cont.status === 'Accepted'
                        ? 'bg-emerald-600 text-white'
                        : cont.status === 'Declined'
                        ? 'bg-neutral-200 text-neutral-600'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {cont.status}
                    </span>
                  </div>

                  {cont.status === 'Accepted' && cont.donorPhoneRevealed ? (
                    <div className="p-3 rounded-lg bg-white dark:bg-neutral-800 border border-emerald-300 dark:border-emerald-700 flex items-center justify-between text-xs">
                      <div>
                        <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">Donor Contact Revealed:</p>
                        <p className="font-mono font-bold text-sm text-neutral-900 dark:text-white">{cont.donorPhoneRevealed}</p>
                      </div>
                      <a
                        href={`tel:${cont.donorPhoneRevealed}`}
                        className="px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call Donor</span>
                      </a>
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-500">
                      {cont.status === 'Pending' ? 'Waiting for donor to confirm availability...' : 'Donor was unable to assist.'}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Blood Requests Broadcasted */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-neutral-900 dark:text-white">
            Your Emergency Blood Requests ({requests.length})
          </h2>

          {isLoading ? (
            <div className="p-8 text-center text-xs text-neutral-500">Loading your blood requests...</div>
          ) : requests.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <AlertCircle className="w-8 h-8 text-neutral-400 mx-auto" />
              <p className="text-xs text-neutral-500">You haven't submitted any blood requests yet.</p>
              <button
                onClick={() => onNavigate('request-blood')}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 rounded-xl"
              >
                Post an Emergency Request Now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="p-4 sm:p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                        {req.bloodGroup}
                      </span>
                      <span className="font-bold text-sm text-neutral-900 dark:text-white">
                        {req.unitsRequired} Units for {req.patientName}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-500">
                        ({req.confirmationNumber})
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 flex items-center gap-1">
                      <Hospital className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{req.hospitalName}, {req.city}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                      req.status === 'Fulfilled'
                        ? 'bg-emerald-100 text-emerald-700'
                        : req.status === 'Cancelled'
                        ? 'bg-neutral-200 text-neutral-600'
                        : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                    }`}>
                      {req.status}
                    </span>

                    <button
                      onClick={() => onNavigate('track-request', { trackingCode: req.confirmationNumber })}
                      className="px-3.5 py-1.5 text-xs font-bold text-neutral-800 dark:text-neutral-200 bg-white dark:bg-neutral-700 hover:bg-red-600 hover:text-white border border-neutral-300 dark:border-neutral-600 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span>Track & Update</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
