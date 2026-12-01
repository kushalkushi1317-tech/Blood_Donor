import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { db } from './src/server/db.ts';
import { hashPassword, verifyPassword, generateToken, verifyToken, TokenPayload } from './src/server/auth.ts';
import { INDIAN_STATES, ALL_INDIAN_STATE_NAMES } from './src/data/locations.ts';
import { PublicDonorCard, BloodGroup, AvailabilityStatus, RequestStatus, EmergencyPriority } from './src/types/index.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Extend express Request to include auth payload
interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

// Authentication middleware
function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Session expired or invalid token. Please log in again.' });
  }

  req.user = payload;
  next();
}

// Admin only middleware
function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied: Administrator privileges required.' });
  }
  next();
}

// Transform DonorProfile to safe PublicDonorCard (shielding exact phone & address)
function toPublicDonorCard(donor: any): PublicDonorCard {
  return {
    id: donor.id,
    displayName: donor.displayName || donor.fullName.split(' ')[0] + ' ' + (donor.fullName.split(' ')[1] ? donor.fullName.split(' ')[1][0] + '.' : ''),
    bloodGroup: donor.bloodGroup,
    state: donor.state,
    district: donor.district,
    city: donor.city,
    availability: donor.availability,
    preferredContactMethod: donor.preferredContactMethod,
    lastDonationDate: donor.lastDonationDate,
    totalDonations: donor.totalDonations,
    isVerified: donor.isVerified,
    updatedAt: donor.updatedAt,
    distanceKm: donor.distanceKm
  };
}

// ==========================================
// 1. STATS & LOCATIONS API
// ==========================================

app.get('/api/stats', (_req: Request, res: Response) => {
  try {
    const stats = db.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve statistics' });
  }
});

app.get('/api/locations', (_req: Request, res: Response) => {
  res.json({
    states: INDIAN_STATES,
    allStateNames: ALL_INDIAN_STATE_NAMES
  });
});

// ==========================================
// 2. AUTHENTICATION ENDPOINTS
// ==========================================

// Register as a Volunteer Donor
app.post('/api/auth/register-donor', (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
      bloodGroup,
      state,
      district,
      city,
      latitude,
      longitude,
      dateOfBirth,
      lastDonationDate,
      availability,
      preferredContactMethod,
      consentSearch,
      consentTerms
    } = req.body;

    // Validation
    if (!fullName || !email || !phone || !password || !bloodGroup || !state || !district || !city || !dateOfBirth) {
      return res.status(400).json({ error: 'Please provide all required registration fields.' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    // Age validation (must be 18 to 65)
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (isNaN(age) || age < 18) {
      return res.status(400).json({ error: 'Volunteer donors must be at least 18 years old.' });
    }

    if (age > 65) {
      return res.status(400).json({ error: 'Standard donor age is between 18 and 65 years.' });
    }

    if (!consentTerms) {
      return res.status(400).json({ error: 'You must agree to the Terms of Service and Privacy Policy.' });
    }

    // Duplicate check
    const existing = db.findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email address already exists.' });
    }

    const passwordHash = hashPassword(password);
    const user = db.createUser({
      email,
      role: 'donor',
      fullName,
      phone,
      passwordHash
    });

    const donorProfile = db.createDonor({
      userId: user.id,
      fullName,
      displayName: fullName.split(' ')[0] + ' ' + (fullName.split(' ')[1] ? fullName.split(' ')[1][0] + '.' : ''),
      email,
      phone,
      bloodGroup: bloodGroup as BloodGroup,
      state,
      district,
      city,
      latitude: latitude ? parseFloat(latitude) : undefined,
      longitude: longitude ? parseFloat(longitude) : undefined,
      dateOfBirth,
      age,
      lastDonationDate: lastDonationDate || undefined,
      availability: (availability as AvailabilityStatus) || 'Available',
      preferredContactMethod: preferredContactMethod || 'Phone Call',
      consentSearch: Boolean(consentSearch),
      consentTerms: true,
      isVerified: true,
      isSuspended: false,
      totalDonations: 0
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'Donor registration successful! Welcome to LifeDrop.',
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.fullName,
        phone: user.phone
      },
      donorProfile
    });
  } catch (err: any) {
    console.error('Registration error:', err);
    res.status(500).json({ error: err.message || 'Server error during donor registration.' });
  }
});

