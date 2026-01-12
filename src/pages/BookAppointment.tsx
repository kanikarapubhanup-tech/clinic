import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    CalendarIcon, Clock, User, Mail, Phone, CreditCard, CheckCircle2,
    Stethoscope, MapPin, Star, AlertCircle, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Layout } from '@/components/layout/Layout';
import { toast } from "sonner";
import { format } from "date-fns";
import { PaymentModal } from "@/components/payment/PaymentModal";
import { doctors } from '@/data/mockData';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { Appointment } from '@/types';

// Mock time slots
const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
];

export default function BookAppointment() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addAppointment } = useData();

    const [step, setStep] = useState(1);
    const [selectedDoctor, setSelectedDoctor] = useState<string>('');
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string>('');
    const [patientDetails, setPatientDetails] = useState({
        name: '',
        email: '',
        phone: '',
        reason: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    // Pre-fill details if user is logged in
    useEffect(() => {
        if (user) {
            setPatientDetails(prev => ({
                ...prev,
                name: `${user.firstName} ${user.lastName}`,
                email: user.email,
                phone: user.phone || ''
            }));
        }
    }, [user]);

    const selectedDoctorData = doctors.find(d => d.id === selectedDoctor);

    const handleDoctorSelect = (doctorId: string) => {
        setSelectedDoctor(doctorId);
        setStep(2);
    };

    const handleDateSelect = (date: Date | undefined) => {
        setSelectedDate(date);
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setStep(3);
    };

    const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setPatientDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleConfirmBooking = () => {
        if (!selectedDoctor || !selectedDate || !selectedTime || !patientDetails.name || !patientDetails.email || !patientDetails.phone) {
            toast.error("Please complete all booking steps and patient details.");
            return;
        }
        setIsPaymentModalOpen(true);
    };

    const handlePaymentSuccess = (transactionId: string) => {
        setIsPaymentModalOpen(false);
        setIsSubmitting(true);

        // Create new appointment
        const newAppointment: Appointment = {
            id: `apt-${Date.now()}`,
            patientId: user?.id || 'guest',
            doctorId: selectedDoctor,
            date: selectedDate || new Date(),
            timeSlot: {
                id: 'slot-' + Date.now(),
                startTime: selectedTime,
                endTime: '10:30', // Mock end time
                isAvailable: false,
                isBooked: true
            },
            type: 'consultation',
            status: 'confirmed',
            symptoms: patientDetails.reason,
            createdAt: new Date(),
            updatedAt: new Date(),
            paymentId: transactionId,
            payment: {
                id: `pay-${transactionId}`,
                appointmentId: `apt-${Date.now()}`,
                patientId: user?.id || 'guest',
                amount: selectedDoctorData?.consultationFee || 500,
                currency: 'INR',
                status: 'completed',
                method: 'card',
                transactionId: transactionId,
                createdAt: new Date()
            }
        };

        addAppointment(newAppointment);

        toast.success("Appointment Booked Successfully!", {
            description: `Booking ID: ${newAppointment.id} | Txn: ${transactionId}`,
        });

        setTimeout(() => {
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <Layout>
            <div className="container py-8 lg:py-12">
                <div className="mb-12">
                    <div className="flex justify-between relative max-w-3xl mx-auto">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -z-10 -translate-y-1/2" />

                        {[
                            { id: 1, label: 'Doctor', icon: Stethoscope },
                            { id: 2, label: 'Date & Time', icon: Clock },
                            { id: 3, label: 'Details', icon: User },
                            { id: 4, label: 'Payment', icon: CreditCard },
                        ].map((s) => (
                            <div key={s.id} className="flex flex-col items-center gap-2 bg-background px-2">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors
                                    ${step >= s.id
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-muted-foreground/30 text-muted-foreground'}`}
                                >
                                    {step > s.id ? <CheckCircle2 className="w-6 h-6" /> : <s.icon className="w-5 h-5" />}
                                </div>
                                <span className={`text-sm font-medium ${step >= s.id ? 'text-primary' : 'text-muted-foreground'}`}>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Step 1: Select Doctor */}
                    {step === 1 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold mb-2">Select a Doctor</h2>
                                <p className="text-muted-foreground">Choose from our experienced medical professionals</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                {doctors.map((doctor) => (
                                    <div
                                        key={doctor.id}
                                        onClick={() => handleDoctorSelect(doctor.id)}
                                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:border-primary/50 hover:bg-muted/50
                                        ${selectedDoctor === doctor.id ? 'border-primary bg-primary/5 shadow-md' : 'border-border'}`}
                                    >
                                        <div className="flex gap-4">
                                            <div className="relative">
                                                <img
                                                    src={doctor.avatar}
                                                    alt={doctor.firstName}
                                                    className="w-16 h-16 rounded-full object-cover"
                                                />
                                                <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-background ${doctor.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg">Dr. {doctor.firstName} {doctor.lastName}</h3>
                                                <p className="text-primary text-sm mb-1">{doctor.specialization.name}</p>
                                                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                    <span>{doctor.rating}</span>
                                                    <span className="mx-1">•</span>
                                                    <span>{doctor.experience} years exp.</span>
                                                </div>
                                                <p className="text-sm font-medium">₹{doctor.consultationFee} Consultation Fee</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Date & Time */}
                    {step === 2 && (
                        <div className="space-y-8 animate-fade-in">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold mb-2">Select Schedule</h2>
                                <p className="text-muted-foreground">Pick a convenient date and time slot</p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <Card>
                                    <CardContent className="p-4">
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={handleDateSelect}
                                            disabled={(date) => date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 2))}
                                            className="rounded-md border mx-auto"
                                        />
                                    </CardContent>
                                </Card>

                                <div className="space-y-4">
                                    <h3 className="font-semibold mb-3">Available Time Slots</h3>
                                    {selectedDate ? (
                                        <div className="grid grid-cols-3 gap-3">
                                            {timeSlots.map((time) => (
                                                <Button
                                                    key={time}
                                                    variant={selectedTime === time ? "default" : "outline"}
                                                    onClick={() => handleTimeSelect(time)}
                                                    className="w-full"
                                                >
                                                    {time}
                                                </Button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg text-muted-foreground">
                                            <CalendarIcon className="w-12 h-12 mb-2 opacity-20" />
                                            <p>Please select a date to view available time slots</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-between pt-4">
                                <Button variant="outline" onClick={() => setStep(1)}>
                                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Patient Details */}
                    {step === 3 && (
                        <div className="space-y-8 animate-fade-in">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold mb-2">Patient Details</h2>
                                <p className="text-muted-foreground">Fill in your information to proceed</p>
                            </div>

                            <Card>
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Full Name</Label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                <Input id="name" name="name" placeholder="John Doe" value={patientDetails.name} onChange={handlePatientChange} className="pl-10" required />
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email</Label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input id="email" name="email" type="email" placeholder="john@example.com" value={patientDetails.email} onChange={handlePatientChange} className="pl-10" required />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone Number</Label>
                                                <div className="relative">
                                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input id="phone" name="phone" placeholder="+91 98765 43210" value={patientDetails.phone} onChange={handlePatientChange} className="pl-10" required />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="reason">Reason for Visit</Label>
                                            <Textarea id="reason" name="reason" placeholder="Brief description of symptoms" value={patientDetails.reason} onChange={handlePatientChange} rows={3} />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex justify-between pt-4">
                                <Button variant="outline" onClick={() => setStep(2)}>
                                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                                </Button>
                                <Button onClick={() => setStep(4)}>
                                    Continue to Review <ChevronRight className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Summary */}
                    {step === 4 && (
                        <div className="space-y-8 animate-fade-in">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold mb-2">Review Appointment</h2>
                                <p className="text-muted-foreground">Verify your details before confirming</p>
                            </div>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Appointment Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <img src={selectedDoctorData?.avatar} alt={selectedDoctorData?.firstName} className="h-12 w-12 rounded-full object-cover" />
                                        <div>
                                            <p className="font-medium">Dr. {selectedDoctorData?.firstName} {selectedDoctorData?.lastName}</p>
                                            <p className="text-sm text-muted-foreground">{selectedDoctorData?.specialization.name}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm mt-4">
                                        <div>
                                            <span className="text-muted-foreground block">Date</span>
                                            <span className="font-medium">{selectedDate && format(selectedDate, 'PPP')}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground block">Time</span>
                                            <span className="font-medium">{selectedTime}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground block">Patient</span>
                                            <span className="font-medium">{patientDetails.name}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted-foreground block">Phone</span>
                                            <span className="font-medium">{patientDetails.phone}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="flex justify-between pt-4">
                                <Button variant="outline" onClick={() => setStep(3)}>
                                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                                </Button>
                                <Button onClick={handleConfirmBooking} disabled={isSubmitting}>
                                    {isSubmitting ? 'Booking...' : 'Confirm & Pay'}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                <PaymentModal
                    isOpen={isPaymentModalOpen}
                    onClose={() => setIsPaymentModalOpen(false)}
                    onSuccess={handlePaymentSuccess}
                    amount={selectedDoctorData?.consultationFee || 500}
                    doctorName={selectedDoctorData ? `Dr. ${selectedDoctorData.firstName} ${selectedDoctorData.lastName}` : undefined}
                />
            </div>
        </Layout>
    );
}
