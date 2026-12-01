import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { 
  User, 
  DonorProfile, 
  BloodRequest, 
  ContactRequest, 
  DonorReport, 
  ContactInquiry, 
  SystemStats,
  BloodGroup,
  AvailabilityStatus,
  RequestStatus
} from '../types/index.ts';
import { hashPassword } from './auth.ts';
import { calculateDistance } from '../data/locations.ts';

interface StoredUser extends User {
  passwordHash: string;
}

interface DatabaseSchema {
  users: StoredUser[];
  donors: DonorProfile[];
  bloodRequests: BloodRequest[];
  contactRequests: ContactRequest[];
  reports: DonorReport[];
  inquiries: ContactInquiry[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'lifedrop_db.json');

function ensureDataDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getInitialData(): DatabaseSchema {
  const adminPasswordHash = hashPassword('Admin@123');
  const samplePasswordHash = hashPassword('Donor@123');
  const requesterPasswordHash = hashPassword('Requester@123');

  const adminUser: StoredUser = {
    id: 'usr_admin_01',
    email: 'admin@lifedrop.org',
    role: 'admin',
    fullName: 'Dr. Ramesh Kulkarni (Medical Director)',
    phone: '+91 98450 11223',
    passwordHash: adminPasswordHash,
    createdAt: '2026-01-10T08:00:00.000Z'
  };

  const sampleDonorUser1: StoredUser = {
    id: 'usr_donor_01',
    email: 'donor@lifedrop.org',
    role: 'donor',
    fullName: 'Praveen Kumar',
    phone: '+91 98860 33445',
    passwordHash: samplePasswordHash,
    createdAt: '2026-02-01T10:30:00.000Z'
  };

  const sampleRequesterUser: StoredUser = {
    id: 'usr_req_01',
    email: 'requester@lifedrop.org',
    role: 'requester',
    fullName: 'Ananya Sharma',
    phone: '+91 99160 44556',
    passwordHash: requesterPasswordHash,
    createdAt: '2026-02-15T14:20:00.000Z'
  };

  const initialDonors: DonorProfile[] = [
    {
      id: 'don_ka_blr_01',
      userId: 'usr_donor_01',
      fullName: 'Praveen Kumar',
      displayName: 'Praveen K.',
      email: 'donor@lifedrop.org',
      phone: '+91 98860 33445',
      bloodGroup: 'O+',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      city: 'Koramangala',
      latitude: 12.9352,
      longitude: 77.6245,
      dateOfBirth: '1995-04-12',
      age: 31,
      lastDonationDate: '2025-11-20',
      availability: 'Available',
      preferredContactMethod: 'Phone Call',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 8,
      updatedAt: '2026-10-20T09:15:00.000Z',
      createdAt: '2026-02-01T10:30:00.000Z'
    },
    {
      id: 'don_ka_dvg_01',
      userId: 'usr_donor_02',
      fullName: 'Suresh Patil',
      displayName: 'Suresh P.',
      email: 'suresh.patil@example.com',
      phone: '+91 94480 67890',
      bloodGroup: 'A+',
      state: 'Karnataka',
      district: 'Davanagere',
      city: 'Davanagere City',
      latitude: 14.4644,
      longitude: 75.9218,
      dateOfBirth: '1992-08-24',
      age: 34,
      lastDonationDate: '2026-01-14',
      availability: 'Available',
      preferredContactMethod: 'WhatsApp',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 12,
      updatedAt: '2026-10-18T11:00:00.000Z',
      createdAt: '2026-02-10T11:00:00.000Z'
    },
    {
      id: 'don_ka_mys_01',
      userId: 'usr_donor_03',
      fullName: 'Deepika Rao',
      displayName: 'Deepika R.',
      email: 'deepika.rao@example.com',
      phone: '+91 97410 99882',
      bloodGroup: 'B+',
      state: 'Karnataka',
      district: 'Mysuru',
      city: 'Mysuru City',
      latitude: 12.2958,
      longitude: 76.6394,
      dateOfBirth: '1998-11-05',
      age: 27,
      lastDonationDate: '2025-12-10',
      availability: 'Available',
      preferredContactMethod: 'In-App Request',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 4,
      updatedAt: '2026-10-22T14:40:00.000Z',
      createdAt: '2026-03-05T09:20:00.000Z'
    },
    {
      id: 'don_ka_hub_01',
      userId: 'usr_donor_04',
      fullName: 'Basavaraj Hiremath',
      displayName: 'Basavaraj H.',
      email: 'basavaraj.h@example.com',
      phone: '+91 98440 22331',
      bloodGroup: 'AB+',
      state: 'Karnataka',
      district: 'Hubballi-Dharwad',
      city: 'Hubballi',
      latitude: 15.3647,
      longitude: 75.1240,
      dateOfBirth: '1990-03-19',
      age: 36,
      lastDonationDate: '2026-02-02',
      availability: 'Available',
      preferredContactMethod: 'Phone Call',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 15,
      updatedAt: '2026-10-15T08:30:00.000Z',
      createdAt: '2026-01-20T08:30:00.000Z'
    },
    {
      id: 'don_ka_mng_01',
      userId: 'usr_donor_05',
      fullName: 'Nisha Dsouza',
      displayName: 'Nisha D.',
      email: 'nisha.dsouza@example.com',
      phone: '+91 96110 55443',
      bloodGroup: 'O-',
      state: 'Karnataka',
      district: 'Mangaluru (Dakshina Kannada)',
      city: 'Mangaluru City',
      latitude: 12.9141,
      longitude: 74.8560,
      dateOfBirth: '1996-07-14',
      age: 30,
      lastDonationDate: '2026-03-01',
      availability: 'Available',
      preferredContactMethod: 'WhatsApp',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 7,
      updatedAt: '2026-10-24T16:10:00.000Z',
      createdAt: '2026-03-12T16:10:00.000Z'
    },
    {
      id: 'don_ka_blr_02',
      userId: 'usr_donor_06',
      fullName: 'Karthik Narayanan',
      displayName: 'Karthik N.',
      email: 'karthik.n@example.com',
      phone: '+91 99000 88771',
      bloodGroup: 'A-',
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      city: 'Indiranagar',
      latitude: 12.9784,
      longitude: 77.6408,
      dateOfBirth: '1993-01-28',
      age: 33,
      lastDonationDate: '2025-10-15',
      availability: 'Available',
      preferredContactMethod: 'Phone Call',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 9,
      updatedAt: '2026-10-25T10:00:00.000Z',
      createdAt: '2026-02-18T10:00:00.000Z'
    },
    {
      id: 'don_ka_shv_01',
      userId: 'usr_donor_07',
      fullName: 'Meenakshi Shetty',
      displayName: 'Meenakshi S.',
      email: 'meenakshi.s@example.com',
      phone: '+91 97310 11994',
      bloodGroup: 'B-',
      state: 'Karnataka',
      district: 'Shivamogga',
      city: 'Shivamogga City',
      latitude: 13.9299,
      longitude: 75.5681,
      dateOfBirth: '1997-09-15',
      age: 29,
      lastDonationDate: '2026-02-28',
      availability: 'Available',
      preferredContactMethod: 'SMS',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 5,
      updatedAt: '2026-10-19T13:20:00.000Z',
      createdAt: '2026-03-01T13:20:00.000Z'
    },
    {
      id: 'don_ka_bel_01',
      userId: 'usr_donor_08',
      fullName: 'Vijay Kadam',
      displayName: 'Vijay K.',
      email: 'vijay.kadam@example.com',
      phone: '+91 98800 66772',
      bloodGroup: 'AB-',
      state: 'Karnataka',
      district: 'Belagavi',
      city: 'Belagavi City',
      latitude: 15.8497,
      longitude: 74.4977,
      dateOfBirth: '1989-12-04',
      age: 36,
      lastDonationDate: '2025-09-12',
      availability: 'Temporarily Unavailable',
      preferredContactMethod: 'Phone Call',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 11,
      updatedAt: '2026-10-26T09:00:00.000Z',
      createdAt: '2026-01-15T09:00:00.000Z'
    },
    {
      id: 'don_ka_bal_01',
      userId: 'usr_donor_09',
      fullName: 'Manjunath Reddy',
      displayName: 'Manjunath R.',
      email: 'manjunath.r@example.com',
      phone: '+91 99450 77112',
      bloodGroup: 'O+',
      state: 'Karnataka',
      district: 'Ballari',
      city: 'Ballari City',
      latitude: 15.1394,
      longitude: 76.9214,
      dateOfBirth: '1994-06-18',
      age: 32,
      lastDonationDate: '2026-01-30',
      availability: 'Available',
      preferredContactMethod: 'WhatsApp',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 6,
      updatedAt: '2026-10-21T15:30:00.000Z',
      createdAt: '2026-02-25T15:30:00.000Z'
    },
    {
      id: 'don_ka_tum_01',
      userId: 'usr_donor_10',
      fullName: 'Shwetha Gowda',
      displayName: 'Shwetha G.',
      email: 'shwetha.g@example.com',
      phone: '+91 96200 44331',
      bloodGroup: 'A+',
      state: 'Karnataka',
      district: 'Tumakuru',
      city: 'Tumakuru City',
      latitude: 13.3409,
      longitude: 77.1010,
      dateOfBirth: '1999-05-22',
      age: 27,
      lastDonationDate: '2025-11-04',
      availability: 'Available',
      preferredContactMethod: 'Phone Call',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 3,
      updatedAt: '2026-10-23T11:45:00.000Z',
      createdAt: '2026-03-10T11:45:00.000Z'
    },
    {
      id: 'don_mh_mum_01',
      userId: 'usr_donor_11',
      fullName: 'Rahul Deshmukh',
      displayName: 'Rahul D.',
      email: 'rahul.d@example.com',
      phone: '+91 98200 12345',
      bloodGroup: 'B+',
      state: 'Maharashtra',
      district: 'Mumbai City',
      city: 'Bandra',
      latitude: 19.0596,
      longitude: 72.8295,
      dateOfBirth: '1991-10-10',
      age: 35,
      lastDonationDate: '2026-01-18',
      availability: 'Available',
      preferredContactMethod: 'WhatsApp',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 14,
      updatedAt: '2026-10-24T12:00:00.000Z',
      createdAt: '2026-01-12T12:00:00.000Z'
    },
    {
      id: 'don_dl_del_01',
      userId: 'usr_donor_12',
      fullName: 'Amanpreet Singh',
      displayName: 'Amanpreet S.',
      email: 'amanpreet.s@example.com',
      phone: '+91 98110 54321',
      bloodGroup: 'O+',
      state: 'Delhi NCR',
      district: 'South Delhi',
      city: 'Saket',
      latitude: 28.5245,
      longitude: 77.2066,
      dateOfBirth: '1993-02-14',
      age: 33,
      lastDonationDate: '2025-12-22',
      availability: 'Available',
      preferredContactMethod: 'Phone Call',
      consentSearch: true,
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 8,
      updatedAt: '2026-10-25T14:15:00.000Z',
      createdAt: '2026-02-05T14:15:00.000Z'
    }
  ];

  const initialRequests: BloodRequest[] = [
    {
      id: 'req_001',
      confirmationNumber: 'REQ-2026-8819',
      requesterId: 'usr_req_01',
      requesterName: 'Ananya Sharma',
      requesterPhone: '+91 99160 44556',
      patientName: 'Venkatesh Murthy (Age 58)',
      bloodGroup: 'O-',
      unitsRequired: 2,
      unitsPledged: 1,
      state: 'Karnataka',
      district: 'Bengaluru Urban',
      city: 'Koramangala',
      hospitalName: 'St. John’s Medical College Hospital',
      hospitalAddress: 'Sarjapur Main Road, John Nagar, Koramangala, Bengaluru',
      requiredDate: '2026-10-28',
      requiredTime: '11:00 AM',
      emergencyPriority: 'Critical (<2 hrs)',
      additionalNotes: 'Emergency coronary artery bypass surgery scheduled. Immediate O-negative donor required urgently.',
      status: 'Donors Contacted',
      createdAt: '2026-10-27T18:30:00.000Z',
      updatedAt: '2026-10-27T20:00:00.000Z'
    },
    {
      id: 'req_002',
      confirmationNumber: 'REQ-2026-7241',
      requesterName: 'Dr. Girish N.',
      requesterPhone: '+91 98455 12890',
      patientName: 'Radha Bai (Age 42)',
      bloodGroup: 'A+',
      unitsRequired: 3,
      unitsPledged: 3,
      state: 'Karnataka',
      district: 'Davanagere',
      city: 'Davanagere City',
      hospitalName: 'SS Institute of Medical Sciences (SSIMS)',
      hospitalAddress: 'NH-4 Bypass Road, Davanagere, Karnataka 577005',
      requiredDate: '2026-10-27',
      requiredTime: '04:00 PM',
      emergencyPriority: 'Urgent (<12 hrs)',
      additionalNotes: 'Severe post-partum hemorrhage. Donors arranged and cross-matched.',
      status: 'Fulfilled',
      createdAt: '2026-10-27T08:15:00.000Z',
      updatedAt: '2026-10-27T16:45:00.000Z'
    },
    {
      id: 'req_003',
      confirmationNumber: 'REQ-2026-9054',
      requesterName: 'Santosh Kumar',
      requesterPhone: '+91 94490 88219',
      patientName: 'Master Tanmay (Age 9)',
      bloodGroup: 'B+',
      unitsRequired: 1,
      unitsPledged: 0,
      state: 'Karnataka',
      district: 'Hubballi-Dharwad',
      city: 'Hubballi',
      hospitalName: 'Karnataka Institute of Medical Sciences (KIMS)',
      hospitalAddress: 'Vidyanagar, Hubballi, Karnataka 580022',
      requiredDate: '2026-10-29',
      requiredTime: '10:00 AM',
      emergencyPriority: 'Standard (24-48 hrs)',
      additionalNotes: 'Scheduled monthly transfusion for Thalassemia major patient.',
      status: 'Pending',
      createdAt: '2026-10-27T14:10:00.000Z',
      updatedAt: '2026-10-27T14:10:00.000Z'
    },
    {
      id: 'req_004',
      confirmationNumber: 'REQ-2026-6112',
      requesterName: 'Farhan Akhtar',
      requesterPhone: '+91 98201 99220',
      patientName: 'Zoya Khan (Age 26)',
      bloodGroup: 'AB-',
      unitsRequired: 2,
      unitsPledged: 1,
      state: 'Maharashtra',
      district: 'Mumbai City',
      city: 'Bandra',
      hospitalName: 'Lilavati Hospital & Research Centre',
      hospitalAddress: 'A-791, Bandra Reclamation, Bandra West, Mumbai',
      requiredDate: '2026-10-28',
      requiredTime: '02:00 PM',
      emergencyPriority: 'Urgent (<12 hrs)',
      additionalNotes: 'Multiple fracture trauma after road incident. AB- is rare, need at least 1 more donor.',
      status: 'Donors Contacted',
      createdAt: '2026-10-27T19:00:00.000Z',
      updatedAt: '2026-10-27T21:10:00.000Z'
    }
  ];

  const initialContacts: ContactRequest[] = [
    {
      id: 'cnt_001',
      donorId: 'don_ka_blr_01',
      donorName: 'Praveen Kumar',
      donorEmail: 'donor@lifedrop.org',
      requesterId: 'usr_req_01',
      requesterName: 'Ananya Sharma',
      requesterPhone: '+91 99160 44556',
      patientName: 'Venkatesh Murthy',
      hospitalName: 'St. John’s Hospital, Koramangala',
      bloodGroup: 'O+',
      message: 'Urgent requirement for cardiac surgery. Can you please donate tomorrow morning?',
      status: 'Accepted',
      donorPhoneRevealed: '+91 98860 33445',
      createdAt: '2026-10-26T16:00:00.000Z',
      updatedAt: '2026-10-26T16:45:00.000Z'
    }
  ];

  return {
    users: [adminUser, sampleDonorUser1, sampleRequesterUser],
    donors: initialDonors,
    bloodRequests: initialRequests,
    contactRequests: initialContacts,
    reports: [],
    inquiries: [
      {
        id: 'inq_001',
        name: 'Rotary Blood Bank Bengaluru',
        email: 'info@rotarybloodbank.org',
        phone: '+91 80 2226 1234',
        subject: 'Hospital and Blood Bank Partnership',
        category: 'Hospital Partner',
        message: 'We would like to integrate our camp schedules with LifeDrop to notify nearby eligible donors.',
        createdAt: '2026-10-20T11:00:00.000Z'
      }
    ]
  };
}

class DatabaseManager {
  private data: DatabaseSchema;

