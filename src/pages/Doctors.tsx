import { Link } from 'react-router-dom';
import { Star, Calendar, Languages, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { doctors, specializations } from '@/data/mockData';
import { useState } from 'react';

export default function Doctors() {
    const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');

    const filteredDoctors = selectedSpecialization === 'all'
        ? doctors
        : doctors.filter(doc => doc.specialization.id === selectedSpecialization);

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary/10 via-background to-secondary/30">
                <div className="container text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                        Meet Our <span className="clinic-gradient-text">Expert Doctors</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Our team of highly qualified and experienced doctors are committed to providing
                        you with the best possible care.
                    </p>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-8 bg-secondary/30 sticky top-[72px] z-40">
                <div className="container">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm font-medium text-muted-foreground">Filter by specialty:</span>
                        <Button
                            variant={selectedSpecialization === 'all' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedSpecialization('all')}
                        >
                            All
                        </Button>
                        {specializations.map((spec) => (
                            <Button
                                key={spec.id}
                                variant={selectedSpecialization === spec.id ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setSelectedSpecialization(spec.id)}
                            >
                                {spec.name}
                            </Button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Doctors Grid */}
            <section className="py-16 lg:py-24 bg-background">
                <div className="container">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredDoctors.map((doctor) => (
                            <Card key={doctor.id} className="overflow-hidden hover:shadow-clinic transition-shadow group">
                                <div className="aspect-[4/3] overflow-hidden relative">
                                    <img
                                        src={doctor.avatar}
                                        alt={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    {doctor.isAvailable && (
                                        <div className="absolute top-4 right-4 px-3 py-1 bg-success text-white text-xs font-medium rounded-full">
                                            Available
                                        </div>
                                    )}
                                </div>
                                <CardContent className="p-6">
                                    <h3 className="text-xl font-semibold text-foreground mb-1">
                                        Dr. {doctor.firstName} {doctor.lastName}
                                    </h3>
                                    <p className="text-primary font-medium mb-3">{doctor.specialization.name}</p>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Clock className="h-4 w-4 text-primary" />
                                            <span>{doctor.experience} years experience</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Languages className="h-4 w-4 text-primary" />
                                            <span>{doctor.languages.join(', ')}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Star className="h-4 w-4 fill-warning text-warning" />
                                            <span className="text-sm font-medium">{doctor.rating}</span>
                                            <span className="text-sm text-muted-foreground">({doctor.totalReviews} reviews)</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-border">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Consultation Fee</p>
                                            <p className="text-lg font-semibold text-primary">₹{doctor.consultationFee}</p>
                                        </div>
                                        <Button asChild>
                                            <Link to="/book-appointment">
                                                <Calendar className="h-4 w-4 mr-2" />
                                                Book
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {filteredDoctors.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground">No doctors found for this specialization.</p>
                            <Button
                                variant="link"
                                onClick={() => setSelectedSpecialization('all')}
                                className="mt-2"
                            >
                                View all doctors
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24 clinic-gradient">
                <div className="container text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                        Ready to Meet Our Experts?
                    </h2>
                    <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
                        Book your appointment today and get the care you deserve from our experienced doctors.
                    </p>
                    <Button asChild size="lg" variant="secondary" className="text-base">
                        <Link to="/book-appointment">
                            <Calendar className="h-5 w-5 mr-2" />
                            Book Appointment Now
                        </Link>
                    </Button>
                </div>
            </section>
        </Layout>
    );
}
