import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronRight, ShieldCheck, Target, Heart, Eye, Users } from "lucide-react";

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-accent py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="max-w-3xl space-y-6">
            <nav className="flex space-x-2 text-sm font-medium text-text-muted items-center">
              <Link to="/" className="hover:underline">Home</Link>
              <ChevronRight className="h-4 w-4 opacity-50" />
              <span>About WeCare</span>
            </nav>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-text-main leading-tight">
              A Legacy of <span className="text-primary">Care and Trust</span>
            </h1>
            <p className="text-xl text-text-muted leading-relaxed font-light">
              Founded in 2012, WeCare Hospital has evolved from a small clinic into a world-class multidisciplinary hospital, serving thousands of families with excellence and empathy.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
              alt="Medical Team"
              className="rounded-2xl shadow-2xl relative z-10 border-4 border-white"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent rounded-full blur-3xl opacity-50 z-0" />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-text-main">Our <span className="text-primary">Story</span></h2>
            <div className="space-y-6 text-lg text-text-muted leading-relaxed font-light">
              <p>
                WeCare was born out of a simple vision: to make high-quality healthcare accessible to everyone, combined with the warmth and comfort of home care. Our founder's dream was to create a space where clinical excellence meets patient-centric service.
              </p>
              <p>
                Over the past decade, we have expanded our facilities to include specialized centers for cardiology, neurology, and pediatrics, equipped with state-of-the-art medical systems that allow for precise diagnosis and advanced surgical interventions.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div className="p-6 card-professional shadow-sm">
                   <h4 className="text-3xl font-bold text-primary mb-1">12+</h4>
                   <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Global Awards</p>
                </div>
                <div className="p-6 card-professional shadow-sm">
                   <h4 className="text-3xl font-bold text-primary mb-1">500+</h4>
                   <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Medical Staff</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ y: -5 }}
            className="p-12 bg-primary text-white rounded-2xl space-y-6 shadow-xl shadow-primary/10"
          >
            <div className="bg-white/10 w-16 h-16 rounded-xl flex items-center justify-center border border-white/20">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="text-white/80 leading-relaxed font-light">
              To provide empathetic care and clinical excellence, ensuring every patient walks out with a healthier smile and a better life.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-12 card-professional space-y-6 hover:border-primary/30 transition-all"
          >
            <div className="bg-accent w-16 h-16 rounded-xl flex items-center justify-center">
              <Eye className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-text-main">Our Vision</h3>
            <p className="text-text-muted leading-relaxed font-light">
              To be the most trusted healthcare institution globally, recognized for innovation, patient outcome, and compassionate service.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-12 card-professional space-y-6 hover:border-primary/30 transition-all"
          >
            <div className="bg-accent w-16 h-16 rounded-xl flex items-center justify-center">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-text-main">Our Core Values</h3>
            <ul className="text-text-muted space-y-3 font-medium text-sm">
              <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-primary mr-2.5" /> Integrity & Ethics</li>
              <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-primary mr-2.5" /> Patient-First Mentality</li>
              <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-primary mr-2.5" /> Innovation in Care</li>
              <li className="flex items-center"><ShieldCheck className="h-4 w-4 text-primary mr-2.5" /> Team Excellence</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Team Values */}
      <section className="bg-text-main py-32 mt-32 overflow-hidden relative border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">Driven by <span className="text-primary">Excellence</span> and Compassion</h2>
            <p className="text-xl text-text-muted/60 font-light leading-relaxed">
              Our multidisciplinary approach ensures that patients benefit from the collective expertise of our entire medical staff. Continuous learning and ethical practice are at the heart of everything we do.
            </p>
            <div className="space-y-6">
              {[
                { title: "Ethical Practice", desc: "No unnecessary treatments or hidden costs." },
                { title: "Cutting-edge Tech", desc: "Equipped with the latest diagnostic and surgery tools." },
                { title: "Holistic Recovery", desc: "Focused on both physical and mental well-being." },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{item.title}</h4>
                    <p className="text-text-muted/50 text-xs font-light tracking-wide">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
