import type {
  Doctor,
  Patient,
  Specialization,
  Service,
  Testimonial,
  ClinicInfo,
  ClinicStats,
  FAQ,
  Appointment,
  TimeSlot,
  DaySchedule,
  MedicalReport,
  Payment,
  Notification
} from '@/types';

// ============= Specializations =============

export const specializations: Specialization[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Heart and cardiovascular system specialists',
    icon: 'Heart',
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    description: 'Skin, hair, and nail specialists',
    icon: 'Sparkles',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Bone, joint, and muscle specialists',
    icon: 'Bone',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Child healthcare specialists',
    icon: 'Baby',
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Brain and nervous system specialists',
    icon: 'Brain',
  },
  {
    id: 'gynecology',
    name: 'Gynecology',
    description: "Women's health specialists",
    icon: 'Heart',
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    description: 'Eye care specialists',
    icon: 'Eye',
  },
  {
    id: 'ent',
    name: 'ENT',
    description: 'Ear, nose, and throat specialists',
    icon: 'Ear',
  },
  {
    id: 'general',
    name: 'General Medicine',
    description: 'Primary healthcare physicians',
    icon: 'Stethoscope',
  },
  {
    id: 'dentistry',
    name: 'Dentistry',
    description: 'Oral health specialists',
    icon: 'Smile',
  },
];

// ============= Doctors =============