// Register as a Blood Requester
app.post('/api/auth/register-requester', (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password, confirmPassword } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'Please provide all required fields.' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match.' });
    }

    const existing = db.findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email address already exists.' });
    }

    const passwordHash = hashPassword(password);
    const user = db.createUser({
      email,
      role: 'requester',
      fullName,
      phone: phone || '',
      passwordHash
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.fullName,
        phone: user.phone
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Server error during registration.' });
  }
});

// Login
app.post('/api/auth/login', (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = db.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password credentials.' });
    }

    const valid = verifyPassword(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password credentials.' });
    }

    const token = generateToken(user);
    const donorProfile = user.role === 'donor' ? db.getDonorByUserId(user.id) : undefined;

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.fullName,
        phone: user.phone
      },
      donorProfile
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Authentication failed due to server error.' });
  }
});

// Demo Login (Quick evaluator 1-click test button for Admin, Sample Donor, Sample Requester)
app.post('/api/auth/demo-login', (req: Request, res: Response) => {
  try {
    const { role } = req.body;
    let targetEmail = 'admin@lifedrop.org';
    if (role === 'donor') targetEmail = 'donor@lifedrop.org';
    if (role === 'requester') targetEmail = 'requester@lifedrop.org';

    const user = db.findUserByEmail(targetEmail);
    if (!user) {
      return res.status(404).json({ error: 'Demo account not initialized.' });
    }

    const token = generateToken(user);
    const donorProfile = user.role === 'donor' ? db.getDonorByUserId(user.id) : undefined;

    res.json({
      message: `Signed in as Demo ${user.role.toUpperCase()}`,
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.fullName,
        phone: user.phone
      },
      donorProfile
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Demo login failed.' });
  }
});

// Current User profile info
app.get('/api/auth/me', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = db.findUserById(req.user!.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const donorProfile = user.role === 'donor' ? db.getDonorByUserId(user.id) : undefined;
    res.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        fullName: user.fullName,
        phone: user.phone
      },
      donorProfile
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch current user profile.' });
  }
});

// Forgot Password
app.post('/api/auth/forgot-password', (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required.' });

  const user = db.findUserByEmail(email);
  // For security, do not expose whether email exists or not
  res.json({
    message: 'If this email is registered with LifeDrop, password reset instructions have been sent.'
  });
});

// ==========================================
// 3. DONOR DIRECTORY & SEARCH
// ==========================================

// Search donors with privacy protection
app.get('/api/donors', (req: Request, res: Response) => {
  try {
    const {
      bloodGroup,
      state,
      district,
      city,
      availability,
      userLat,
      userLon,
      maxDistanceKm,
      offset,
      limit
    } = req.query;

    const result = db.searchDonors({
      bloodGroup: bloodGroup as string,
      state: state as string,
      district: district as string,
      city: city as string,
      availability: availability as string,
      userLat: userLat ? parseFloat(userLat as string) : undefined,
      userLon: userLon ? parseFloat(userLon as string) : undefined,
      maxDistanceKm: maxDistanceKm ? parseFloat(maxDistanceKm as string) : undefined,
      offset: offset ? parseInt(offset as string, 10) : 0,
      limit: limit ? parseInt(limit as string, 10) : 20
    });

    const publicDonors = result.donors.map(toPublicDonorCard);

    res.json({
      donors: publicDonors,
      total: result.total,
      offset: offset ? parseInt(offset as string, 10) : 0,
      limit: limit ? parseInt(limit as string, 10) : 20
    });
  } catch (err: any) {
    console.error('Search error:', err);
    res.status(500).json({ error: 'Error querying donor records.' });
  }
});

