import { Link } from 'react-router-dom';
import {
    Stethoscope,
    Heart,
    Brain,
    Eye,
    Bone,
    Baby,
    Microscope,
    Video,
    Shield,
    Calendar,
    ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { services } from '@/data/mockData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Stethoscope,
    Heart,
    Brain,
    Eye,
    Bone,
    Baby,
    Microscope,
    Video,
    Shield,
};

export default function Services() {
    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-background to-secondary/30">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                        Our <span className="clinic-gradient-text">Services</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Comprehensive healthcare services tailored to your needs. From preventive care
                        to specialized treatments, we've got you covered.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => {
                            const IconComponent = iconMap[service.icon || 'Stethoscope'] || Stethoscope;
                            return (
                                <Card key={service.id} className="group hover:shadow-clinic transition-all duration-300 overflow-hidden">
                                    {service.image && (
                                        <div className="aspect-video overflow-hidden">
                                            <img
                                                src={service.image}
                                                alt={service.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                    )}
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                                                <IconComponent className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-semibold text-foreground mb-1">{service.name}</h3>
                                            </div>
                                        </div>
                                        <p className="text-muted-foreground mb-4">{service.description}</p>
                                        {service.features && (
                                            <ul className="space-y-2 mb-6">
                                                {service.features.slice(0, 4).map((feature, index) => (
                                                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <ChevronRight className="h-4 w-4 text-primary flex-shrink-0" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                        <div className="flex items-center justify-end pt-4 border-t border-border">
                                            <Button asChild size="sm">
                                                <Link to="/book-appointment">
                                                    Book Now
                                                </Link>
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 clinic-gradient">
                <div className="container text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                        Can't Find What You're Looking For?
                    </h2>
                    <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                        Contact us to learn more about our services or to discuss your specific healthcare needs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" variant="secondary" className="text-base">
                            <Link to="/contact">Contact Us</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                            <Link to="/book-appointment">
                                <Calendar className="h-5 w-5 mr-2" />
                                Book Appointment
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