export const doctors: Doctor[] = [
  {
    id: 'dr-001',
    email: 'swetha.saiphani@clinic.com',
    phone: '+91 98765 43210',
    firstName: 'Swetha',
    lastName: 'SaiPhani',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    createdAt: new Date('2020-01-15'),
    updatedAt: new Date('2024-01-01'),
    specialization: specializations[0], // Cardiology
    qualifications: ['MBBS', 'MD (Cardiology)', 'DM (Cardiology)', 'FACC'],
    experience: 15,
    bio: 'Dr. Swetha SaiPhani is a renowned cardiologist with over 15 years of experience in treating complex heart conditions. She specializes in interventional cardiology and has performed over 5000 successful procedures.',
    consultationFee: 1500,
    rating: 4.9,
    totalReviews: 847,
    languages: ['English', 'Hindi', 'Telugu'],
    availableDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
    slotDuration: 30,
    isAvailable: true,
  },
  {
    id: 'dr-002',
    email: 'rajesh.kumar@clinic.com',
    phone: '+91 98765 43211',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    createdAt: new Date('2019-06-20'),
    updatedAt: new Date('2024-01-01'),
    specialization: specializations[2], // Orthopedics
    qualifications: ['MBBS', 'MS (Orthopedics)', 'Fellowship in Joint Replacement'],
    experience: 12,
    bio: 'Dr. Rajesh Kumar is an expert orthopedic surgeon specializing in joint replacement and sports medicine. He has trained at premier institutions across India and abroad.',
    consultationFee: 1200,
    rating: 4.8,
    totalReviews: 623,
    languages: ['English', 'Hindi', 'Kannada'],
    availableDays: ['monday', 'tuesday', 'thursday', 'friday', 'saturday'],
    slotDuration: 30,
    isAvailable: true,
  },
  {
    id: 'dr-003',
    email: 'priya.sharma@clinic.com',
    phone: '+91 98765 43212',
    firstName: 'Priya',
    lastName: 'Sharma',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    createdAt: new Date('2018-03-10'),
    updatedAt: new Date('2024-01-01'),
    specialization: specializations[1], // Dermatology
    qualifications: ['MBBS', 'MD (Dermatology)', 'Fellowship in Cosmetic Dermatology'],
    experience: 10,
    bio: 'Dr. Priya Sharma is a board-certified dermatologist with expertise in both medical and cosmetic dermatology. She is known for her patient-centric approach and advanced treatment methods.',
    consultationFee: 1000,
    rating: 4.9,
    totalReviews: 512,
    languages: ['English', 'Hindi', 'Marathi'],
    availableDays: ['monday', 'wednesday', 'thursday', 'friday', 'saturday'],
    slotDuration: 20,
    isAvailable: true,
  },
  {
    id: 'dr-004',
    email: 'amit.patel@clinic.com',
    phone: '+91 98765 43213',
    firstName: 'Amit',
    lastName: 'Patel',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    createdAt: new Date('2017-09-05'),
    updatedAt: new Date('2024-01-01'),
    specialization: specializations[4], // Neurology
    qualifications: ['MBBS', 'MD (Medicine)', 'DM (Neurology)'],
    experience: 18,
    bio: 'Dr. Amit Patel is a leading neurologist with expertise in stroke management, epilepsy, and neurodegenerative disorders. He has published extensively in international journals.',
    consultationFee: 1800,
    rating: 4.7,
    totalReviews: 389,
    languages: ['English', 'Hindi', 'Gujarati'],
    availableDays: ['tuesday', 'wednesday', 'thursday', 'saturday'],
    slotDuration: 45,
    isAvailable: true,
  },
  {
    id: 'dr-005',
    email: 'sunita.reddy@clinic.com',
    phone: '+91 98765 43214',
    firstName: 'Sunita',
    lastName: 'Reddy',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    createdAt: new Date('2016-11-12'),
    updatedAt: new Date('2024-01-01'),
    specialization: specializations[5], // Gynecology
    qualifications: ['MBBS', 'MS (OBG)', 'Fellowship in Reproductive Medicine'],
    experience: 14,
    bio: "Dr. Sunita Reddy is a highly experienced gynecologist specializing in high-risk pregnancies and fertility treatments. She is dedicated to providing compassionate care for women's health.",
    consultationFee: 1300,
    rating: 4.9,
    totalReviews: 756,
    languages: ['English', 'Hindi', 'Telugu', 'Tamil'],
    availableDays: ['monday', 'tuesday', 'wednesday', 'friday', 'saturday'],
    slotDuration: 30,
    isAvailable: true,
  },
  {
    id: 'dr-006',
    email: 'vikram.singh@clinic.com',
    phone: '+91 98765 43215',
    firstName: 'Vikram',
    lastName: 'Singh',
    role: 'doctor',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face',
    isVerified: true,
    createdAt: new Date('2019-02-28'),
    updatedAt: new Date('2024-01-01'),
    specialization: specializations[3], // Pediatrics
    qualifications: ['MBBS', 'MD (Pediatrics)', 'Fellowship in Neonatology'],
    experience: 11,
    bio: 'Dr. Vikram Singh is a compassionate pediatrician who specializes in newborn care and childhood developmental disorders. Parents trust him for his gentle approach with children.',
    consultationFee: 900,
    rating: 4.8,
    totalReviews: 892,
    languages: ['English', 'Hindi', 'Punjabi'],
    availableDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    slotDuration: 20,
    isAvailable: true,
  },
];

// ============= Services =============

