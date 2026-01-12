import { Link } from 'react-router-dom';
import {
    Award,
    Heart,
    Shield,
    Users,
    Clock,
    CheckCircle,
    Target,
    Eye,
    Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { clinicInfo, clinicStats } from '@/data/mockData';

const values = [
    {
        icon: Heart,
        title: 'Patient-Centered Care',
        description: 'We put our patients first in everything we do, ensuring personalized attention and compassionate care.'
    },
    {
        icon: Shield,
        title: 'Quality & Safety',
        description: 'NABH accredited facility with strict adherence to international healthcare standards and protocols.'
    },
    {
        icon: Users,
        title: 'Expert Team',
        description: 'Our team of highly qualified doctors and medical staff bring decades of combined experience.'
    },
    {
        icon: Clock,
        title: 'Available 24/7',
        description: 'Round-the-clock emergency services and support for our patients whenever they need us.'
    }
];

const achievements = [
    { label: 'Years of Excellence', value: '15+' },
    { label: 'Happy Patients', value: '50,000+' },
    { label: 'Expert Doctors', value: '25+' },
    { label: 'Success Rate', value: `${clinicStats.successRate}%` }
];

export default function About() {
    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-background to-secondary/30">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                        About <span className="clinic-gradient-text">Swetha SaiPhani Clinics</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                        Providing world-class healthcare services with compassion, innovation, and excellence
                        since 2009. Your trusted partner in health and wellness.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12">
                        <Card className="border-l-4 border-l-primary">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                        <Target className="h-6 w-6 text-primary" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    To deliver exceptional healthcare services that improve the quality of life for our patients
                                    and communities. We are committed to providing accessible, affordable, and advanced medical
                                    care with the highest standards of ethics and professionalism.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border-l-4 border-l-accent">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                                        <Eye className="h-6 w-6 text-accent" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
                                </div>
                                <p className="text-muted-foreground leading-relaxed">
                                    To be the most trusted healthcare provider in the region, recognized for our clinical
                                    excellence, patient satisfaction, and innovative approach to medicine. We aspire to
                                    set new benchmarks in healthcare delivery.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 clinic-gradient">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {achievements.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <p className="text-3xl md:text-4xl font-bold text-primary-foreground">{stat.value}</p>
                                <p className="text-sm text-primary-foreground/80">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-16 lg:py-24 bg-secondary/30">
                <div className="container">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Us</h2>
                        <p className="text-muted-foreground">
                            We combine expertise, technology, and compassion to deliver healthcare that exceeds expectations.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value) => (
                            <Card key={value.title} className="text-center hover:shadow-clinic transition-shadow">
                                <CardContent className="p-6">
                                    <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <value.icon className="h-7 w-7 text-primary" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                                    <p className="text-sm text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accreditations */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Accreditations</h2>
                        <p className="text-muted-foreground">
                            Recognized for excellence in healthcare delivery and patient safety.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8">
                        <div className="flex items-center gap-3 px-6 py-4 bg-secondary rounded-xl">
                            <Shield className="h-8 w-8 text-primary" />
                            <div>
                                <p className="font-semibold text-foreground">NABH Accredited</p>
                                <p className="text-sm text-muted-foreground">National Accreditation Board</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-4 bg-secondary rounded-xl">
                            <Award className="h-8 w-8 text-primary" />
                            <div>
                                <p className="font-semibold text-foreground">ISO 9001:2015</p>
                                <p className="text-sm text-muted-foreground">Quality Management</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 px-6 py-4 bg-secondary rounded-xl">
                            <CheckCircle className="h-8 w-8 text-primary" />
                            <div>
                                <p className="font-semibold text-foreground">JCI Standards</p>
                                <p className="text-sm text-muted-foreground">International Compliance</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 clinic-gradient">
                <div className="container text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                        Ready to Experience the Difference?
                    </h2>
                    <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                        Book your appointment today and discover why thousands trust us with their healthcare needs.
                    </p>
                    <Button asChild size="lg" variant="secondary" className="text-base">
                        <Link to="/book-appointment">
                            <Calendar className="h-5 w-5 mr-2" />
                            Book Appointment
                        </Link>
                    </Button>
                </div>
            </section>
        </Layout>
    );
}