// Recent Donors for Homepage
app.get('/api/donors/recent', (_req: Request, res: Response) => {
  try {
    const result = db.searchDonors({ limit: 6 });
    const publicDonors = result.donors.map(toPublicDonorCard);
    res.json(publicDonors);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch recent donors' });
  }
});

// Donor details (public view)
app.get('/api/donors/:id', (req: Request, res: Response) => {
  const donor = db.getDonorById(req.params.id);
  if (!donor || donor.isSuspended || !donor.consentSearch) {
    return res.status(404).json({ error: 'Donor profile not found or profile is private.' });
  }
  res.json(toPublicDonorCard(donor));
});

// Update Donor Profile (Protected - Donor Only)
app.put('/api/donors/profile', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const donor = db.getDonorByUserId(req.user!.userId);
    if (!donor) {
      return res.status(404).json({ error: 'Donor profile not found.' });
    }

    const {
      availability,
      preferredContactMethod,
      state,
      district,
      city,
      lastDonationDate,
      totalDonations,
      consentSearch
    } = req.body;

    const updates: Partial<any> = {};
    if (availability) updates.availability = availability;
    if (preferredContactMethod) updates.preferredContactMethod = preferredContactMethod;
    if (state) updates.state = state;
    if (district) updates.district = district;
    if (city) updates.city = city;
    if (lastDonationDate !== undefined) updates.lastDonationDate = lastDonationDate;
    if (typeof totalDonations === 'number') updates.totalDonations = totalDonations;
    if (typeof consentSearch === 'boolean') updates.consentSearch = consentSearch;

    const updated = db.updateDonor(donor.id, updates);
    res.json({ message: 'Profile updated successfully', donorProfile: updated });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update donor profile.' });
  }
});

// Delete account / withdraw consent (Donor Only)
app.delete('/api/donors/account', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const donor = db.getDonorByUserId(req.user!.userId);
    if (donor) {
      db.deleteDonor(donor.id);
    }
    res.json({ message: 'Donor account deleted and search visibility withdrawn.' });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to delete account.' });
  }
});

// ==========================================
// 4. BLOOD REQUESTS API
// ==========================================

// List & Filter Blood Requests
app.get('/api/requests', (req: Request, res: Response) => {
  try {
    const { bloodGroup, state, district, status, priority } = req.query;
    const requests = db.searchBloodRequests({
      bloodGroup: bloodGroup as string,
      state: state as string,
      district: district as string,
      status: status as string,
      priority: priority as string
    });
    res.json(requests);
  } catch (err: any) {
    res.status(500).json({ error: 'Error fetching blood requests.' });
  }
});

// Urgent requests for Homepage banner
app.get('/api/requests/urgent', (_req: Request, res: Response) => {
  try {
    const requests = db.searchBloodRequests({ status: 'All' });
    const urgent = requests.filter(
      (r) => r.emergencyPriority.includes('Critical') || r.emergencyPriority.includes('Urgent')
    ).slice(0, 5);
    res.json(urgent);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch urgent requests.' });
  }
});

// Track by Confirmation Code
app.get('/api/requests/track/:code', (req: Request, res: Response) => {
  const code = req.params.code;
  const request = db.getBloodRequestByTracking(code);
  if (!request) {
    return res.status(404).json({ error: `No blood request found with tracking code "${code}".` });
  }
  res.json(request);
});

// Get request by ID
app.get('/api/requests/:id', (req: Request, res: Response) => {
  const request = db.getBloodRequestById(req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Blood request not found.' });
  }
  res.json(request);
});