export const services: Service[] = [
  {
    id: 'service-001',
    name: 'General Consultation',
    description: 'Comprehensive health check-ups and consultations with experienced physicians for all your primary healthcare needs.',
    icon: 'Stethoscope',
    features: [
      'Complete physical examination',
      'Health risk assessment',
      'Prescription and medication guidance',
      'Follow-up care planning',
    ],
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop',
  },
  {
    id: 'service-002',
    name: 'Specialized Care',
    description: 'Expert treatment from specialists across cardiology, neurology, orthopedics, and more for complex health conditions.',
    icon: 'Heart',
    features: [
      'Expert specialist consultations',
      'Advanced diagnostic services',
      'Personalized treatment plans',
      'Multidisciplinary approach',
    ],
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop',
  },
  {
    id: 'service-003',
    name: 'Diagnostic Services',
    description: 'State-of-the-art diagnostic facilities including laboratory tests, imaging, and specialized screenings.',
    icon: 'Microscope',
    features: [
      'Advanced lab testing',
      'Digital X-ray & imaging',
      'ECG & cardiac monitoring',
      'Quick report delivery',
    ],
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop',
  },
  {
    id: 'service-004',
    name: 'Emergency Care',
    description: '24/7 emergency medical services with rapid response teams and critical care facilities.',
    icon: 'Ambulance',
    features: [
      '24/7 availability',
      'Rapid response team',
      'Critical care unit',
      'Emergency surgeries',
    ],
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=600&fit=crop',
  },
  {
    id: 'service-005',
    name: 'Preventive Health',
    description: 'Comprehensive health screening packages and preventive care programs to keep you healthy.',
    icon: 'Shield',
    features: [
      'Annual health packages',
      'Vaccination programs',
      'Lifestyle counseling',
      'Health monitoring',
    ],
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=600&fit=crop',
  },
  {
    id: 'service-006',
    name: 'Telemedicine',
    description: 'Convenient online consultations from the comfort of your home with our expert doctors.',
    icon: 'Video',
    features: [
      'Video consultations',
      'Digital prescriptions',
      'Remote monitoring',
      'Easy appointment booking',
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
  },
];

// ============= Testimonials =============

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-001',
    patientName: 'Ananya Krishnan',
    patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    comment: 'Dr. Swetha SaiPhani saved my life. Her expertise in cardiology and her caring approach made my treatment journey much easier. The entire staff is wonderful and supportive.',
    date: new Date('2024-01-10'),
    service: 'Cardiology',
  },
  {
    id: 'testimonial-002',
    patientName: 'Rahul Menon',
    patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    comment: 'After my knee replacement surgery by Dr. Rajesh Kumar, I can walk without pain for the first time in years. The post-operative care was exceptional.',
    date: new Date('2024-01-05'),
    service: 'Orthopedics',
  },
  {
    id: 'testimonial-003',
    patientName: 'Meera Iyer',
    patientAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    comment: 'The dermatology treatment I received from Dr. Priya Sharma completely transformed my skin. Her attention to detail and follow-up care is remarkable.',
    date: new Date('2023-12-28'),
    service: 'Dermatology',
  },
  {
    id: 'testimonial-004',
    patientName: 'Suresh Nair',
    patientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    comment: 'Dr. Vikram Singh has been our family pediatrician for 5 years. His patience with children and thorough approach gives us complete peace of mind.',
    date: new Date('2023-12-20'),
    service: 'Pediatrics',
  },
  {
    id: 'testimonial-005',
    patientName: 'Lakshmi Venkatesh',
    patientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    comment: 'Dr. Sunita Reddy guided me through a difficult pregnancy with expertise and compassion. I am forever grateful for the care I received at this clinic.',
    date: new Date('2023-12-15'),
    service: 'Gynecology',
  },
  {
    id: 'testimonial-006',
    patientName: 'Arjun Sharma',
    patientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    rating: 4,
    comment: 'The online booking system is so convenient, and the clinic maintains excellent hygiene standards. Highly recommend for anyone looking for quality healthcare.',
    date: new Date('2023-12-10'),
    service: 'General Consultation',
  },
];

// ============= Clinic Info =============

export const clinicInfo: ClinicInfo = {
  name: 'Swetha SaiPhani Clinics',
  tagline: 'Your Health, Our Priority',
  description: 'Swetha SaiPhani Clinics is a premier healthcare facility dedicated to providing exceptional medical care with a patient-first approach. With state-of-the-art facilities and a team of renowned specialists, we are committed to your health and well-being.',
  phone: '+91 98765 43210',
  email: 'care@swethasaiphaniclinics.com',
  address: {
    street: '123 Healthcare Avenue, Jubilee Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500033',
    country: 'India',
  },
  workingHours: [
    { day: 'monday', isOpen: true, openTime: '08:00', closeTime: '20:00' },
    { day: 'tuesday', isOpen: true, openTime: '08:00', closeTime: '20:00' },
    { day: 'wednesday', isOpen: true, openTime: '08:00', closeTime: '20:00' },
    { day: 'thursday', isOpen: true, openTime: '08:00', closeTime: '20:00' },
    { day: 'friday', isOpen: true, openTime: '08:00', closeTime: '20:00' },
    { day: 'saturday', isOpen: true, openTime: '09:00', closeTime: '17:00' },
    { day: 'sunday', isOpen: false, openTime: '', closeTime: '' },
  ],
  socialLinks: {
    facebook: 'https://facebook.com/swethasaiphaniclinics',
    instagram: 'https://instagram.com/swethasaiphaniclinics',
    twitter: 'https://twitter.com/sspclinics',
    linkedin: 'https://linkedin.com/company/swethasaiphaniclinics',
    youtube: 'https://youtube.com/@swethasaiphaniclinics',
  },
  emergencyPhone: '+91 98765 00000',
};

