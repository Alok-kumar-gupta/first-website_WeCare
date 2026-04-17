import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Clock, Users, Calendar } from "lucide-react";
import { DEPARTMENTS } from "../constants";

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-8 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/30 rounded-l-[120px] z-0" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-accent/50 text-primary-dark rounded-full text-[11px] font-bold uppercase tracking-widest border border-primary/10">
                <ShieldCheck className="h-4 w-4" />
                <span>Trusted Healthcare Provider</span>
              </div>
              
              <h1 className="text-4xl lg:text-7xl font-light tracking-tight text-text-main leading-[1.05]">
                Excellence in <br />
                <span className="font-bold text-primary">Patient Care</span>
              </h1>
              
              <p className="text-xl text-text-muted max-w-lg leading-relaxed font-light">
                We combine advanced medical technology with compassionate care to ensure the best outcomes for our patients.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/appointment"
                  className="bg-primary text-white px-8 py-4 rounded-lg text-sm font-bold hover:bg-primary-dark transition-all flex items-center group shadow-md"
                >
                  Book Appointment
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/departments"
                  className="bg-white text-text-main border border-border-subtle px-8 py-4 rounded-lg text-sm font-bold hover:bg-bg transition-all"
                >
                  View Departments
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200"
                  alt="Modern Hospital"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Stat Card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-8 -left-8 bg-card-bg p-6 rounded-xl shadow-xl border border-border-subtle hidden sm:block"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-accent p-3 rounded-xl">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-text-main">15k+</h4>
                    <p className="text-[12px] text-text-muted font-bold uppercase tracking-widest">Happy Patients</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-primary-dark rounded-2xl p-10 lg:p-14 text-white grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center space-y-1">
            <h3 className="text-3xl lg:text-4xl font-bold">25+</h3>
            <p className="text-accent/60 text-[10px] font-bold uppercase tracking-[0.2em]">Specialist Clinics</p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl lg:text-4xl font-bold">150+</h3>
            <p className="text-accent/60 text-[10px] font-bold uppercase tracking-[0.2em]">Expert Doctors</p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl lg:text-4xl font-bold">24/7</h3>
            <p className="text-accent/60 text-[10px] font-bold uppercase tracking-[0.2em]">Emergency Care</p>
          </div>
          <div className="text-center space-y-1">
            <h3 className="text-3xl lg:text-4xl font-bold">10+</h3>
            <p className="text-accent/60 text-[10px] font-bold uppercase tracking-[0.2em]">Years Experience</p>
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text-main">
              Our Medical <span className="text-primary">Specialities</span>
            </h2>
            <p className="text-lg text-text-muted max-w-2xl leading-relaxed font-light">
              We offer a wide range of medical services to ensure that our patients receive the most comprehensive care possible.
            </p>
          </div>
          <Link to="/departments" className="text-primary text-sm font-bold flex items-center hover:opacity-80 transition-opacity uppercase tracking-widest">
            View All Departments
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DEPARTMENTS.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group card-professional p-8 hover:border-primary/30 transition-all"
            >
              <div className="bg-accent w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                 <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-text-main mb-3">{dept.name}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-6 font-light">
                {dept.description}
              </p>
              <Link
                to={`/doctors?dept=${dept.id}`}
                className="text-xs font-bold text-primary flex items-center group-hover:translate-x-1 transition-transform uppercase tracking-widest"
              >
                Learn More
                <ArrowRight className="ml-2 h-3.3 w-3.3" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-text-main rounded-2xl overflow-hidden relative border border-border-subtle">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 z-0">
             <img src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10 p-12 lg:p-20 space-y-8 max-w-3xl">
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
              Ready to take care <br /> of your <span className="text-primary font-bold">Health?</span>
            </h2>
            <p className="text-lg text-text-muted/60 font-light">
              Book an appointment today and visit our experts for a comprehensive check-up.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/appointment"
                className="bg-primary text-white px-10 py-4 rounded-lg text-sm font-bold hover:bg-primary-dark transition-all flex items-center shadow-lg"
              >
                <Calendar className="mr-2.5 h-5 w-5" />
                Book Now
              </Link>
              <button className="bg-white/5 text-white backdrop-blur-md border border-white/10 px-10 py-4 rounded-lg text-sm font-bold hover:bg-white/10 transition-all flex items-center">
                <Clock className="mr-2.5 h-5 w-5" />
                Emergency 24/7
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