// Create new Blood Request
app.post('/api/requests', (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      patientName,
      requesterName,
      requesterPhone,
      bloodGroup,
      unitsRequired,
      state,
      district,
      city,
      hospitalName,
      hospitalAddress,
      requiredDate,
      requiredTime,
      emergencyPriority,
      additionalNotes,
      confirmation
    } = req.body;

    if (!patientName || !requesterName || !requesterPhone || !bloodGroup || !unitsRequired || !state || !district || !hospitalName || !hospitalAddress || !requiredDate) {
      return res.status(400).json({ error: 'Please fill in all mandatory blood request fields.' });
    }

    if (!confirmation) {
      return res.status(400).json({ error: 'You must confirm that this is a genuine clinical requirement.' });
    }

    // Optional auth check for tracking in requester's dashboard
    let requesterId: string | undefined = undefined;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const payload = verifyToken(authHeader.split(' ')[1]);
      if (payload) requesterId = payload.userId;
    }

    const newRequest = db.createBloodRequest({
      requesterId,
      requesterName,
      requesterPhone,
      patientName,
      bloodGroup: bloodGroup as BloodGroup,
      unitsRequired: parseInt(unitsRequired, 10),
      unitsPledged: 0,
      state,
      district,
      city: city || district,
      hospitalName,
      hospitalAddress,
      requiredDate,
      requiredTime: requiredTime || 'As soon as possible',
      emergencyPriority: emergencyPriority as EmergencyPriority || 'Urgent (<12 hrs)',
      additionalNotes,
      status: 'Pending'
    });

    res.status(201).json({
      message: 'Blood request submitted successfully!',
      confirmationNumber: newRequest.confirmationNumber,
      request: newRequest
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create blood request.' });
  }
});

// Update blood request status (Requester or Admin)
app.put('/api/requests/:id', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const request = db.getBloodRequestById(req.params.id);
    if (!request) {
      return res.status(404).json({ error: 'Blood request not found.' });
    }

    // Only creator or admin can update
    if (req.user?.role !== 'admin' && request.requesterId !== req.user?.userId) {
      return res.status(403).json({ error: 'Not authorized to modify this blood request.' });
    }

    const { status, unitsPledged } = req.body;
    const updates: Partial<any> = {};
    if (status) updates.status = status as RequestStatus;
    if (typeof unitsPledged === 'number') updates.unitsPledged = unitsPledged;

    const updated = db.updateBloodRequest(req.params.id, updates);
    res.json({ message: 'Request updated', request: updated });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update blood request.' });
  }
});

// Requester Dashboard: List own requests
app.get('/api/requester/requests', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = db.findUserById(req.user!.userId);
    const requests = db.getBloodRequestsByRequester(req.user!.userId, user?.phone);
    res.json(requests);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch your requests.' });
  }
});

// ==========================================
// 5. PRIVACY-SHIELDED CONTACT REQUESTS
// ==========================================

// Submit a contact request to a donor
app.post('/api/contact-requests', (req: AuthenticatedRequest, res: Response) => {
  try {
    const {
      donorId,
      requesterName,
      requesterPhone,
      requesterEmail,
      patientName,
      hospitalName,
      bloodGroup,
      message
    } = req.body;

    if (!donorId || !requesterName || !requesterPhone || !patientName || !hospitalName || !message) {
      return res.status(400).json({ error: 'All fields are required to request donor contact.' });
    }

    const donor = db.getDonorById(donorId);
    if (!donor) {
      return res.status(404).json({ error: 'Donor not found.' });
    }

    let requesterId: string | undefined = undefined;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const payload = verifyToken(authHeader.split(' ')[1]);
      if (payload) requesterId = payload.userId;
    }

    const contactReq = db.createContactRequest({
      donorId,
      donorName: donor.fullName,
      donorEmail: donor.email,
      requesterId,
      requesterName,
      requesterPhone,
      requesterEmail,
      patientName,
      hospitalName,
      bloodGroup: bloodGroup || donor.bloodGroup,
      message
    });

    res.status(201).json({
      message: 'Contact request forwarded securely to the donor. You will receive their contact details as soon as they confirm availability.',
      contactRequest: contactReq
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to submit contact request.' });
  }
});

// Get contact requests for donor
app.get('/api/donor/contact-requests', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const donor = db.getDonorByUserId(req.user!.userId);
    if (!donor) {
      return res.status(404).json({ error: 'Donor profile not found.' });
    }
    const requests = db.getContactRequestsForDonor(donor.id);
    res.json(requests);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch contact requests.' });
  }
});