// ============= Clinic Stats =============

// Sample Appointments
export const appointments: Appointment[] = [
  {
    id: 'apt-001',
    patientId: 'patient-001',
    doctorId: 'doc-1', // Dr. Sarah Wilson
    date: new Date(new Date().setDate(new Date().getDate() + 2)), // 2 days from now
    timeSlot: {
      id: 'slot-1',
      startTime: '10:00 AM',
      endTime: '10:30 AM',
      isAvailable: false,
      isBooked: true
    },
    type: 'consultation',
    status: 'confirmed',
    symptoms: 'Recurring headache and dizziness',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'apt-002',
    patientId: 'patient-001',
    doctorId: 'doc-2', // Dr. Rajesh Kumar
    date: new Date(new Date().setDate(new Date().getDate() - 15)), // 15 days ago
    timeSlot: {
      id: 'slot-2',
      startTime: '04:00 PM',
      endTime: '04:30 PM',
      isAvailable: false,
      isBooked: true
    },
    type: 'consultation',
    status: 'completed',
    symptoms: 'Annual cardiac checkup',
    notes: 'BP 120/80, normal EKG. Follow up in 6 months.',
    createdAt: new Date(new Date().setDate(new Date().getDate() - 20)),
    updatedAt: new Date(new Date().setDate(new Date().getDate() - 15))
  }
];

// Sample Medical Reports
export const medicalReports: MedicalReport[] = [
  {
    id: 'rep-001',
    patientId: 'patient-001',
    title: 'Blood Test Results',
    type: 'lab-report',
    description: 'Complete Blood Count (CBC) and Lipid Profile',
    fileName: 'CBC_Report_Jan2024.pdf',
    fileUrl: '#',
    fileSize: 2450000,
    mimeType: 'application/pdf',
    uploadedAt: new Date(new Date().setDate(new Date().getDate() - 14)),
    sharedWithDoctors: ['doc-2']
  },
  {
    id: 'rep-002',
    patientId: 'patient-001',
    title: 'MRI Scan - Brain',
    type: 'imaging',
    description: 'MRI scan reports for headache diagnosis',
    fileName: 'MRI_Brain_Scan.jpg',
    fileUrl: '#',
    fileSize: 5600000,
    mimeType: 'image/jpeg',
    uploadedAt: new Date(new Date().setDate(new Date().getDate() - 30)),
    sharedWithDoctors: ['doc-1']
  }
];

export const clinicStats: ClinicStats = {
  totalPatients: 5000,
  totalDoctors: 25,
  totalAppointments: 150000,
  yearsOfExperience: 15,
  successRate: 98.5,
};

// ============= FAQs =============

