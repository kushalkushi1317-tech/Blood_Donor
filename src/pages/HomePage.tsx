import React, { useState, useEffect } from 'react';
import { 
  Search, 
  HeartHandshake, 
  MapPin, 
  ShieldCheck, 
  Users, 
  Activity, 
  Clock, 
  ChevronRight, 
  ChevronDown, 
  AlertCircle, 
  Hospital, 
  Droplet,
  Compass,
  ArrowRight
} from 'lucide-react';
import { INDIAN_STATES, getDistricts, getCities } from '../data/locations.ts';
import { SystemStats, PublicDonorCard, BloodRequest, SearchBloodGroup } from '../types/index.ts';
import { ContactDonorModal } from '../components/ContactDonorModal.tsx';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  // Quick Search state
  const [bloodGroup, setBloodGroup] = useState<SearchBloodGroup>('All');
  const [selectedState, setSelectedState] = useState<string>('Karnataka');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Bengaluru Urban');
  const [cityInput, setCityInput] = useState<string>('');
  const [districts, setDistricts] = useState(getDistricts('Karnataka'));
  const [availableCities, setAvailableCities] = useState(getCities('Karnataka', 'Bengaluru Urban'));
  
  // Real stats & live data from database
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [recentDonors, setRecentDonors] = useState<PublicDonorCard[]>([]);
  const [urgentRequests, setUrgentRequests] = useState<BloodRequest[]>([]);
  const [quickSearchResults, setQuickSearchResults] = useState<PublicDonorCard[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Modal state
  const [selectedDonorForContact, setSelectedDonorForContact] = useState<PublicDonorCard | null>(null);

  // FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Load real stats and urgent requests from server
  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Error fetching stats:', err));

    fetch('/api/donors/recent')
      .then((res) => res.json())
      .then((data) => setRecentDonors(data))
      .catch((err) => console.error('Error fetching recent donors:', err));

    fetch('/api/requests/urgent')
      .then((res) => res.json())
      .then((data) => setUrgentRequests(data))
      .catch((err) => console.error('Error fetching urgent requests:', err));
  }, []);

  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    const dList = getDistricts(stateName);
    setDistricts(dList);
    const defaultDistrict = dList.length > 0 ? dList[0].name : '';
    setSelectedDistrict(defaultDistrict);
    setAvailableCities(defaultDistrict ? getCities(stateName, defaultDistrict) : []);
  };

  const handleDistrictChange = (districtName: string) => {
    setSelectedDistrict(districtName);
    setAvailableCities(getCities(selectedState, districtName));
  };

  const handleQuickSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSearching(true);
    setHasSearched(true);

    try {
      const queryParams = new URLSearchParams();
      if (bloodGroup !== 'All' && bloodGroup !== 'Unknown') queryParams.append('bloodGroup', bloodGroup);
      if (selectedState && selectedState !== 'All') queryParams.append('state', selectedState);
      if (selectedDistrict && selectedDistrict !== 'All') queryParams.append('district', selectedDistrict);
      if (cityInput.trim()) queryParams.append('city', cityInput.trim());

      const res = await fetch(`/api/donors?${queryParams.toString()}&limit=6`);
      const data = await res.json();
      setQuickSearchResults(data.donors || []);
    } catch (err) {
      console.error('Quick search error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const faqs = [
    {
      q: 'Who can donate blood on LifeDrop?',
      a: 'Any healthy individual between 18 and 65 years of age weighing at least 45 kg, with normal hemoglobin levels (minimum 12.5 g/dL) and free from acute or chronic infections. Male donors may donate once every 3 months, and female donors once every 4 months.'
    },
    {
      q: 'How does LifeDrop protect my personal privacy?',
      a: 'We never disclose your private phone number or residential address publicly on the internet. When someone in your city urgently needs blood of your type, they submit a verified emergency request through LifeDrop. You receive the notification, review the hospital and clinical urgency, and only if you confirm availability is your contact revealed.'
    },
    {
      q: 'Does LifeDrop charge any fees for connecting donors and patients?',
      a: 'No. LifeDrop is completely free and operates under the National Blood Policy for voluntary, non-remunerated blood donation. Commercial trade or sale of human blood is illegal in India under the National Blood Transfusion Council regulations.'
    },
    {
      q: 'Is donor medical fitness guaranteed by this website?',
      a: 'No. LifeDrop is a voluntary discovery and connection tool. Final clinical fitness, serological tests for transfusion-transmissible infections (HIV, Hepatitis B, Hepatitis C, Syphilis, Malaria), and ABO cross-matching MUST be conducted by certified medical staff at the licensed blood bank prior to transfusion.'
    },
    {
      q: 'What should I do during a critical medical emergency?',
      a: 'In life-threatening trauma situations where blood is required within minutes, immediately alert hospital emergency personnel and contact your state emergency health helpline (104 or 108). Simultaneously submit an urgent request on LifeDrop to mobilize nearby volunteers.'
    }
  ];

  return (
    <div className="w-full">
      {/* ======================================================== */}
      {/* 1. HERO SECTION                                          */}
      {/* ======================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 text-white py-16 sm:py-24 lg:py-28 border-b border-neutral-800">
        {/* Subtle red medical glow & grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-rose-900/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            
            {/* Tagline kicker */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span>Karnataka & All-India Voluntary Blood Network</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Every Drop Counts.{' '}
              <span className="text-red-500">Every Donor Saves a Life.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              Connect with eligible volunteer blood donors in your city during emergencies. Simple, immediate, and privacy-shielded for patients, families, and hospitals across India.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('find-donors')}
                className="px-6 py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-lg shadow-red-600/30 transition-all cursor-pointer whitespace-nowrap active:scale-95 flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                Find a Blood Donor
              </button>

              <button
                onClick={() => onNavigate('become-donor')}
                className="px-6 py-3 text-sm font-bold text-neutral-100 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-xl transition-all cursor-pointer whitespace-nowrap active:scale-95 flex items-center gap-2"
              >
                <Droplet className="w-4 h-4 text-red-400" />
                Become a Donor
              </button>

              <button
                onClick={() => onNavigate('request-blood')}
                className="px-6 py-3 text-sm font-bold text-red-400 hover:text-white hover:bg-red-950/60 border border-red-900/80 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4" />
                Request Blood Now
              </button>
            </div>

            {/* Trust points */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero phone number spam (PII Protected)</span>
              </div>
              <div className="flex items-center gap-2">
                <Hospital className="w-4 h-4 text-red-400" />
                <span>Major hospital & district coverage</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Real-time availability updates</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. QUICK BLOOD SEARCH SECTION                            */}
      {/* ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xl p-6 sm:p-8 transition-colors">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <Search className="w-5 h-5 text-red-600" />
                Quick Emergency Donor Search
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Filter registered voluntary donors by blood group, state, district, or city.
              </p>
            </div>
            <button
              onClick={() => onNavigate('find-donors')}
              className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1 self-start sm:self-auto cursor-pointer"
            >
              Advanced Search with Distance Filter <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <form onSubmit={handleQuickSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Blood Group */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Select Blood Group
                </label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value as SearchBloodGroup)}
                  className="w-full px-3 py-2.5 text-xs font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="All">All Blood Groups</option>
                  <option value="A+">A+ (A Positive)</option>
                  <option value="A-">A- (A Negative)</option>
                  <option value="B+">B+ (B Positive)</option>
                  <option value="B-">B- (B Negative)</option>
                  <option value="AB+">AB+ (AB Positive)</option>
                  <option value="AB-">AB- (AB Negative)</option>
                  <option value="O+">O+ (O Positive)</option>
                  <option value="O-">O- (Universal Donor)</option>
                  <option value="Unknown">Unknown (Need Typing Guidance)</option>
                </select>
              </div>

              {/* State */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Select State
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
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
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Select District
                </label>
                <select
                  value={selectedDistrict}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <option value="All">All Districts</option>
                  {districts.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* City or locality */}
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  City or Locality
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    placeholder="e.g. Koramangala or Davanagere"
                    className="w-full px-3 py-2.5 text-xs font-medium rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>
              </div>

            </div>

            {/* Search Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-neutral-500 dark:text-neutral-400 hidden sm:inline">
                {districts.length > 0 && selectedState === 'Karnataka' && (
                  <span>Covering Bengaluru, Davanagere, Mysuru, Hubballi, Mangaluru, Belagavi, Shivamogga & more</span>
                )}
              </span>

              <button
                type="submit"
                disabled={isSearching}
                className="w-full sm:w-auto px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                {isSearching ? 'Searching Database...' : 'Search Matching Donors'}
              </button>
            </div>
          </form>

          {/* Quick Search Results Preview */}
          {hasSearched && (
            <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  Matching Donors ({quickSearchResults.length} found)
                </h3>
                <button
                  onClick={() => onNavigate('find-donors', { bloodGroup, state: selectedState, district: selectedDistrict })}
                  className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  View full results with distance & sorting →
                </button>
              </div>

              {quickSearchResults.length === 0 ? (
                <div className="p-8 text-center rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 space-y-2">
                  <AlertCircle className="w-8 h-8 text-neutral-400 mx-auto" />
                  <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                    No matching donors currently found for this specific filter.
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
                    Try broadening your search to "All Districts" or submit an Urgent Blood Request so our network can broadcast your requirement.
                  </p>
                  <button
                    onClick={() => onNavigate('request-blood')}
                    className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    Post an Urgent Blood Request
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {quickSearchResults.map((donor) => (
                    <div
                      key={donor.id}
                      className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-800/40 flex flex-col justify-between space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-neutral-900 dark:text-white">{donor.displayName}</span>
                            {donor.isVerified && (
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                            )}
                          </div>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-red-500" />
                            {donor.city}, {donor.district}
                          </p>
                        </div>
                        <span className="font-mono text-sm px-2.5 py-1 rounded-lg bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 font-extrabold">
                          {donor.bloodGroup}
                        </span>
                      </div>

                      <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          donor.availability === 'Available' ? 'bg-emerald-500' : 'bg-amber-500'
                        }`} />
                        <span>Status: <strong className="text-neutral-700 dark:text-neutral-300">{donor.availability}</strong></span>
                        <span aria-hidden="true">·</span>
                        <span>{donor.totalDonations} donations</span>
                      </div>

                      <button
                        onClick={() => setSelectedDonorForContact(donor)}
                        className="w-full py-2 text-xs font-bold text-neutral-900 dark:text-white bg-white dark:bg-neutral-700 hover:bg-red-600 hover:text-white border border-neutral-200 dark:border-neutral-600 hover:border-red-600 rounded-lg transition-colors cursor-pointer"
                      >
                        Contact Donor
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. STATISTICS SECTION (Strictly calculated from database) */}
      {/* ======================================================== */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Live Network Metrics</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white mt-1">
            Real Impact. Verified Connections.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2">
            Statistics are computed continuously from active database records. We never invent fake counts.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-center space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-600 flex items-center justify-center mx-auto">
              <Users className="w-5 h-5" />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white font-mono tabular-nums">
              {stats ? stats.totalRegisteredDonors : '...'}
            </p>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Registered Donors</p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
              {stats ? `${stats.activeAvailableDonors} currently available` : ''}
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-center space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white font-mono tabular-nums">
              {stats ? stats.successfulConnections : '...'}
            </p>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Successful Connections</p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Privacy requests verified</p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-center space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center mx-auto">
              <MapPin className="w-5 h-5" />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white font-mono tabular-nums">
              {stats ? stats.supportedLocationsCount : '...'}
            </p>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Supported Districts</p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Karnataka & across India</p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-center space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center mx-auto">
              <Activity className="w-5 h-5" />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white font-mono tabular-nums">
              {stats ? stats.bloodRequestsFulfilled : '...'}
            </p>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Requests Fulfilled</p>
            <p className="text-[11px] text-amber-600 dark:text-amber-400">
              {stats ? `${stats.criticalRequestsPending} critical pending` : ''}
            </p>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. URGENT BLOOD REQUESTS FEED                            */}
      {/* ======================================================== */}
      {urgentRequests.length > 0 && (
        <section className="py-12 bg-neutral-100 dark:bg-neutral-900/60 border-y border-neutral-200 dark:border-neutral-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                  <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
                    Emergency Blood Requests
                  </h2>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Critical patient requirements verified at regional hospitals.
                </p>
              </div>
              <button
                onClick={() => onNavigate('request-blood')}
                className="text-xs font-bold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 self-start sm:self-auto cursor-pointer"
              >
                Post an Emergency Request →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {urgentRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-5 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-base px-3 py-1 rounded-lg bg-red-600 text-white font-extrabold shadow-sm">
                        {req.bloodGroup}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                        {req.emergencyPriority.split(' ')[0]}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                        {req.unitsRequired} Units Required
                      </h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 font-medium">
                        Hospital: {req.hospitalName}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-red-500" />
                        {req.city}, {req.district}
                      </p>
                    </div>

                    {req.additionalNotes && (
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 italic line-clamp-2">
                        "{req.additionalNotes}"
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-700 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-neutral-400">
                      ID: {req.confirmationNumber}
                    </span>
                    <button
                      onClick={() => onNavigate('track-request', { trackingCode: req.confirmationNumber })}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-neutral-900 dark:bg-neutral-700 hover:bg-red-600 dark:hover:bg-red-600 rounded-lg transition-colors cursor-pointer"
                    >
                      View & Help Patient
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 5. HOW IT WORKS (4 STEPS)                                */}
      {/* ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Simple 4-Step Process</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white mt-1">
            How LifeDrop Works in an Emergency
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2">
            Designed for rapid action when every minute counts, while safeguarding personal donor contact privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3 relative">
            <span className="text-3xl font-extrabold text-red-600/30 font-mono">01</span>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Search Blood Group</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Select your required blood type, state, and district to find nearby registered donors and check recent availability.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3 relative">
            <span className="text-3xl font-extrabold text-red-600/30 font-mono">02</span>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Find Matching Donors</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              View verified donor cards with their location, total donations count, and last active confirmation date.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3 relative">
            <span className="text-3xl font-extrabold text-red-600/30 font-mono">03</span>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Send Contact Request</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Provide the hospital and patient details. The donor receives an instant privacy-shielded notification to respond.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3 relative">
            <span className="text-3xl font-extrabold text-red-600/30 font-mono">04</span>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Coordinate Donation</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Once the donor confirms readiness, contact details are shared so you can coordinate donation at the hospital blood bank.
            </p>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. WHY DONATE & ELIGIBILITY SECTION                      */}
      {/* ======================================================== */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-900/40 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Why Donate Blood */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Why Donate Blood?</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white mt-1">
                  1 Donation Can Save Up to 3 Lives
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
                  Every 2 seconds, someone in India needs blood. From emergency trauma patients to cancer treatments and complex surgeries, blood cannot be manufactured—it can only come from generous voluntary donors like you.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                  <Droplet className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Red Blood Cells, Platelets & Plasma</h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Your single donation is separated into three components to support multiple patients with different medical needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                  <Activity className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Health Benefits for Donors</h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Regular voluntary donation stimulates bone marrow to produce fresh blood cells, helps regulate iron stores, and provides a free vital sign screening.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                  <ShieldCheck className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Safe & Sterile Process</h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Blood donation is completely safe. Certified sterile, disposable needles are used once and discarded immediately. There is zero risk of contracting infections.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('become-donor')}
                className="px-6 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
              >
                Register to Save Lives Now
              </button>
            </div>

            {/* Eligibility Requirements Box */}
            <div className="p-8 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-md space-y-6">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  Blood Donation Eligibility Criteria
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  Established by the National Blood Transfusion Council (NBTC) of India.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-700/60">
                  <p className="text-neutral-500 dark:text-neutral-400">Age Requirement</p>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white mt-1">18 – 65 years</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-700/60">
                  <p className="text-neutral-500 dark:text-neutral-400">Minimum Weight</p>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white mt-1">45 kg or above</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-700/60">
                  <p className="text-neutral-500 dark:text-neutral-400">Hemoglobin Level</p>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white mt-1">≥ 12.5 g/dL</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-700/60">
                  <p className="text-neutral-500 dark:text-neutral-400">Donation Frequency</p>
                  <p className="text-sm font-bold text-neutral-900 dark:text-white mt-1">90 days (M) / 120 (F)</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
                <p className="font-semibold text-neutral-900 dark:text-white">Temporary Deferrals:</p>
                <ul className="list-disc pl-5 space-y-1 text-neutral-500 dark:text-neutral-400">
                  <li>Tattoos or body piercing within the last 6 months.</li>
                  <li>Antibiotics or fever within the past 7 days.</li>
                  <li>Pregnancy or lactation within the past 12 months.</li>
                  <li>Major surgery within the past 6 to 12 months.</li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-300">
                <strong>Medical Check Notice:</strong> Final medical clearance and hemoglobin tests are conducted by licensed doctors at the blood bank before every donation.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. RECENTLY REGISTERED DONORS (With Consent)             */}
      {/* ======================================================== */}
      {recentDonors.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Hero Volunteers</p>
              <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white mt-0.5">
                Recently Registered Volunteer Donors
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Only displayed with explicit search visibility consent.
              </p>
            </div>
            <button
              onClick={() => onNavigate('find-donors')}
              className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
            >
              Browse All Active Donors →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentDonors.map((donor) => (
              <div
                key={donor.id}
                className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-1.5">
                      <span>{donor.displayName}</span>
                      {donor.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />}
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-red-500" />
                      {donor.city}, {donor.district}
                    </p>
                  </div>
                  <span className="font-mono text-sm px-2.5 py-1 rounded-lg bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 font-extrabold">
                    {donor.bloodGroup}
                  </span>
                </div>

                <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${
                    donor.availability === 'Available' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`} />
                  <span>{donor.availability}</span>
                  <span aria-hidden="true">·</span>
                  <span>Contact: {donor.preferredContactMethod}</span>
                </div>

                <button
                  onClick={() => setSelectedDonorForContact(donor)}
                  className="w-full py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  Contact Donor
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 8. FAQ ACCORDION SECTION                                 */}
      {/* ======================================================== */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-900/40 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">Questions & Answers</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2">
              Learn about donor safety, verification, and privacy protections.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-800 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-neutral-900 dark:text-white cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/40 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-red-600' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed border-t border-neutral-100 dark:border-neutral-700/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-xs text-neutral-500 dark:text-neutral-400">
            Have a different question or want to partner with a hospital?{' '}
            <button
              onClick={() => onNavigate('contact')}
              className="text-red-600 dark:text-red-400 font-bold hover:underline cursor-pointer"
            >
              Contact our volunteer support team
            </button>
          </div>
        </div>
      </section>

      {/* Privacy-Protecting Contact Modal */}
      <ContactDonorModal
        donor={selectedDonorForContact}
        onClose={() => setSelectedDonorForContact(null)}
      />
    </div>
  );
};
