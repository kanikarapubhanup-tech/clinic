import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
    LayoutDashboard, Users, UserPlus, Settings, LogOut,
    Stethoscope, Activity, DollarSign, Search, MoreHorizontal
} from 'lucide-react';
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { doctors, samplePatient, clinicStats } from '@/data/mockData';
import { toast } from 'sonner';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDoctors = doctors.filter(doc =>
        doc.firstName.includes(searchTerm) ||
        doc.lastName.includes(searchTerm) ||
        doc.specialization.name.includes(searchTerm)
    );

    const handleAction = (action: string) => {
        toast.info(`${action} functionality coming soon`);
    };

    if (!user || user.role !== 'admin') {
        return (
            <Layout>
                <div className="container py-20 text-center">
                    <h2 className="text-2xl font-bold">Access Denied</h2>
                    <p className="text-muted-foreground">You must be logged in as an administrator to view this page.</p>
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
                        <Card className="border-none shadow-soft bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                            <CardContent className="p-6 text-center">
                                <div className="h-20 w-20 rounded-full mx-auto mb-4 overflow-hidden bg-white/10 flex items-center justify-center">
                                    <span className="text-2xl font-bold">AD</span>
                                </div>
                                <h2 className="font-bold text-lg">Administrator</h2>
                                <p className="text-sm text-gray-400 capitalize">System Admin</p>
                            </CardContent>
                        </Card>

                        <nav className="space-y-1">
                            {[
                                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                                { id: 'doctors', label: 'Manage Doctors', icon: Stethoscope },
                                { id: 'patients', label: 'Patient Database', icon: Users },
                                { id: 'settings', label: 'System Settings', icon: Settings },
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
                                <h1 className="text-2xl font-bold tracking-tight">System Overview</h1>

                                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Total Appointments</CardTitle>
                                            <Activity className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{clinicStats.totalAppointments.toLocaleString()}</div>
                                            <p className="text-xs text-muted-foreground">+12% from last month</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Active Doctors</CardTitle>
                                            <Stethoscope className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{doctors.length}</div>
                                            <p className="text-xs text-muted-foreground">All systems operational</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Registered Patients</CardTitle>
                                            <Users className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">{clinicStats.totalPatients.toLocaleString()}</div>
                                            <p className="text-xs text-muted-foreground">+48 new this week</p>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-2xl font-bold">₹12.4L</div>
                                            <p className="text-xs text-muted-foreground">+8% from last month</p>
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Recent Activity</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {[1, 2, 3].map((i) => (
                                                <div key={i} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                        <Activity className="h-5 w-5 text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">New Appointment Booked</p>
                                                        <p className="text-sm text-muted-foreground">Patient John Doe booked with Dr. Swetha</p>
                                                    </div>
                                                    <div className="ml-auto text-sm text-muted-foreground">2 mins ago</div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Doctors Tab */}
                            <TabsContent value="doctors" className="space-y-6 animate-fade-in">
                                <div className="flex items-center justify-between">
                                    <h1 className="text-2xl font-bold tracking-tight">Manage Doctors</h1>
                                    <Button onClick={() => handleAction('Add Doctor')}>
                                        <UserPlus className="mr-2 h-4 w-4" /> Add New Doctor
                                    </Button>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <div className="flex items-center gap-4">
                                            <div className="relative flex-1 max-w-sm">
                                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                                <Input
                                                    placeholder="Search doctors..."
                                                    className="pl-9"
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Name</TableHead>
                                                    <TableHead>Specialization</TableHead>
                                                    <TableHead>Status</TableHead>
                                                    <TableHead>Rating</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {filteredDoctors.map((doctor) => (
                                                    <TableRow key={doctor.id}>
                                                        <TableCell className="font-medium">
                                                            Dr. {doctor.firstName} {doctor.lastName}
                                                        </TableCell>
                                                        <TableCell>{doctor.specialization.name}</TableCell>
                                                        <TableCell>
                                                            <Badge variant={doctor.isAvailable ? 'default' : 'secondary'}>
                                                                {doctor.isAvailable ? 'Active' : 'Away'}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>{doctor.rating} / 5.0</TableCell>
                                                        <TableCell className="text-right">
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger asChild>
                                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                                        <MoreHorizontal className="h-4 w-4" />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent align="end">
                                                                    <DropdownMenuItem onClick={() => handleAction('Edit')}>Edit Details</DropdownMenuItem>
                                                                    <DropdownMenuItem onClick={() => handleAction('Schedule')}>View Schedule</DropdownMenuItem>
                                                                    <DropdownMenuItem className="text-destructive" onClick={() => handleAction('Deactivate')}>Deactivate</DropdownMenuItem>
                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Patients Tab */}
                            <TabsContent value="patients" className="space-y-6 animate-fade-in">
                                <h1 className="text-2xl font-bold tracking-tight">Patient Database</h1>
                                <Card>
                                    <CardContent className="p-4">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Name</TableHead>
                                                    <TableHead>Email</TableHead>
                                                    <TableHead>Phone</TableHead>
                                                    <TableHead>Registered</TableHead>
                                                    <TableHead className="text-right">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell className="font-medium">{samplePatient.firstName} {samplePatient.lastName}</TableCell>
                                                    <TableCell>{samplePatient.email}</TableCell>
                                                    <TableCell>{samplePatient.phone}</TableCell>
                                                    <TableCell>{new Date(samplePatient.createdAt).toLocaleDateString()}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="ghost" size="sm" onClick={() => handleAction('View Patient')}>View Profile</Button>
                                                    </TableCell>
                                                </TableRow>
                                                {/* Mock more rows if needed */}
                                                <TableRow>
                                                    <TableCell className="font-medium">Sarah Miller</TableCell>
                                                    <TableCell>sarah.m@example.com</TableCell>
                                                    <TableCell>+91 98765 00000</TableCell>
                                                    <TableCell>{new Date().toLocaleDateString()}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="ghost" size="sm" onClick={() => handleAction('View Patient')}>View Profile</Button>
                                                    </TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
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