export const faqs: FAQ[] = [
  {
    id: 'faq-001',
    question: 'How do I book an appointment?',
    answer: 'You can book an appointment through our website by selecting a doctor, choosing an available time slot, and confirming your booking. You can also call our helpline for assistance.',
    category: 'Appointments',
  },
  {
    id: 'faq-002',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit/debit cards, UPI payments, net banking, and cash. You can also pay at the clinic if you prefer.',
    category: 'Payments',
  },
  {
    id: 'faq-003',
    question: 'Can I reschedule or cancel my appointment?',
    answer: 'Yes, you can reschedule or cancel your appointment up to 2 hours before the scheduled time through your patient dashboard or by calling us.',
    category: 'Appointments',
  },
  {
    id: 'faq-004',
    question: 'Do you offer telemedicine consultations?',
    answer: 'Yes, we offer video consultations with our doctors. You can book a telemedicine appointment through our website and consult from the comfort of your home.',
    category: 'Services',
  },
  {
    id: 'faq-005',
    question: 'How can I access my medical reports?',
    answer: 'You can access all your medical reports through your patient dashboard. Reports are uploaded within 24-48 hours of your visit or test.',
    category: 'Reports',
  },
  {
    id: 'faq-006',
    question: 'Is parking available at the clinic?',
    answer: 'Yes, we have free parking available for patients. Our parking attendants will assist you upon arrival.',
    category: 'Facilities',
  },
];

// ============= Sample Patient =============

export const samplePatient: Patient = {
  id: 'patient-001',
  email: 'john.doe@email.com',
  phone: '+91 99999 88888',
  firstName: 'John',
  lastName: 'Doe',
  role: 'patient',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=200&h=200&fit=crop&crop=face',
  isVerified: true,
  createdAt: new Date('2023-06-15'),
  updatedAt: new Date('2024-01-01'),
  dateOfBirth: new Date('1985-03-20'),
  gender: 'male',
  bloodGroup: 'O+',
  address: {
    street: '456 Sample Street, Banjara Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
    country: 'India',
  },
  emergencyContact: {
    name: 'Jane Doe',
    relationship: 'Spouse',
    phone: '+91 99999 77777',
  },
};

// ============= Sample Appointments =============

export const generateTimeSlots = (date: Date, doctorId: string): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const startHour = 9;
  const endHour = 18;

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const isBooked = Math.random() > 0.7;
      slots.push({
        id: `slot-${doctorId}-${date.toISOString().split('T')[0]}-${hour}-${minute}`,
        startTime: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
        endTime: `${hour.toString().padStart(2, '0')}:${(minute + 30).toString().padStart(2, '0')}`,
        isAvailable: !isBooked,
        isBooked,
      });
    }
  }

  return slots;
};

export const sampleAppointments: Appointment[] = [
  {
    id: 'apt-001',
    patientId: 'patient-001',
    patient: samplePatient,
    doctorId: 'dr-001',
    doctor: doctors[0],
    date: new Date('2024-01-20'),
    timeSlot: {
      id: 'slot-001',
      startTime: '10:00',
      endTime: '10:30',
      isAvailable: false,
      isBooked: true,
    },
    type: 'consultation',
    status: 'confirmed',
    symptoms: 'Chest pain and shortness of breath',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'apt-002',
    patientId: 'patient-001',
    patient: samplePatient,
    doctorId: 'dr-003',
    doctor: doctors[2],
    date: new Date('2024-01-18'),
    timeSlot: {
      id: 'slot-002',
      startTime: '14:00',
      endTime: '14:20',
      isAvailable: false,
      isBooked: true,
    },
    type: 'follow-up',
    status: 'completed',
    symptoms: 'Skin rash follow-up',
    notes: 'Condition improving. Continue medication for 2 more weeks.',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    id: 'apt-003',
    patientId: 'patient-001',
    patient: samplePatient,
    doctorId: 'dr-002',
    doctor: doctors[1],
    date: new Date('2024-01-25'),
    timeSlot: {
      id: 'slot-003',
      startTime: '11:00',
      endTime: '11:30',
      isAvailable: false,
      isBooked: true,
    },
    type: 'consultation',
    status: 'pending',
    symptoms: 'Knee pain while climbing stairs',
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16'),
  },
];

// ============= Sample Payments =============

