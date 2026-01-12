import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube,
  Heart
} from 'lucide-react';
import { clinicInfo } from '@/data/mockData';

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Our Services', href: '/services' },
  { name: 'Find a Doctor', href: '/doctors' },
  { name: 'Book Appointment', href: '/book-appointment' },
  { name: 'Contact Us', href: '/contact' },
];

const patientResources = [
  { name: 'Patient Portal', href: '/login' },
  { name: 'Medical Reports', href: '/patient/reports' },
  { name: 'Payment Options', href: '/payment-options' },
  { name: 'FAQs', href: '/faq' },
  { name: 'Health Blog', href: '/blog' },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Refund Policy', href: '/refund-policy' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: clinicInfo.socialLinks.facebook },
  { name: 'Instagram', icon: Instagram, href: clinicInfo.socialLinks.instagram },
  { name: 'Twitter', icon: Twitter, href: clinicInfo.socialLinks.twitter },
  { name: 'LinkedIn', icon: Linkedin, href: clinicInfo.socialLinks.linkedin },
  { name: 'YouTube', icon: Youtube, href: clinicInfo.socialLinks.youtube },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main footer content */}
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Clinic info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg clinic-gradient flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">SS</span>
              </div>
              <div>
                <span className="text-lg font-bold text-background">Swetha SaiPhani</span>
                <span className="text-xs block text-background/60 -mt-0.5">Clinics</span>
              </div>
            </Link>
            <p className="text-background/70 text-sm mb-6">
              {clinicInfo.tagline}. Providing exceptional healthcare services with a patient-first approach since 2010.
            </p>
            <div className="space-y-3">
              <a 
                href={`tel:${clinicInfo.phone}`} 
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Phone className="h-4 w-4 text-primary" />
                {clinicInfo.phone}
              </a>
              <a 
                href={`mailto:${clinicInfo.email}`}
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Mail className="h-4 w-4 text-primary" />
                {clinicInfo.email}
              </a>
              <div className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>
                  {clinicInfo.address.street}, {clinicInfo.address.city}, {clinicInfo.address.state} - {clinicInfo.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-background/70">
                <Clock className="h-4 w-4 text-primary" />
                <span>Mon - Sat: 8:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-background mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Resources */}
          <div>
            <h3 className="text-sm font-semibold text-background mb-4">Patient Resources</h3>
            <ul className="space-y-3">
              {patientResources.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency & Social */}
          <div>
            <h3 className="text-sm font-semibold text-background mb-4">Emergency</h3>
            <div className="bg-destructive/20 border border-destructive/30 rounded-lg p-4 mb-6">
              <p className="text-xs text-background/70 mb-2">24/7 Emergency Helpline</p>
              <a 
                href={`tel:${clinicInfo.emergencyPhone}`}
                className="text-xl font-bold text-background hover:text-primary transition-colors"
              >
                {clinicInfo.emergencyPhone}
              </a>
            </div>
            
            <h3 className="text-sm font-semibold text-background mb-4">Follow Us</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors group"
                  aria-label={`Follow us on ${social.name}`}
                >
                  <social.icon className="h-4 w-4 text-background/70 group-hover:text-primary-foreground" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-background/60 flex items-center gap-1">
              © {new Date().getFullYear()} Swetha SaiPhani Clinics. Made with 
              <Heart className="h-3 w-3 text-destructive inline" /> 
              for better healthcare.
            </p>
            <div className="flex items-center gap-4">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-xs text-background/60 hover:text-background transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
