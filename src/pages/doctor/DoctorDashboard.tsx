import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
    LayoutDashboard, Calendar, Users, Settings, LogOut,
    Clock, ChevronRight, Activity, FileText, CheckCircle, XCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function DoctorDashboard() {
    const { user, logout } = useAuth();
    const { appointments } = useData();
    const [activeTab, setActiveTab] = useState('overview');

    // Filter appointments for this doctor
    const myAppointments = appointments.filter(apt => apt.doctorId === user?.id);

    // Sort by date/time
    myAppointments.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaysAppointments = myAppointments.filter(apt => {
        const aptDate = new Date(apt.date);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === today.getTime();
    });

    const upcomingAppointments = myAppointments.filter(apt => new Date(apt.date) > new Date());
    const pendingAppointments = myAppointments.filter(apt => apt.status === 'pending');

    // Unique patients
    const uniquePatients = Array.from(new Set(myAppointments.map(a => a.patientId))).length;

    const handleUpdateStatus = (id: string, newStatus: string) => {
        // Logic to update status would go here (requires DataContext update function)
        toast.success(`Appointment marked as ${newStatus}`);
    };

    if (!user || user.role !== 'doctor') {
        return (
            <Layout>
                <div className="container py-20 text-center">
                    <h2 className="text-2xl font-bold">Access Denied</h2>
                    <p className="text-muted-foreground">You must be logged in as a doctor to view this page.</p>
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
                        <Card className="border-none shadow-soft bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
                            <CardContent className="p-6 text-center">
                                <div className="h-20 w-20 rounded-full mx-auto mb-4 overflow-hidden border-2 border-primary/20">
                                    <img
                                        src={user.avatar || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}`}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <h2 className="font-bold text-lg">Dr. {user.firstName} {user.lastName}</h2>
                                <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                            </CardContent>
                        </Card>

                        <nav className="space-y-1">
                            {[
                                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                                { id: 'schedule', label: 'My Schedule', icon: Calendar },
                                { id: 'patients', label: 'My Patients', icon: Users },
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
                                    <p className="text-muted-foreground">Welcome back, Dr. {user.lastName}. Here's your daily summary.</p>
                                </div>

                                {/* Stats Grid */}
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
                                            <Calendar className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{todaysAppointments.length}</div>
                                            <p className="text-xs text-muted-foreground">
                                                {upcomingAppointments.length} upcoming this week
                                            </p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                                            <Activity className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{pendingAppointments.length}</div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                                            <Users className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{uniquePatients}</div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Today's Schedule Preview */}
                                <div>
                                    <h2 className="text-lg font-semibold mb-4">Today's Schedule</h2>
                                    {todaysAppointments.length === 0 ? (
                                        <Card className="bg-muted/50 border-dashed">
                                            <CardContent className="h-32 flex items-center justify-center text-muted-foreground">
                                                No appointments scheduled for today.
                                            </CardContent>
                                        </Card>
                                    ) : (
                                        <div className="space-y-3">
                                            {todaysAppointments.map((apt) => (
                                                <Card key={apt.id} className="hover:shadow-md transition-all">
                                                    <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                                                        <div className="flex items-center gap-4">
                                                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                                {apt.timeSlot.startTime}
                                                            </div>
                                                            <div>
                                                                <h3 className="font-semibold">{apt.patientId}</h3> {/* In real app, look up patient name */}
                                                                <p className="text-sm text-muted-foreground">{apt.type} • {apt.symptoms}</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                                                            <Button size="sm" onClick={() => handleUpdateStatus(apt.id, 'completed')}>
                                                                Start Visit
                                                            </Button>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </TabsContent>

                            {/* Schedule Tab */}
                            <TabsContent value="schedule" className="space-y-6 animate-fade-in">
                                <div className="flex items-center justify-between">
                                    <h1 className="text-2xl font-bold tracking-tight">My Schedule</h1>
                                    <Button variant="outline">
                                        <Calendar className="mr-2 h-4 w-4" /> Sync Calendar
                                    </Button>
                                </div>

                                <div className="space-y-4">
                                    {myAppointments.length === 0 ? (
                                        <p className="text-center text-muted-foreground py-10">No appointments found.</p>
                                    ) : (
                                        myAppointments.map(apt => (
                                            <Card key={apt.id}>
                                                <CardContent className="p-6">
                                                    <div className="flex flex-col md:flex-row gap-4 justify-between">
                                                        <div className="flex gap-4">
                                                            <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center flex-shrink-0">
                                                                <Clock className="h-5 w-5" />
                                                            </div>
                                                            <div>
                                                                <div className="flex items-center gap-2 mb-1">
                                                                    <span className="font-semibold text-lg">{new Date(apt.date).toLocaleDateString()} at {apt.timeSlot.startTime}</span>
                                                                    <Badge variant={apt.status === 'confirmed' ? 'default' : 'secondary'}>{apt.status}</Badge>
                                                                </div>
                                                                <p className="text-muted-foreground">Patient ID: {apt.patientId}</p>
                                                                <p className="text-sm mt-1 bg-muted/50 p-2 rounded inline-block">
                                                                    <span className="font-medium">Reason:</span> {apt.symptoms}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            {apt.status === 'pending' && (
                                                                <>
                                                                    <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
                                                                        <CheckCircle className="h-4 w-4 mr-1" /> Confirm
                                                                    </Button>
                                                                    <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                                                                        <XCircle className="h-4 w-4 mr-1" /> Reject
                                                                    </Button>
                                                                </>
                                                            )}
                                                            <Button variant="ghost" size="sm">View Details</Button>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))
                                    )}
                                </div>
                            </TabsContent>

                            {/* Patients Tab */}
                            <TabsContent value="patients" className="space-y-6 animate-fade-in">
                                <h1 className="text-2xl font-bold tracking-tight">My Patients</h1>
                                <Card>
                                    <CardContent className="p-8 text-center text-muted-foreground">
                                        <Users className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                        <p>Patient directory implementation coming soon.</p>
                                        <p className="text-sm">You have treated {uniquePatients} unique patients.</p>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Profile Tab */}
                            {/* Profile Tab */}
                            <TabsContent value="profile" className="space-y-6 animate-fade-in">
                                <h1 className="text-2xl font-bold tracking-tight">Doctor Profile</h1>
                                <Card>
                                    <CardContent className="p-6">
                                        <form className="space-y-4">
                                            <div className="grid md:grid-cols-2 gap-4">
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
                                                    <Label>Phone</Label>
                                                    <Input defaultValue={user.phone} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Specialization</Label>
                                                    <Input defaultValue={(user as any).specialization?.name} disabled className="bg-muted" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Experience (Years)</Label>
                                                    <Input defaultValue={(user as any).experience} type="number" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Qualifications</Label>
                                                    <Input defaultValue={(user as any).qualifications?.join(', ')} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Languages</Label>
                                                    <Input defaultValue={(user as any).languages?.join(', ')} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Consultation Fee (₹)</Label>
                                                    <Input defaultValue={(user as any).consultationFee} type="number" />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label>Professional Bio</Label>
                                                <textarea
                                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                    defaultValue={(user as any).bio}
                                                    rows={4}
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <Label>Available Days</Label>
                                                <div className="flex flex-wrap gap-2">
                                                    {(user as any).availableDays?.map((day: string) => (
                                                        <Badge key={day} variant="secondary" className="capitalize">
                                                            {day}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="flex justify-end pt-4">
                                                <Button>Save Changes</Button>
                                            </div>
                                        </form>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </main>
                </div>
            </div>
        </Layout>
    );
}