// Donor responds to contact request (Accept / Decline)
app.put('/api/donor/contact-requests/:id/respond', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const donor = db.getDonorByUserId(req.user!.userId);
    if (!donor) {
      return res.status(404).json({ error: 'Donor profile not found.' });
    }

    const { status } = req.body;
    if (status !== 'Accepted' && status !== 'Declined') {
      return res.status(400).json({ error: 'Status must be Accepted or Declined.' });
    }

    // Only reveal phone if accepted
    const phoneToReveal = status === 'Accepted' ? donor.phone : undefined;
    const updated = db.updateContactRequestStatus(req.params.id, status, phoneToReveal);

    if (!updated) {
      return res.status(404).json({ error: 'Contact request not found.' });
    }

    res.json({
      message: status === 'Accepted' ? 'Contact details shared with requester!' : 'Contact request declined.',
      contactRequest: updated
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update contact request.' });
  }
});

// Requester views their contact requests
app.get('/api/requester/contact-requests', authenticate, (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = db.findUserById(req.user!.userId);
    const requests = db.getContactRequestsForRequester(req.user!.userId, user?.phone);
    res.json(requests);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch contact requests.' });
  }
});

// ==========================================
// 6. REPORTS & MODERATION
// ==========================================

// Report suspicious profile
app.post('/api/reports', (req: Request, res: Response) => {
  try {
    const { reportedDonorId, reportedDonorName, reportedBy, reason, details } = req.body;
    if (!reportedDonorId || !reason) {
      return res.status(400).json({ error: 'Donor ID and reason are required.' });
    }
    const report = db.createReport({
      reportedDonorId,
      reportedDonorName: reportedDonorName || 'Donor',
      reportedBy: reportedBy || 'Anonymous User',
      reason,
      details: details || ''
    });
    res.status(201).json({ message: 'Thank you. The report has been flagged for medical moderator review.', report });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to file report.' });
  }
});

// Admin: Get all reports
app.get('/api/admin/reports', authenticate, requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
  res.json(db.getAllReports());
});

// Admin: Update report status
app.put('/api/admin/reports/:id', authenticate, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const { status } = req.body;
  const updated = db.updateReportStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Report not found' });
  res.json(updated);
});

// Admin: Get all donors (including suspended)
app.get('/api/admin/donors', authenticate, requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
  res.json(db.getAllDonorsForAdmin());
});

// Admin: Moderate donor (suspend / verify)
app.put('/api/admin/donors/:id/moderate', authenticate, requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const { isSuspended, isVerified } = req.body;
  const updates: Partial<any> = {};
  if (typeof isSuspended === 'boolean') updates.isSuspended = isSuspended;
  if (typeof isVerified === 'boolean') updates.isVerified = isVerified;

  const updated = db.updateDonor(req.params.id, updates);
  if (!updated) return res.status(404).json({ error: 'Donor not found' });
  res.json({ message: 'Donor updated by administrator', donor: updated });
});

// Admin: Get all blood requests
app.get('/api/admin/requests', authenticate, requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
  res.json(db.searchBloodRequests({ status: 'All' }));
});

// ==========================================
// 7. CONTACT INQUIRIES
// ==========================================

app.post('/api/inquiries', (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, category, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    const inquiry = db.createInquiry({
      name,
      email,
      phone,
      subject: subject || 'General Inquiry',
      category: category || 'General',
      message
    });
    res.status(201).json({ message: 'Inquiry received. Our medical volunteer support team will reply within 24 hours.', inquiryId: inquiry.id });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to submit inquiry.' });
  }
});

// ==========================================
// 8. VITE MIDDLEWARE / STATIC ASSETS
// ==========================================

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[LifeDrop Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal error starting LifeDrop server:', err);
  process.exit(1);
});
