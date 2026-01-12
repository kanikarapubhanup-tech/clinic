// ============= User & Auth Types =============

export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Patient extends User {
  role: 'patient';
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  bloodGroup?: string;
  address?: Address;
  emergencyContact?: EmergencyContact;
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: Specialization;
  qualifications: string[];
  experience: number; // years
  bio: string;
  consultationFee: number;
  rating: number;
  totalReviews: number;
  languages: string[];
  availableDays: DayOfWeek[];
  slotDuration: number; // minutes
  isAvailable: boolean;
}

export interface Admin extends User {
  role: 'admin';
  permissions: string[];
}

export interface Address {
  street: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

// ============= Specialization Types =============

export interface Specialization {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// ============= Appointment Types =============

export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'in-progress'
  | 'completed'
  | 'cancelled'
  | 'no-show';

export type AppointmentType = 'consultation' | 'follow-up' | 'emergency';

export interface TimeSlot {
  id: string;
  startTime: string; // HH:mm format
  endTime: string;
  isAvailable: boolean;
  isBooked: boolean;
}

export interface DaySchedule {
  date: Date;
  dayOfWeek: DayOfWeek;
  slots: TimeSlot[];
  isHoliday: boolean;
  holidayReason?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patient?: Patient;
  doctorId: string;
  doctor?: Doctor;
  date: Date;
  timeSlot: TimeSlot;
  type: AppointmentType;
  status: AppointmentStatus;
  symptoms?: string;
  notes?: string;
  prescription?: string;
  paymentId?: string;
  payment?: Payment;
  createdAt: Date;
  updatedAt: Date;
}

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

// ============= Payment Types =============

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'wallet' | 'cash';

export interface Payment {
  id: string;
  appointmentId: string;
  patientId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method?: PaymentMethod;
  transactionId?: string;
  gatewayResponse?: string;
  paidAt?: Date;
  createdAt: Date;
}

// ============= Medical Reports Types =============

export type ReportType =
  | 'lab-report'
  | 'prescription'
  | 'imaging'
  | 'discharge-summary'
  | 'other';

export interface MedicalReport {
  id: string;
  patientId: string;
  doctorId?: string;
  appointmentId?: string;
  type: ReportType;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number; // in bytes
  mimeType: string;
  uploadedAt: Date;
  sharedWithDoctors: string[]; // doctor IDs
}

// ============= Review Types =============

export interface Review {
  id: string;
  patientId: string;
  patient?: Patient;
  doctorId: string;
  appointmentId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: Date;
}

// ============= Notification Types =============

export type NotificationType =
  | 'appointment-booked'
  | 'appointment-reminder'
  | 'appointment-cancelled'
  | 'appointment-rescheduled'
  | 'payment-success'
  | 'payment-failed'
  | 'report-uploaded'
  | 'general';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

// ============= Clinic Info Types =============

export interface ClinicInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: Address;
  workingHours: WorkingHours[];
  socialLinks: SocialLinks;
  emergencyPhone: string;
}

export interface WorkingHours {
  day: DayOfWeek;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  youtube?: string;
}

// ============= Service Types =============

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  image?: string;
}

// ============= Testimonial Types =============

export interface Testimonial {
  id: string;
  patientName: string;
  patientAvatar?: string;
  rating: number;
  comment: string;
  date: Date;
  service?: string;
}

// ============= FAQ Types =============

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// ============= Stats Types =============

export interface ClinicStats {
  totalPatients: number;
  totalDoctors: number;
  totalAppointments: number;
  yearsOfExperience: number;
  successRate: number;
}

// ============= Auth Context Types =============

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<User | undefined>;
  loginWithOtp: (phone: string, otp: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  sendOtp: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, otp: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<void>;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  role?: UserRole;
}

// ============= Booking Context Types =============

export interface BookingState {
  selectedDoctor: Doctor | null;
  selectedDate: Date | null;
  selectedSlot: TimeSlot | null;
  appointmentType: AppointmentType;
  symptoms: string;
  step: number;
}

export interface BookingContextType extends BookingState {
  setDoctor: (doctor: Doctor) => void;
  setDate: (date: Date) => void;
  setSlot: (slot: TimeSlot) => void;
  setAppointmentType: (type: AppointmentType) => void;
  setSymptoms: (symptoms: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetBooking: () => void;
  confirmBooking: () => Promise<Appointment>;
}
