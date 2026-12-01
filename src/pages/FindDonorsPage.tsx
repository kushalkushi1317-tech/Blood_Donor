import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Compass, 
  ShieldCheck, 
  Filter, 
  AlertCircle, 
  RotateCcw, 
  Flag, 
  ChevronRight, 
  SlidersHorizontal,
  PhoneCall
} from 'lucide-react';
import { INDIAN_STATES, getDistricts, getCities } from '../data/locations.ts';
import { PublicDonorCard, SearchBloodGroup } from '../types/index.ts';
import { ContactDonorModal } from '../components/ContactDonorModal.tsx';
import { ReportDonorModal } from '../components/ReportDonorModal.tsx';

interface FindDonorsPageProps {
  initialParams?: {
    bloodGroup?: SearchBloodGroup;
    state?: string;
    district?: string;
    city?: string;
  };
  onNavigate: (page: string) => void;
}

export const FindDonorsPage: React.FC<FindDonorsPageProps> = ({ initialParams, onNavigate }) => {
  // Filter States
  const [bloodGroup, setBloodGroup] = useState<SearchBloodGroup>(initialParams?.bloodGroup || 'All');
  const [state, setState] = useState<string>(initialParams?.state || 'Karnataka');
  const [district, setDistrict] = useState<string>(initialParams?.district || 'All');
  const [city, setCity] = useState<string>(initialParams?.city || '');
  const [availability, setAvailability] = useState<string>('Available');
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(50);

  // Geolocation
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Results & Pagination
  const [donors, setDonors] = useState<PublicDonorCard[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const limit = 12;

  // Modals
  const [contactDonor, setContactDonor] = useState<PublicDonorCard | null>(null);
  const [reportDonor, setReportDonor] = useState<PublicDonorCard | null>(null);

  // Cascading location options
  const [districtList, setDistrictList] = useState(getDistricts(state));

  const handleStateChange = (newState: string) => {
    setState(newState);
    const dList = getDistricts(newState);
    setDistrictList(dList);
    setDistrict('All');
    setCity('');
    setPage(1);
  };

  // Browser Geolocation
  const handleGetLocation = () => {
    setIsGettingLocation(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setIsGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude
        });
        setIsGettingLocation(false);
        setPage(1);
      },
      (error) => {
        setIsGettingLocation(false);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationError('Location permission denied. You can still filter by State and District.');
        } else {
          setLocationError('Unable to detect current GPS location.');
        }
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  };

  const clearLocation = () => {
    setUserCoords(null);
    setLocationError(null);
  };

  // Fetch Donors from Server
  const fetchDonors = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (bloodGroup !== 'All' && bloodGroup !== 'Unknown') params.append('bloodGroup', bloodGroup);
      if (state && state !== 'All') params.append('state', state);
      if (district && district !== 'All') params.append('district', district);
      if (city.trim()) params.append('city', city.trim());
      if (availability && availability !== 'All') params.append('availability', availability);
      
      if (userCoords) {
        params.append('userLat', userCoords.lat.toString());
        params.append('userLon', userCoords.lon.toString());
        if (maxDistanceKm) params.append('maxDistanceKm', maxDistanceKm.toString());
      }

      params.append('offset', ((page - 1) * limit).toString());
      params.append('limit', limit.toString());

      const res = await fetch(`/api/donors?${params.toString()}`);
      const data = await res.json();
      setDonors(data.donors || []);
      setTotalCount(data.total || 0);
    } catch (err) {
      console.error('Error fetching donors:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, [bloodGroup, state, district, city, availability, userCoords, maxDistanceKm, page]);

  const bloodGroupTabs: SearchBloodGroup[] = ['All', 'O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const resetFilters = () => {
    setBloodGroup('All');
    setState('Karnataka');
    setDistrictList(getDistricts('Karnataka'));
    setDistrict('All');
    setCity('');
    setAvailability('Available');
    setUserCoords(null);
    setPage(1);
  };

  return (
    <div className="min-h-screen py-10 bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Title & Breadcrumb */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-1">
              <button onClick={() => onNavigate('home')} className="hover:underline">Home</button>
              <span>/</span>
              <span className="text-neutral-900 dark:text-white font-medium">Find Blood Donors</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white">
              Find Blood Donors Near You
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Search voluntary blood donors by blood group, location, or GPS distance. Real database records only.
            </p>
          </div>

          {/* Quick Request Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('request-blood')}
              className="px-4 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Can't find a donor? Request Blood</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Toolbar Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-5">
          
          {/* Blood Group Segmented Tab Bar */}
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
              Filter by Blood Group
            </label>
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-800">
              {bloodGroupTabs.map((bg) => {
                const isSelected = bloodGroup === bg;
                return (
                  <button
                    key={bg}
                    onClick={() => {
                      setBloodGroup(bg);
                      setPage(1);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-red-600 text-white shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    {bg}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location & Availability Cascading Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* State */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                State
              </label>
              <select
                value={state}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
              >
                <option value="All">All States</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                District
              </label>
              <select
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
              >
                <option value="All">All Districts</option>
                {districtList.map((d) => (
                  <option key={d.name} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City input */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                City / Area Filter
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setPage(1);
                }}
                placeholder="e.g. Koramangala or Davanagere"
                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Availability */}
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Donor Availability Status
              </label>
              <select
                value={availability}
                onChange={(e) => {
                  setAvailability(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 text-xs rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available Only</option>
                <option value="Temporarily Unavailable">Temporarily Unavailable</option>
              </select>
            </div>

          </div>

          {/* GPS Location & Distance Sort Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-800 text-xs">
            
            <div className="flex items-center gap-3">
              {!userCoords ? (
                <button
                  onClick={handleGetLocation}
                  disabled={isGettingLocation}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:border-red-600 text-neutral-700 dark:text-neutral-300 font-semibold cursor-pointer"
                >
                  <Compass className={`w-4 h-4 text-red-600 ${isGettingLocation ? 'animate-spin' : ''}`} />
                  <span>{isGettingLocation ? 'Detecting Location...' : 'Use My Current Location to Sort by Distance'}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>GPS Active (Closest donors sorted first)</span>
                  <button
                    onClick={clearLocation}
                    className="ml-2 text-xs font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}

              {userCoords && (
                <div className="flex items-center gap-2">
                  <span className="text-neutral-500">Radius:</span>
                  <select
                    value={maxDistanceKm}
                    onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                    className="px-2 py-1 text-xs rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
                  >
                    <option value={20}>20 km</option>
                    <option value={50}>50 km</option>
                    <option value={100}>100 km</option>
                    <option value={200}>200 km</option>
                  </select>
                </div>
              )}

              {locationError && (
                <span className="text-amber-600 dark:text-amber-400">{locationError}</span>
              )}
            </div>

            {/* Reset Filters */}
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-neutral-500 hover:text-red-600 font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>

          </div>

        </div>

        {/* Results Count & Status Summary */}
        <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
          <div>
            Showing <strong className="text-neutral-900 dark:text-white">{donors.length}</strong> of{' '}
            <strong className="text-neutral-900 dark:text-white font-mono tabular-nums">{totalCount}</strong> matching registered donors
          </div>
          <div className="hidden sm:flex items-center gap-2 text-neutral-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Direct phone numbers revealed only upon donor consent</span>
          </div>
        </div>

        {/* Donor Cards Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-48 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 animate-pulse space-y-4"
              >
                <div className="flex justify-between items-center">
                  <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-1/2"></div>
                  <div className="h-6 w-10 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
                </div>
                <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-1/3"></div>
                <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-2/3"></div>
                <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
              </div>
            ))}
          </div>
        ) : donors.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                No matching donors found
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
                No volunteer donors currently match your specific blood group and location criteria. Try changing the district to "All Districts" or widening the distance radius.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={resetFilters}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                Clear Filters
              </button>
              <button
                onClick={() => onNavigate('request-blood')}
                className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm"
              >
                Post an Emergency Blood Request
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {donors.map((donor) => {
              const isAvailable = donor.availability === 'Available';
              return (
                <div
                  key={donor.id}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    
                    {/* Header: Name & Blood Group */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                            {donor.displayName}
                          </h3>
                          {donor.isVerified && (
                            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          <span>{donor.city}, {donor.district}</span>
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="font-mono text-base px-3 py-1 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 font-extrabold inline-block">
                          {donor.bloodGroup}
                        </span>
                        {donor.distanceKm !== undefined && (
                          <p className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                            ~{donor.distanceKm} km away
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Metadata line (Zero-Pill discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 pt-1">
                      <span className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        <strong className={isAvailable ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
                          {donor.availability}
                        </strong>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{donor.totalDonations} Lifetime Donations</span>
                    </div>

                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      <span>Preferred Contact: <strong className="text-neutral-700 dark:text-neutral-300">{donor.preferredContactMethod}</strong></span>
                      {donor.lastDonationDate && (
                        <span> · Last Donated: {donor.lastDonationDate}</span>
                      )}
                    </div>

                  </div>

                  {/* Actions: Contact & Report */}
                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-2">
                    <button
                      onClick={() => setContactDonor(donor)}
                      className="flex-1 py-2.5 px-4 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm shadow-red-600/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Contact Donor</span>
                    </button>

                    <button
                      onClick={() => setReportDonor(donor)}
                      title="Report inaccurate or suspicious profile"
                      className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-red-600 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      <Flag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination / Load More */}
        {totalCount > limit && (
          <div className="flex items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 text-xs font-semibold rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <span className="text-xs text-neutral-500 font-mono px-3">
              Page {page} of {Math.ceil(totalCount / limit)}
            </span>
            <button
              onClick={() => setPage((p) => (p * limit < totalCount ? p + 1 : p))}
              disabled={page * limit >= totalCount}
              className="px-4 py-2 text-xs font-semibold rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        )}

      </div>

      {/* Contact Donor Modal */}
      <ContactDonorModal
        donor={contactDonor}
        onClose={() => setContactDonor(null)}
      />

      {/* Report Donor Modal */}
      <ReportDonorModal
        donor={reportDonor}
        onClose={() => setReportDonor(null)}
      />
    </div>
  );
};
