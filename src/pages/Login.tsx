import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Mail, Lock, Phone, ArrowRight, User, Stethoscope } from 'lucide-react';
import { samplePatient, doctors } from '@/data/mockData';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [isOtpSent, setIsOtpSent] = useState(false);
    const { login, loginWithOtp, sendOtp, isLoading } = useAuth();
    const navigate = useNavigate();

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const user = await login(email, password);
            if (user?.role === 'doctor') {
                navigate('/doctor/dashboard');
            } else if (user?.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/dashboard');
            }
        } catch (error) {
            // Error handled by context toast
        }
    };

    const handlePhoneLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isOtpSent) {
            await sendOtp(phone);
            setIsOtpSent(true);
        } else {
            try {
                await loginWithOtp(phone, otp);
                navigate('/');
            } catch (error) {
                // Error handled by context toast
            }
        }
    };

    const quickFill = (role: 'patient' | 'doctor' | 'admin') => {
        if (role === 'patient') {
            setEmail(samplePatient.email);
            setPassword('password123');
        } else if (role === 'doctor') {
            setEmail(doctors[0].email);
            setPassword('password123');
        } else {
            setEmail('admin@clinic.com');
            setPassword('password123');
        }
    };

    return (
        <Layout>
            <div className="container relative min-h-[calc(100vh-200px)] flex items-center justify-center py-12">
                {/* Decorative background elements */}
                <div className="absolute top-1/4 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
                <div className="absolute bottom-1/4 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10" />

                <Card className="w-full max-w-md glass-card border-border/50 shadow-clinic-lg animate-fade-in">
                    <CardHeader className="text-center space-y-1">
                        <div className="mx-auto h-12 w-12 rounded-xl clinic-gradient flex items-center justify-center mb-4 shadow-soft">
                            <span className="text-2xl font-bold text-white">SS</span>
                        </div>
                        <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
                        <CardDescription>
                            Sign in to your account to manage your health
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="email" className="w-full">
                            <TabsList className="grid w-full grid-cols-2 mb-6">
                                <TabsTrigger value="email">Email</TabsTrigger>
                                <TabsTrigger value="phone">Phone / OTP</TabsTrigger>
                            </TabsList>

                            <TabsContent value="email">
                                <form onSubmit={handleEmailLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="name@example.com"
                                                className="pl-10"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password">Password</Label>
                                            <Link to="#" className="text-xs text-primary hover:underline">
                                                Forgot password?
                                            </Link>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="••••••••"
                                                className="pl-10"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <Button type="submit" className="w-full" disabled={isLoading}>
                                        {isLoading ? "Signing in..." : "Sign In"}
                                        {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                                    </Button>
                                </form>
                            </TabsContent>

                            <TabsContent value="phone">
                                <form onSubmit={handlePhoneLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="phone"
                                                type="tel"
                                                placeholder="+91 00000 00000"
                                                className="pl-10"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    {isOtpSent && (
                                        <div className="space-y-2 animate-slide-up">
                                            <Label htmlFor="otp">Enter OTP</Label>
                                            <Input
                                                id="otp"
                                                type="text"
                                                placeholder="6-digit code"
                                                value={otp}
                                                onChange={(e) => setOtp(e.target.value)}
                                                required
                                                className="text-center tracking-widest text-lg font-bold"
                                            />
                                        </div>
                                    )}
                                    <Button type="submit" className="w-full" disabled={isLoading}>
                                        {isLoading ? "Processing..." : (isOtpSent ? "Verify & Sign In" : "Send OTP")}
                                        {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                    <CardFooter className="flex flex-col space-y-4">
                        <div className="relative w-full">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-border" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-2 text-muted-foreground">Demo Accounts</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 w-full">
                            <Button variant="outline" size="sm" className="text-xs" onClick={() => quickFill('patient')}>
                                <User className="mr-2 h-3 w-3" /> Patient
                            </Button>
                            <Button variant="outline" size="sm" className="text-xs" onClick={() => quickFill('doctor')}>
                                <Stethoscope className="mr-2 h-3 w-3" /> Doctor
                            </Button>
                            <Button variant="outline" size="sm" className="text-xs" onClick={() => quickFill('admin')}>
                                <Lock className="mr-2 h-3 w-3" /> Admin
                            </Button>
                        </div>
                        <p className="text-center text-sm text-muted-foreground">
                            Don't have an account?{" "}
                            <Link to="/auth" className="text-primary font-medium hover:underline">
                                Register now
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </Layout>
    );
}
