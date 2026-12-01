export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type SearchBloodGroup = BloodGroup | 'Unknown' | 'All';

export type AvailabilityStatus = 'Available' | 'Temporarily Unavailable' | 'Unavailable';

export type RequestStatus = 
  | 'Pending' 
  | 'Donors Contacted' 
  | 'Partially Fulfilled' 
  | 'Fulfilled' 
  | 'Cancelled';

export type EmergencyPriority = 
  | 'Critical (<2 hrs)' 
  | 'Urgent (<12 hrs)' 
  | 'Standard (24-48 hrs)';

export type UserRole = 'donor' | 'requester' | 'admin';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  phone?: string;
  createdAt: string;
}

export interface DonorProfile {
  id: string;
  userId: string;
  fullName: string;
  displayName: string;
  email: string;
  phone: string; // masked in public responses unless contact accepted
  bloodGroup: BloodGroup;
  state: string;
  district: string;
  city: string;
  latitude?: number;
  longitude?: number;
  dateOfBirth: string;
  age: number;
  lastDonationDate?: string;
  availability: AvailabilityStatus;
  preferredContactMethod: 'Phone Call' | 'WhatsApp' | 'SMS' | 'In-App Request';
  consentSearch: boolean;
  consentTerms: boolean;
  isVerified: boolean;
  isSuspended: boolean;
  totalDonations: number;
  updatedAt: string;
  createdAt: string;
  distanceKm?: number;
}

export interface PublicDonorCard {
  id: string;
  displayName: string;
  bloodGroup: BloodGroup;
  state: string;
  district: string;
  city: string;
  availability: AvailabilityStatus;
  preferredContactMethod: string;
  lastDonationDate?: string;
  totalDonations: number;
  isVerified: boolean;
  updatedAt: string;
  distanceKm?: number;
}

export interface BloodRequest {
  id: string;
  confirmationNumber: string;
  requesterId?: string;
  requesterName: string;
  requesterPhone: string;
  patientName: string;
  bloodGroup: BloodGroup;
  unitsRequired: number;
  unitsPledged: number;
  state: string;
  district: string;
  city: string;
  hospitalName: string;
  hospitalAddress: string;
  requiredDate: string;
  requiredTime?: string;
  emergencyPriority: EmergencyPriority;
  additionalNotes?: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ContactRequest {
  id: string;
  donorId: string;
  donorName: string;
  donorEmail: string;
  requesterId?: string;
  requesterName: string;
  requesterPhone: string;
  requesterEmail?: string;
  patientName: string;
  hospitalName: string;
  bloodGroup: BloodGroup;
  message: string;
  status: 'Pending' | 'Accepted' | 'Declined';
  donorPhoneRevealed?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DonorReport {
  id: string;
  reportedDonorId: string;
  reportedDonorName: string;
  reportedBy: string;
  reason: string;
  details: string;
  status: 'Pending' | 'Action Taken' | 'Dismissed';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  category: 'General' | 'Emergency' | 'Feedback' | 'Hospital Partner' | 'Complaint';
  message: string;
  createdAt: string;
}

export interface SystemStats {
  totalRegisteredDonors: number;
  activeAvailableDonors: number;
  successfulConnections: number;
  supportedLocationsCount: number;
  bloodRequestsCount: number;
  bloodRequestsFulfilled: number;
  criticalRequestsPending: number;
  lastUpdated: string;
}
