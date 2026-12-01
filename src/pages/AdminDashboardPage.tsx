import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { DonorProfile, BloodRequest, DonorReport, SystemStats } from '../types/index.ts';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  ShieldAlert, 
  Flag, 
  CheckCircle2, 
  XCircle, 
  Search, 
  AlertTriangle,
  Hospital,
  ShieldCheck,
  Ban
} from 'lucide-react';

interface AdminDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { user, authFetch } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'donors' | 'requests' | 'reports'>('overview');
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [donors, setDonors] = useState<DonorProfile[]>([]);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [reports, setReports] = useState<DonorReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Search filter inside admin
  const [donorSearchQuery, setDonorSearchQuery] = useState('');
  const [requestFilter, setRequestFilter] = useState('All');

  const fetchAdminData = async () => {
    setIsLoading(true);
    try {
      const [statsRes, donorsRes, requestsRes, reportsRes] = await Promise.all([
        fetch('/api/stats'),
        authFetch('/api/admin/donors'),
        authFetch('/api/admin/requests'),
        authFetch('/api/admin/reports')
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (donorsRes.ok) setDonors(await donorsRes.json());
      if (requestsRes.ok) setRequests(await requestsRes.json());
      if (reportsRes.ok) setReports(await reportsRes.json());
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchAdminData();
    }
  }, [user]);

  // Moderation Handlers
  const handleToggleSuspendDonor = async (donorId: string, currentSuspended: boolean) => {
    try {
      const res = await authFetch(`/api/admin/donors/${donorId}/moderate`, {
        method: 'PUT',
        body: JSON.stringify({ isSuspended: !currentSuspended })
      });
      if (res.ok) {
        fetchAdminData();
      }
    } catch {
      alert('Error updating donor status');
    }
  };

  const handleToggleVerifyDonor = async (donorId: string, currentVerified: boolean) => {
    try {
      const res = await authFetch(`/api/admin/donors/${donorId}/moderate`, {
        method: 'PUT',
        body: JSON.stringify({ isVerified: !currentVerified })
      });
      if (res.ok) {
        fetchAdminData();
      }
    } catch {
      alert('Error verifying donor');
    }
  };

  const handleReportAction = async (reportId: string, status: 'Action Taken' | 'Dismissed') => {
    try {
      const res = await authFetch(`/api/admin/reports/${reportId}`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchAdminData();
      }
    } catch {
      alert('Error updating report');
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center px-4">
        <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center space-y-3 max-w-md">
          <Ban className="w-12 h-12 text-red-600 mx-auto" />
          <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
            Administrative Access Restricted
          </h2>
          <p className="text-xs text-neutral-500">
            Backend security rules require active administrator credentials to view this console.
          </p>
          <button
            onClick={() => onNavigate('login')}
            className="px-4 py-2 text-xs font-bold text-white bg-red-600 rounded-xl"
          >
            Switch to Admin Demo Account
          </button>
        </div>
      </div>
    );
  }

  // Filtered donors
  const filteredDonors = donors.filter((d) =>
    d.fullName.toLowerCase().includes(donorSearchQuery.toLowerCase()) ||
    d.city.toLowerCase().includes(donorSearchQuery.toLowerCase()) ||
    d.bloodGroup.toLowerCase().includes(donorSearchQuery.toLowerCase()) ||
    d.phone.includes(donorSearchQuery)
  );

  return (
    <div className="min-h-screen py-10 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600">
              <LayoutDashboard className="w-4 h-4" />
              <span>Medical Safety & Platform Administration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white mt-1">
              Admin Control Center
            </h1>
            <p className="text-xs text-neutral-500">
              Logged in as <strong className="text-neutral-800 dark:text-neutral-200">{user.fullName}</strong> ({user.email})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAdminData}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
            >
              Refresh Data
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-1 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            System Analytics & Overview
          </button>
          <button
            onClick={() => setActiveTab('donors')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'donors'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            Manage Donors ({donors.length})
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'requests'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            Manage Requests ({requests.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reports'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            <span>Reported Profiles</span>
            {reports.filter((r) => r.status === 'Pending').length > 0 && (
              <span className="w-5 h-5 rounded-full bg-white text-red-600 text-xs flex items-center justify-center font-bold">
                {reports.filter((r) => r.status === 'Pending').length}
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-1">
                <p className="text-xs text-neutral-500">Total Registered Donors</p>
                <p className="text-3xl font-extrabold font-mono text-neutral-900 dark:text-white tabular-nums">
                  {stats?.totalRegisteredDonors ?? donors.length}
                </p>
                <p className="text-[11px] text-emerald-600">
                  {donors.filter((d) => d.availability === 'Available').length} currently available
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-1">
                <p className="text-xs text-neutral-500">Total Blood Requests</p>
                <p className="text-3xl font-extrabold font-mono text-neutral-900 dark:text-white tabular-nums">
                  {requests.length}
                </p>
                <p className="text-[11px] text-neutral-500">
                  {requests.filter((r) => r.status === 'Fulfilled').length} fulfilled
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-1">
                <p className="text-xs text-neutral-500">Active Critical Emergencies</p>
                <p className="text-3xl font-extrabold font-mono text-red-600 tabular-nums">
                  {requests.filter((r) => r.emergencyPriority.includes('Critical') && r.status !== 'Fulfilled').length}
                </p>
                <p className="text-[11px] text-red-500">Urgent hospital priority</p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-1">
                <p className="text-xs text-neutral-500">Pending Safety Reports</p>
                <p className="text-3xl font-extrabold font-mono text-amber-600 tabular-nums">
                  {reports.filter((r) => r.status === 'Pending').length}
                </p>
                <p className="text-[11px] text-amber-500">Awaiting moderator review</p>
              </div>
            </div>

            {/* Blood Group Distribution Table/Chart */}
            <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                Donor Inventory Breakdown by Blood Group
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => {
                  const count = donors.filter((d) => d.bloodGroup === bg).length;
                  return (
                    <div key={bg} className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 text-center space-y-1">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                        {bg}
                      </span>
                      <p className="text-xl font-bold font-mono text-neutral-900 dark:text-white mt-1 tabular-nums">
                        {count}
                      </p>
                      <p className="text-[10px] text-neutral-400">donors</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE DONORS */}
        {activeTab === 'donors' && (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                All Registered Donors
              </h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={donorSearchQuery}
                  onChange={(e) => setDonorSearchQuery(e.target.value)}
                  placeholder="Search name, phone, city, blood group..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-3">Donor Name</th>
                    <th className="py-3 px-3">Group</th>
                    <th className="py-3 px-3">Location</th>
                    <th className="py-3 px-3">Phone (Admin View)</th>
                    <th className="py-3 px-3">Availability</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {filteredDonors.map((donor) => (
                    <tr key={donor.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                      <td className="py-3 px-3 font-semibold text-neutral-900 dark:text-white">
                        {donor.fullName}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-mono font-bold px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                          {donor.bloodGroup}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-neutral-600 dark:text-neutral-300">
                        {donor.city}, {donor.district}
                      </td>
                      <td className="py-3 px-3 font-mono text-neutral-600 dark:text-neutral-300">
                        {donor.phone}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`text-[11px] font-semibold ${
                          donor.availability === 'Available' ? 'text-emerald-600' : 'text-amber-600'
                        }`}>
                          {donor.availability}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        {donor.isSuspended ? (
                          <span className="text-[11px] font-bold text-red-600">Suspended</span>
                        ) : (
                          <span className="text-[11px] font-bold text-emerald-600">Active</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right space-x-2">
                        <button
                          onClick={() => handleToggleVerifyDonor(donor.id, donor.isVerified)}
                          className="px-2.5 py-1 text-[11px] font-semibold rounded border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                        >
                          {donor.isVerified ? 'Unverify' : 'Verify'}
                        </button>
                        <button
                          onClick={() => handleToggleSuspendDonor(donor.id, donor.isSuspended)}
                          className={`px-2.5 py-1 text-[11px] font-semibold rounded cursor-pointer ${
                            donor.isSuspended
                              ? 'bg-emerald-600 text-white'
                              : 'bg-red-600 text-white'
                          }`}
                        >
                          {donor.isSuspended ? 'Unsuspend' : 'Suspend'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              All Emergency Blood Requests
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-3">Tracking ID</th>
                    <th className="py-3 px-3">Patient / Hospital</th>
                    <th className="py-3 px-3">Blood Group</th>
                    <th className="py-3 px-3">Units</th>
                    <th className="py-3 px-3">Urgency</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {requests.map((req) => (
                    <tr key={req.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                      <td className="py-3 px-3 font-mono font-bold text-red-600">
                        {req.confirmationNumber}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-neutral-900 dark:text-white">{req.patientName}</p>
                        <p className="text-[11px] text-neutral-500">{req.hospitalName}, {req.city}</p>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-mono font-bold px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                          {req.bloodGroup}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono">{req.unitsRequired} Units</td>
                      <td className="py-3 px-3 font-semibold text-neutral-700 dark:text-neutral-300">
                        {req.emergencyPriority.split(' ')[0]}
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                          {req.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => onNavigate('track-request', { trackingCode: req.confirmationNumber })}
                          className="px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: REPORTS MODERATION */}
        {activeTab === 'reports' && (
          <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              Reported Profiles & Suspicious Activity
            </h3>

            {reports.length === 0 ? (
              <p className="text-xs text-neutral-500 py-4">No reports filed currently.</p>
            ) : (
              <div className="space-y-3">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/40 space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-neutral-900 dark:text-white">
                          Reported Donor: {rep.reportedDonorName} (ID: {rep.reportedDonorId})
                        </p>
                        <p className="text-[11px] text-red-600 font-semibold mt-0.5">
                          Reason: {rep.reason}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-700">
                        {rep.status}
                      </span>
                    </div>

                    {rep.details && (
                      <p className="text-neutral-600 dark:text-neutral-300 italic">
                        "{rep.details}"
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-200 dark:border-neutral-700/60">
                      <span className="text-[11px] text-neutral-400">
                        Filed by: {rep.reportedBy} · {new Date(rep.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleReportAction(rep.id, 'Action Taken')}
                          className="px-2.5 py-1 text-[11px] font-bold text-white bg-red-600 rounded"
                        >
                          Mark Action Taken
                        </button>
                        <button
                          onClick={() => handleReportAction(rep.id, 'Dismissed')}
                          className="px-2.5 py-1 text-[11px] font-semibold text-neutral-600 rounded border border-neutral-300 dark:border-neutral-700"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
