import { Link } from 'react-router-dom';
import {
  Calendar,
  Phone,
  Star,
  Users,
  Award,
  Clock,
  ChevronRight,
  Stethoscope,
  Heart,
  Shield,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { AnimatedHeadline } from '@/components/AnimatedHeadline';
import { AnimatedHeroImages } from '@/components/AnimatedHeroImages';
import { doctors, services, testimonials, clinicStats, clinicInfo } from '@/data/mockData';
import { QuickActions } from '@/components/home/QuickActions';

const heroSentences = [
  "Virtual Specialty Care for Everyone.",
  "Consult Certified Doctors Anytime, Anywhere.",
  "Your Health, Our Priority.",
];

export default function Index() {
  return (
    <Layout>
      <QuickActions />
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Animated background images */}
        <AnimatedHeroImages interval={3500} transitionDuration={800} />

        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        {/* Centered content */}
        <div className="container relative z-10 text-center py-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight min-h-[1.5em] max-w-4xl mx-auto">
            <AnimatedHeadline
              sentences={heroSentences}
              interval={3000}
              className="text-white"
            />
          </h1>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" variant="link" className="text-base text-emerald-400 hover:text-emerald-300 font-semibold">
              <Link to="/auth">
                Join now <ChevronRight className="h-5 w-5 ml-1" />
              </Link>
            </Button>
            <Button asChild size="lg" className="text-base bg-primary hover:bg-primary/90 px-8">
              <Link to="/book-appointment">
                Book an Appointment now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Happy Patients', value: '50K+', icon: Users },
              { label: 'Expert Doctors', value: '25+', icon: Stethoscope },
              { label: 'Years Experience', value: '15+', icon: Award },
              { label: 'Appointments', value: '150K+', icon: Calendar },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-8 w-8 text-primary-foreground/80 mx-auto mb-2" />
                <p className="text-3xl md:text-4xl font-bold text-primary-foreground">{stat.value}</p>
                <p className="text-sm text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground">Comprehensive healthcare services tailored to your needs</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <Card key={service.id} className="group hover:shadow-clinic transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                    <Stethoscope className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  <Link to={`/services#${service.id}`} className="text-primary text-sm font-medium inline-flex items-center hover:gap-2 transition-all">
                    Learn More <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Experts</h2>
            <p className="text-muted-foreground">Highly qualified doctors committed to your health</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.slice(0, 3).map((doctor) => (
              <Card key={doctor.id} className="overflow-hidden hover:shadow-clinic transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={doctor.avatar}
                    alt={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    Dr. {doctor.firstName} {doctor.lastName}
                  </h3>
                  <p className="text-primary text-sm font-medium">{doctor.specialization.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{doctor.experience} years experience</p>
                  <div className="flex items-center gap-1 mt-3">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="text-sm font-medium">{doctor.rating}</span>
                    <span className="text-sm text-muted-foreground">({doctor.totalReviews} reviews)</span>
                  </div>
                  <Button asChild className="w-full mt-4">
                    <Link to={`/doctors/${doctor.id}`}>View Profile</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/doctors">View All Doctors</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Patients Say</h2>
            <p className="text-muted-foreground">Real stories from our satisfied patients</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-clinic transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < testimonial.rating ? 'fill-warning text-warning' : 'text-muted'}`}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">"{testimonial.comment}"</p>
                  <div className="flex items-center gap-3">
                    {testimonial.patientAvatar && (
                      <img
                        src={testimonial.patientAvatar}
                        alt={testimonial.patientName}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-foreground">{testimonial.patientName}</p>
                      {testimonial.service && (
                        <p className="text-xs text-muted-foreground">{testimonial.service}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 clinic-gradient">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Take the First Step?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Book your appointment today and experience healthcare that puts you first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-base">
              <Link to="/book-appointment">
                <Calendar className="h-5 w-5 mr-2" />
                Book Appointment
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">
                <Phone className="h-5 w-5 mr-2" />
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Working Hours Section */}
      <section className="py-12 bg-secondary/50">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Working Hours</h3>
                <p className="text-sm text-muted-foreground">Mon - Sat: 8:00 AM - 8:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Call Us</h3>
                <a href={`tel:${clinicInfo.phone}`} className="text-sm text-primary hover:underline">{clinicInfo.phone}</a>
              </div>
            </div>
            <Button asChild>
              <Link to="/book-appointment">Book Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
