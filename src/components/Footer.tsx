import React from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-bg border-t border-border-subtle pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="bg-primary p-2 rounded-lg shadow-sm">
                <HeartPulse className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-text-main">
                We<span className="text-primary">Care</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed font-light">
              Providing exceptional healthcare services with a patient-first approach. Your health and well-being are our top priorities.
            </p>
            <div className="flex space-x-3">
              {[
                { Icon: Facebook, color: "hover:text-primary" },
                { Icon: Twitter, color: "hover:text-primary" },
                { Icon: Instagram, color: "hover:text-primary" }
              ].map(({ Icon, color }, i) => (
                <a key={i} href="#" className={`p-2.5 bg-white rounded-lg border border-border-subtle text-text-muted ${color} transition-all shadow-sm`}>
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-main mb-8">Quick Navigation</h4>
            <ul className="space-y-4">
              {["About Us", "Our Departments", "Find a Doctor", "Book Appointment"].map((text) => (
                <li key={text}>
                  <Link to="/" className="text-sm text-text-muted hover:text-primary transition-colors font-light">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-main mb-8">Specialities</h4>
            <ul className="space-y-4">
              {["Cardiology", "Neurology", "Orthopedics", "Pediatrics"].map((text) => (
                <li key={text}>
                  <Link to="/departments" className="text-sm text-text-muted hover:text-primary transition-colors font-light">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-main mb-8">Get in Touch</h4>
            <ul className="space-y-5">
              <li className="flex items-start space-x-3 font-light">
                <MapPin className="h-4 w-4 text-primary mt-1" />
                <span className="text-xs text-text-muted leading-relaxed">123 Health Ave, Medical District, City, State 56789</span>
              </li>
              <li className="flex items-center space-x-3 font-light">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-xs text-text-muted">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 font-light">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-xs text-text-muted">contact@wecarehospital.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border-subtle text-center">
          <p className="text-[10px] text-text-muted uppercase tracking-[0.25em] font-medium opacity-60">
            © {new Date().getFullYear()} WeCare Hospital. Clinical Excellence with Empathy.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
