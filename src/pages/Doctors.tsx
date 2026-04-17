import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { DOCTORS, DEPARTMENTS } from "../constants";
import { motion } from "motion/react";
import { ChevronRight, Filter, Search, Award, GraduationCap, Briefcase } from "lucide-react";

const Doctors: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get("dept") || "all";
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept = selectedDept === "all" || doc.departmentId === selectedDept;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-primary-dark py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-6">
            <nav className="flex space-x-2 text-sm font-medium text-accent items-center opacity-70">
              <Link to="/" className="hover:underline">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span>Our Doctors</span>
            </nav>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Meet Our Medical <span className="text-accent underline decoration-primary underline-offset-8">Experts</span>
            </h1>
            <p className="text-xl text-accent leading-relaxed font-light opacity-80">
              Our team consists of internationally trained specialists dedicated to providing the highest quality healthcare with a human touch.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-10 mb-16 relative z-10">
        <div className="card-professional p-6 flex flex-col md:flex-row items-center gap-6 shadow-xl shadow-primary-dark/5">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              className="w-full pl-12 pr-4 py-3.5 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-medium text-text-main"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-4 w-full md:w-auto">
            <Filter className="h-5 w-5 text-text-muted hidden sm:block" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full md:w-64 px-4 py-3.5 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-main"
            >
              <option value="all">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Doctor List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group card-professional overflow-hidden flex flex-col hover:border-primary/30 transition-all hover:shadow-lg"
              >
                <div className="h-72 overflow-hidden relative border-b border-border-subtle">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm p-2.5 rounded-lg border border-white/50 shadow-md">
                      <Award className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                </div>
                
                <div className="p-8 flex-grow space-y-6">
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                       {DEPARTMENTS.find(d => d.id === doc.departmentId)?.name}
                    </p>
                    <h3 className="text-xl font-bold text-text-main">{doc.name}</h3>
                    <p className="text-text-muted text-sm font-medium italic">{doc.specialty}</p>
                  </div>

                  <div className="pt-6 border-t border-border-subtle space-y-3">
                     <div className="flex items-center space-x-3 text-xs text-text-muted">
                        <GraduationCap className="h-4 w-4" />
                        <span className="font-medium">{doc.education}</span>
                     </div>
                     <div className="flex items-center space-x-3 text-xs text-text-muted">
                        <Briefcase className="h-4 w-4" />
                        <span className="font-medium">{doc.experience} Experience</span>
                     </div>
                  </div>

                  <Link
                    to={`/appointment?doctor=${doc.id}`}
                    className="block w-full text-center bg-primary text-white px-6 py-3.5 rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors shadow-sm"
                  >
                    Request Appointment
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 space-y-4">
            <Search className="h-12 w-12 text-text-muted/30 mx-auto" />
            <h3 className="text-xl font-bold text-text-main">No results matching your criteria</h3>
            <p className="text-text-muted text-sm font-light">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => {setSelectedDept("all"); setSearchQuery("");}}
              className="text-primary text-sm font-bold hover:underline uppercase tracking-widest pt-4"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Doctors;