  constructor() {
    ensureDataDirectory();
    this.data = this.readFromDisk();
  }

  private readFromDisk(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(content);
      }
    } catch (err) {
      console.error('Error reading database file, reinitializing default data:', err);
    }
    const initial = getInitialData();
    this.writeToDisk(initial);
    return initial;
  }

  private writeToDisk(data: DatabaseSchema): void {
    ensureDataDirectory();
    const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, DB_FILE);
  }

  private save(): void {
    this.writeToDisk(this.data);
  }

  // --- Users & Auth ---
  findUserByEmail(email: string): StoredUser | undefined {
    return this.data.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  }

  findUserById(id: string): StoredUser | undefined {
    return this.data.users.find((u) => u.id === id);
  }

  createUser(userData: Omit<StoredUser, 'id' | 'createdAt'>): StoredUser {
    const newUser: StoredUser = {
      ...userData,
      id: `usr_${crypto.randomBytes(6).toString('hex')}`,
      createdAt: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  // --- Donors ---
  searchDonors(params: {
    bloodGroup?: string;
    state?: string;
    district?: string;
    city?: string;
    availability?: string;
    userLat?: number;
    userLon?: number;
    maxDistanceKm?: number;
    limit?: number;
    offset?: number;
  }): { donors: DonorProfile[]; total: number } {
    let filtered = this.data.donors.filter((d) => !d.isSuspended && d.consentSearch);

    if (params.bloodGroup && params.bloodGroup !== 'All' && params.bloodGroup !== 'Unknown') {
      const normalizedQueryBg = params.bloodGroup.replace(/\s/g, '+').trim().toUpperCase();
      filtered = filtered.filter((d) => d.bloodGroup.toUpperCase() === normalizedQueryBg);
    }

    if (params.state && params.state !== 'All') {
      filtered = filtered.filter((d) => d.state.toLowerCase() === params.state!.toLowerCase());
    }

    if (params.district && params.district !== 'All') {
      filtered = filtered.filter((d) => d.district.toLowerCase() === params.district!.toLowerCase());
    }

    if (params.city && params.city.trim() !== '') {
      const q = params.city.toLowerCase().trim();
      filtered = filtered.filter((d) => d.city.toLowerCase().includes(q));
    }

    if (params.availability && params.availability !== 'All') {
      filtered = filtered.filter((d) => d.availability === params.availability);
    }

    // Distance calculation if user provided coordinates
    if (params.userLat !== undefined && params.userLon !== undefined) {
      filtered = filtered.map((d) => {
        if (d.latitude !== undefined && d.longitude !== undefined) {
          const dist = calculateDistance(params.userLat!, params.userLon!, d.latitude, d.longitude);
          return { ...d, distanceKm: dist };
        }
        return d;
      });

      if (params.maxDistanceKm && params.maxDistanceKm > 0) {
        filtered = filtered.filter((d) => d.distanceKm === undefined || d.distanceKm <= params.maxDistanceKm!);
      }

      // Sort by distance ascending
      filtered.sort((a, b) => {
        const da = a.distanceKm ?? 999999;
        const db = b.distanceKm ?? 999999;
        return da - db;
      });
    } else {
      // Default sort by updatedAt desc
      filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }

    const total = filtered.length;
    const offset = params.offset || 0;
    const limit = params.limit || 20;
    const sliced = filtered.slice(offset, offset + limit);

    return { donors: sliced, total };
  }

  getDonorById(id: string): DonorProfile | undefined {
    return this.data.donors.find((d) => d.id === id);
  }

  getDonorByUserId(userId: string): DonorProfile | undefined {
    return this.data.donors.find((d) => d.userId === userId);
  }

  createDonor(donorData: Omit<DonorProfile, 'id' | 'createdAt' | 'updatedAt'>): DonorProfile {
    const newDonor: DonorProfile = {
      ...donorData,
      id: `don_${crypto.randomBytes(6).toString('hex')}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.donors.push(newDonor);
    this.save();
    return newDonor;
  }

  updateDonor(id: string, updates: Partial<DonorProfile>): DonorProfile | null {
    const index = this.data.donors.findIndex((d) => d.id === id);
    if (index === -1) return null;

    this.data.donors[index] = {
      ...this.data.donors[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.donors[index];
  }

  deleteDonor(id: string): boolean {
    const initialLen = this.data.donors.length;
    this.data.donors = this.data.donors.filter((d) => d.id !== id);
    if (this.data.donors.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  getAllDonorsForAdmin(): DonorProfile[] {
    return [...this.data.donors].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  // --- Blood Requests ---
  searchBloodRequests(params?: {
    bloodGroup?: string;
    state?: string;
    district?: string;
    status?: string;
    priority?: string;
  }): BloodRequest[] {
    let requests = [...this.data.bloodRequests];

    if (params?.bloodGroup && params.bloodGroup !== 'All') {
      const normalizedBg = params.bloodGroup.replace(/\s/g, '+').trim().toUpperCase();
      requests = requests.filter((r) => r.bloodGroup.toUpperCase() === normalizedBg);
    }
    if (params?.state && params.state !== 'All') {
      requests = requests.filter((r) => r.state.toLowerCase() === params.state!.toLowerCase());
    }
    if (params?.district && params.district !== 'All') {
      requests = requests.filter((r) => r.district.toLowerCase() === params.district!.toLowerCase());
    }
    if (params?.status && params.status !== 'All') {
      requests = requests.filter((r) => r.status === params.status);
    }
    if (params?.priority && params.priority !== 'All') {
      requests = requests.filter((r) => r.emergencyPriority.includes(params.priority!));
    }

    return requests.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getBloodRequestById(id: string): BloodRequest | undefined {
    return this.data.bloodRequests.find((r) => r.id === id);
  }

  getBloodRequestByTracking(code: string): BloodRequest | undefined {
    return this.data.bloodRequests.find(
      (r) => r.confirmationNumber.toUpperCase() === code.trim().toUpperCase()
    );
  }

  getBloodRequestsByRequester(requesterId?: string, requesterPhone?: string): BloodRequest[] {
    return this.data.bloodRequests.filter(
      (r) => (requesterId && r.requesterId === requesterId) || (requesterPhone && r.requesterPhone === requesterPhone)
    ).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createBloodRequest(requestData: Omit<BloodRequest, 'id' | 'confirmationNumber' | 'createdAt' | 'updatedAt'>): BloodRequest {
    const count = this.data.bloodRequests.length + 1;
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const confirmationNumber = `REQ-2026-${randomSuffix}`;

    const newRequest: BloodRequest = {
      ...requestData,
      id: `req_${crypto.randomBytes(6).toString('hex')}`,
      confirmationNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.bloodRequests.unshift(newRequest);
    this.save();
    return newRequest;
  }

  updateBloodRequest(id: string, updates: Partial<BloodRequest>): BloodRequest | null {
    const index = this.data.bloodRequests.findIndex((r) => r.id === id);
    if (index === -1) return null;

    this.data.bloodRequests[index] = {
      ...this.data.bloodRequests[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return this.data.bloodRequests[index];
  }

  // --- Contact Requests (Privacy Protection) ---
  getContactRequestsForDonor(donorId: string): ContactRequest[] {
    return this.data.contactRequests
      .filter((c) => c.donorId === donorId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getContactRequestsForRequester(requesterId?: string, requesterPhone?: string): ContactRequest[] {
    return this.data.contactRequests
      .filter((c) => (requesterId && c.requesterId === requesterId) || (requesterPhone && c.requesterPhone === requesterPhone))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createContactRequest(data: Omit<ContactRequest, 'id' | 'status' | 'createdAt' | 'updatedAt'>): ContactRequest {
    const newReq: ContactRequest = {
      ...data,
      id: `cnt_${crypto.randomBytes(6).toString('hex')}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.contactRequests.unshift(newReq);
    this.save();
    return newReq;
  }

  updateContactRequestStatus(id: string, status: 'Accepted' | 'Declined', donorPhoneRevealed?: string): ContactRequest | null {
    const index = this.data.contactRequests.findIndex((c) => c.id === id);
    if (index === -1) return null;

    this.data.contactRequests[index].status = status;
    if (status === 'Accepted' && donorPhoneRevealed) {
      this.data.contactRequests[index].donorPhoneRevealed = donorPhoneRevealed;
    }
    this.data.contactRequests[index].updatedAt = new Date().toISOString();
    this.save();
    return this.data.contactRequests[index];
  }

  // --- Reports ---
  createReport(data: Omit<DonorReport, 'id' | 'status' | 'createdAt'>): DonorReport {
    const newReport: DonorReport = {
      ...data,
      id: `rep_${crypto.randomBytes(6).toString('hex')}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    this.data.reports.unshift(newReport);
    this.save();
    return newReport;
  }

  getAllReports(): DonorReport[] {
    return [...this.data.reports].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  updateReportStatus(id: string, status: 'Action Taken' | 'Dismissed'): DonorReport | null {
    const index = this.data.reports.findIndex((r) => r.id === id);
    if (index === -1) return null;
    this.data.reports[index].status = status;
    this.save();
    return this.data.reports[index];
  }

  // --- Contact Inquiries ---
  createInquiry(data: Omit<ContactInquiry, 'id' | 'createdAt'>): ContactInquiry {
    const newInquiry: ContactInquiry = {
      ...data,
      id: `inq_${crypto.randomBytes(6).toString('hex')}`,
      createdAt: new Date().toISOString()
    };
    this.data.inquiries.unshift(newInquiry);
    this.save();
    return newInquiry;
  }

  getAllInquiries(): ContactInquiry[] {
    return [...this.data.inquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  // --- Statistics strictly calculated from real database records ---
  getStats(): SystemStats {
    const activeDonors = this.data.donors.filter((d) => !d.isSuspended && d.consentSearch);
    const availableDonors = activeDonors.filter((d) => d.availability === 'Available');
    const successfulConnections = this.data.contactRequests.filter((c) => c.status === 'Accepted').length;
    
    // Count distinct districts
    const distinctDistricts = new Set<string>();
    for (const d of this.data.donors) {
      if (d.district) distinctDistricts.add(`${d.state}:${d.district}`);
    }
    for (const r of this.data.bloodRequests) {
      if (r.district) distinctDistricts.add(`${r.state}:${r.district}`);
    }

    const bloodRequestsFulfilled = this.data.bloodRequests.filter((r) => r.status === 'Fulfilled').length;
    const criticalRequestsPending = this.data.bloodRequests.filter(
      (r) => r.emergencyPriority.includes('Critical') && r.status !== 'Fulfilled' && r.status !== 'Cancelled'
    ).length;

    return {
      totalRegisteredDonors: activeDonors.length,
      activeAvailableDonors: availableDonors.length,
      successfulConnections,
      supportedLocationsCount: Math.max(distinctDistricts.size, 1),
      bloodRequestsCount: this.data.bloodRequests.length,
      bloodRequestsFulfilled,
      criticalRequestsPending,
      lastUpdated: new Date().toISOString()
    };
  }
}

export const db = new DatabaseManager();