export const samplePayments: Payment[] = [
  {
    id: 'pay-001',
    appointmentId: 'apt-001',
    patientId: 'patient-001',
    amount: 1500,
    currency: 'INR',
    status: 'completed',
    method: 'upi',
    transactionId: 'TXN123456789',
    paidAt: new Date('2024-01-15'),
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'pay-002',
    appointmentId: 'apt-002',
    patientId: 'patient-001',
    amount: 1000,
    currency: 'INR',
    status: 'completed',
    method: 'card',
    transactionId: 'TXN987654321',
    paidAt: new Date('2024-01-10'),
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'pay-003',
    appointmentId: 'apt-003',
    patientId: 'patient-001',
    amount: 1200,
    currency: 'INR',
    status: 'pending',
    createdAt: new Date('2024-01-16'),
  },
];

// ============= Sample Medical Reports =============

export const sampleReports: MedicalReport[] = [
  {
    id: 'report-001',
    patientId: 'patient-001',
    doctorId: 'dr-001',
    appointmentId: 'apt-001',
    type: 'lab-report',
    title: 'Complete Blood Count (CBC)',
    description: 'Routine blood work for cardiac checkup',
    fileUrl: '/reports/cbc-report.pdf',
    fileName: 'CBC_Report_Jan2024.pdf',
    fileSize: 245000,
    mimeType: 'application/pdf',
    uploadedAt: new Date('2024-01-15'),
    sharedWithDoctors: ['dr-001'],
  },
  {
    id: 'report-002',
    patientId: 'patient-001',
    doctorId: 'dr-001',
    appointmentId: 'apt-001',
    type: 'imaging',
    title: 'ECG Report',
    description: 'Electrocardiogram for heart rhythm analysis',
    fileUrl: '/reports/ecg-report.pdf',
    fileName: 'ECG_Report_Jan2024.pdf',
    fileSize: 520000,
    mimeType: 'application/pdf',
    uploadedAt: new Date('2024-01-15'),
    sharedWithDoctors: ['dr-001'],
  },
  {
    id: 'report-003',
    patientId: 'patient-001',
    doctorId: 'dr-003',
    appointmentId: 'apt-002',
    type: 'prescription',
    title: 'Dermatology Prescription',
    description: 'Medication for skin rash treatment',
    fileUrl: '/reports/prescription.pdf',
    fileName: 'Prescription_Derma_Jan2024.pdf',
    fileSize: 125000,
    mimeType: 'application/pdf',
    uploadedAt: new Date('2024-01-18'),
    sharedWithDoctors: ['dr-003'],
  },
];

// ============= Sample Notifications =============

export const sampleNotifications: Notification[] = [
  {
    id: 'notif-001',
    userId: 'patient-001',
    type: 'appointment-booked',
    title: 'Appointment Confirmed',
    message: 'Your appointment with Dr. Swetha SaiPhani on Jan 20, 2024 at 10:00 AM has been confirmed.',
    isRead: false,
    metadata: { appointmentId: 'apt-001' },
    createdAt: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 'notif-002',
    userId: 'patient-001',
    type: 'payment-success',
    title: 'Payment Successful',
    message: 'Payment of ₹1,500 for your appointment has been processed successfully.',
    isRead: true,
    metadata: { paymentId: 'pay-001' },
    createdAt: new Date('2024-01-15T10:32:00'),
  },
  {
    id: 'notif-003',
    userId: 'patient-001',
    type: 'appointment-reminder',
    title: 'Upcoming Appointment',
    message: 'Reminder: You have an appointment with Dr. Swetha SaiPhani tomorrow at 10:00 AM.',
    isRead: false,
    metadata: { appointmentId: 'apt-001' },
    createdAt: new Date('2024-01-19T09:00:00'),
  },
  {
    id: 'notif-004',
    userId: 'patient-001',
    type: 'report-uploaded',
    title: 'New Report Available',
    message: 'Your ECG Report has been uploaded and is available for viewing.',
    isRead: false,
    metadata: { reportId: 'report-002' },
    createdAt: new Date('2024-01-15T15:00:00'),
  },
];
