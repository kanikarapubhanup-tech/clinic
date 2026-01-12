import { useState } from 'react';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Layout } from '@/components/layout/Layout';
import { clinicInfo } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1000));

        toast({
            title: "Message Sent!",
            description: "We'll get back to you within 24 hours.",
        });

        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setIsSubmitting(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-background to-secondary/30">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                        Get in <span className="clinic-gradient-text">Touch</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Have questions? We're here to help. Reach out to us through any of the channels below.
                    </p>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>
                            <div className="space-y-6">
                                <Card>
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Phone className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                                            <a href={`tel:${clinicInfo.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                                                {clinicInfo.phone}
                                            </a>
                                            <p className="text-sm text-muted-foreground mt-1">
                                                Emergency: <a href={`tel:${clinicInfo.emergencyPhone}`} className="text-primary font-medium">{clinicInfo.emergencyPhone}</a>
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Mail className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Email</h3>
                                            <a href={`mailto:${clinicInfo.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                                                {clinicInfo.email}
                                            </a>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <div>
                                                <h3 className="font-semibold text-foreground mb-1">Address</h3>
                                                <p className="text-muted-foreground">
                                                    {clinicInfo.address.street}, {clinicInfo.address.city}, {clinicInfo.address.state} - {clinicInfo.address.pincode}
                                                </p>
                                            </div>                    </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Clock className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Working Hours</h3>
                                            <p className="text-muted-foreground">Monday - Saturday: 8:00 AM - 8:00 PM</p>
                                            <p className="text-muted-foreground">Sunday: 9:00 AM - 1:00 PM (Emergency Only)</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <h2 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
                            <Card>
                                <CardContent className="p-6">
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Full Name</Label>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    placeholder="John Doe"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email</Label>
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    placeholder="john@example.com"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone Number</Label>
                                                <Input
                                                    id="phone"
                                                    name="phone"
                                                    placeholder="+91 98765 43210"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="subject">Subject</Label>
                                                <Input
                                                    id="subject"
                                                    name="subject"
                                                    placeholder="General Inquiry"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message</Label>
                                            <Textarea
                                                id="message"
                                                name="message"
                                                placeholder="How can we help you?"
                                                rows={5}
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                                            {isSubmitting ? (
                                                'Sending...'
                                            ) : (
                                                <>
                                                    <Send className="h-4 w-4 mr-2" />
                                                    Send Message
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-16 bg-secondary/30">
                <div className="container">
                    <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Find Us</h2>
                    <div className="rounded-xl overflow-hidden shadow-clinic">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.286774095912!2d78.48671351487654!3d17.44924968802995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sSecunderabad%2C%20Telangana%2C%20India!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Clinic Location"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 clinic-gradient">
                <div className="container text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                        Prefer to Book an Appointment?
                    </h2>
                    <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                        Skip the wait and book your appointment online. It's quick and easy!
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
