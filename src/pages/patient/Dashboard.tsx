import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
    User, Calendar, FileText, Settings, LogOut,
    Clock, Download, Upload, ChevronRight, Activity, MapPin, Receipt
} from 'lucide-react';
import { doctors } from '@/data/mockData';
import { toast } from 'sonner';
import { InvoiceModal } from '@/components/payment/InvoiceModal';
import { Appointment } from '@/types';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const { appointments, medicalReports } = useData();
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedInvoiceAppt, setSelectedInvoiceAppt] = useState<Appointment | null>(null);

    // Filter data for the current user
    const myAppointments = appointments.filter(apt => apt.patientId === user?.id);
    const myReports = medicalReports.filter(rep => rep.patientId === user?.id);

    // Stats
    const upcomingAppointments = myAppointments.filter(apt => new Date(apt.date) > new Date());
    const pastAppointments = myAppointments.filter(apt => new Date(apt.date) <= new Date());
    const nextAppointment = upcomingAppointments[0];

    const getDoctor = (id: string) => doctors.find(d => d.id === id);

    const handleProfileUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Profile updated successfully!");
    };

    if (!user) {
        return (
            <Layout>
                <div className="container py-20 text-center">
                    <h2 className="text-2xl font-bold">Please sign in to view your dashboard</h2>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="container py-8 lg:py-12">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Sidebar Navigation */}
                    <aside className="w-full lg:w-64 flex-shrink-0 space-y-4">
                        <Card className="border-none shadow-soft bg-gradient-to-br from-primary/5 to-secondary/10">
                            <CardContent className="p-6 text-center">
                                <div className="h-20 w-20 rounded-full mx-auto mb-4 overflow-hidden border-2 border-primary/20">
                                    <img
                                        src={user.avatar || "https://ui-avatars.com/api/?name=" + user.firstName + "+" + user.lastName}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <h2 className="font-bold text-lg">{user.firstName} {user.lastName}</h2>
                                <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                            </CardContent>
                        </Card>

                        <nav className="space-y-1">
                            {[
                                { id: 'overview', label: 'Overview', icon: Activity },
                                { id: 'appointments', label: 'My Appointments', icon: Calendar },
                                { id: 'reports', label: 'Medical Reports', icon: FileText },
                                { id: 'profile', label: 'Profile Settings', icon: Settings },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === item.id
                                        ? 'bg-primary text-primary-foreground'
                                        : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.label}
                                </button>
                            ))}
                            <div className="pt-4 mt-4 border-t">
                                <button
                                    onClick={() => logout()}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                                >
                                    <LogOut className="h-4 w-4" />
                                    Sign Out
                                </button>
                            </div>
                        </nav>
                    </aside>

                    {/* Main Content Area */}
                    <main className="flex-1 min-w-0">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">

                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-6 animate-fade-in">
                                <div>
                                    <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
                                    <p className="text-muted-foreground">Welcome back, here's what's happening today.</p>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Upcoming Visits</CardTitle>
                                            <Calendar className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{upcomingAppointments.length}</div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{myReports.length}</div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Completed Visits</CardTitle>
                                            <Activity className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{pastAppointments.length}</div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Next Appointment Card */}
                                {nextAppointment && (
                                    <Card className="border-primary/20 bg-primary/5">
                                        <CardHeader>
                                            <CardTitle>Next Appointment</CardTitle>
                                            <CardDescription>You have a scheduled visit coming up soon.</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-bold">
                                                    {new Date(nextAppointment.date).getDate()}
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold">Dr. {getDoctor(nextAppointment.doctorId)?.firstName} {getDoctor(nextAppointment.doctorId)?.lastName}</h3>
                                                    <p className="text-sm text-muted-foreground capitalize">{getDoctor(nextAppointment.doctorId)?.specialization?.name}</p>
                                                    <div className="flex items-center gap-2 text-sm mt-1">
                                                        <Clock className="h-3 w-3" />
                                                        {nextAppointment.timeSlot.startTime} • {new Date(nextAppointment.date).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </div>
                                            <Button variant="outline" className="w-full sm:w-auto">Reschedule</Button>
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Recent Reports */}
                                <div>
                                    <h3 className="text-lg font-semibold mb-4">Recent Reports</h3>
                                    <div className="space-y-3">
                                        {myReports.slice(0, 3).map((report) => (
                                            <Card key={report.id} className="hover:shadow-md transition-shadow">
                                                <CardContent className="p-4 flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-10 w-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center">
                                                            <FileText className="h-5 w-5" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">{report.title}</p>
                                                            <p className="text-sm text-muted-foreground">{new Date(report.uploadedAt).toLocaleDateString()}</p>
                                                        </div>
                                                    </div>
                                                    <Button variant="ghost" size="icon">
                                                        <Download className="h-4 w-4" />
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Appointments Tab */}
                            <TabsContent value="appointments" className="space-y-6 animate-fade-in">
                                <div className="flex items-center justify-between">
                                    <h1 className="text-2xl font-bold tracking-tight">My Appointments</h1>
                                    <Button asChild>
                                        <a href="/book-appointment">Book New</a>
                                    </Button>
                                </div>

                                <div className="space-y-4">
                                    {myAppointments.length === 0 ? (
                                        <p className="text-muted-foreground text-center py-8">No appointments found.</p>
                                    ) : (
                                        myAppointments.map(apt => (
                                            <Card key={apt.id}>
                                                <CardContent className="p-6">
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                        <div className="flex items-start gap-4">
                                                            <img
                                                                src={getDoctor(apt.doctorId)?.avatar}
                                                                alt="Doctor"
                                                                className="h-12 w-12 rounded-full object-cover"
                                                            />
                                                            <div>
                                                                <h3 className="font-semibold text-lg">Dr. {getDoctor(apt.doctorId)?.firstName} {getDoctor(apt.doctorId)?.lastName}</h3>
                                                                <p className="text-muted-foreground">{getDoctor(apt.doctorId)?.specialization?.name}</p>
                                                                <div className="flex items-center gap-3 mt-2 text-sm">
                                                                    <Badge variant={apt.status === 'confirmed' ? 'default' : 'secondary'}>
                                                                        {apt.status}
                                                                    </Badge>
                                                                    {apt.payment && (
                                                                        <Badge variant="outline" className="border-green-500 text-green-600 bg-green-50">
                                                                            Paid ₹{apt.payment.amount}
                                                                        </Badge>
                                                                    )}
                                                                    <span className="flex items-center gap-1 text-muted-foreground ml-2">
                                                                        <Calendar className="h-4 w-4" />
                                                                        {new Date(apt.date).toLocaleDateString()}
                                                                    </span>
                                                                    <span className="flex items-center gap-1 text-muted-foreground">
                                                                        <Clock className="h-4 w-4" />
                                                                        {apt.timeSlot.startTime}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            {apt.payment && (
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() => setSelectedInvoiceAppt(apt)}
                                                                >
                                                                    <Receipt className="w-4 h-4 mr-2" />
                                                                    Invoice
                                                                </Button>
                                                            )}
                                                            {new Date(apt.date) > new Date() && (
                                                                <Button variant="ghost" className="text-destructive hover:bg-destructive/10">Cancel</Button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))
                                    )}
                                </div>
                            </TabsContent>

                            {/* Reports Tab */}
                            <TabsContent value="reports" className="space-y-6 animate-fade-in">
                                <div className="flex items-center justify-between">
                                    <h1 className="text-2xl font-bold tracking-tight">Medical Records</h1>
                                    <Button variant="outline">
                                        <Upload className="h-4 w-4 mr-2" />
                                        Upload Report
                                    </Button>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    {myReports.map((report) => (
                                        <Card key={report.id} className="hover:shadow-md transition-shadow">
                                            <CardContent className="p-6">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center">
                                                        <FileText className="h-6 w-6" />
                                                    </div>
                                                    <Badge variant="outline" className="uppercase text-xs">{report.type}</Badge>
                                                </div>
                                                <h3 className="font-semibold mb-1">{report.title}</h3>
                                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{report.description}</p>
                                                <div className="flex items-center justify-between mt-auto pt-4 border-t">
                                                    <span className="text-xs text-muted-foreground">{new Date(report.uploadedAt).toLocaleDateString()}</span>
                                                    <Button variant="ghost" size="sm" className="h-8">
                                                        <Download className="h-4 w-4 mr-2" />
                                                        Download
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </TabsContent>

                            {/* Profile Tab */}
                            <TabsContent value="profile" className="space-y-6 animate-fade-in">
                                <h1 className="text-2xl font-bold tracking-tight">Profile Settings</h1>
                                <Card>
                                    <CardContent className="p-6">
                                        <form onSubmit={handleProfileUpdate} className="space-y-6">
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label>First Name</Label>
                                                    <Input defaultValue={user.firstName} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Last Name</Label>
                                                    <Input defaultValue={user.lastName} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Email</Label>
                                                    <Input defaultValue={user.email} disabled className="bg-muted" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Phone Number</Label>
                                                    <Input defaultValue={user.phone} />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label>Address</Label>
                                                <Input defaultValue="123 Medical Drive, Hyd" placeholder="Street Address" />
                                            </div>

                                            <div className="pt-4 flex justify-end">
                                                <Button type="submit">Save Changes</Button>
                                            </div>
                                        </form>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                        </Tabs>
                    </main>
                </div>
            </div>

            <InvoiceModal
                isOpen={!!selectedInvoiceAppt}
                onClose={() => setSelectedInvoiceAppt(null)}
                appointment={selectedInvoiceAppt}
            />
        </Layout>
    );
}
