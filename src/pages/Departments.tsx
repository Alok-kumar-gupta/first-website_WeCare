import React from "react";
import { Link } from "react-router-dom";
import { DEPARTMENTS } from "../constants";
import { motion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";

const Departments: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-accent py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-6">
            <nav className="flex space-x-2 text-sm font-medium text-text-muted items-center">
              <Link to="/" className="hover:underline">Home</Link>
              <ChevronRight className="h-4 w-4 opacity-50" />
              <span>Departments</span>
            </nav>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-text-main leading-tight">
              Specialized <span className="text-primary">Departments</span>
            </h1>
            <p className="text-xl text-text-muted leading-relaxed font-light">
              Explore our comprehensive range of specialized medical units, each equipped with cutting-edge technology and staffed by industry experts.
            </p>
          </div>
        </div>
      </section>

      {/* Dept List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DEPARTMENTS.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-professional overflow-hidden flex flex-col md:flex-row group hover:border-primary/30 transition-all hover:shadow-xl"
            >
              <div className="md:w-1/2 aspect-video md:aspect-auto overflow-hidden border-b md:border-b-0 md:border-r border-border-subtle">
                <img
                  src={dept.image}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="md:w-1/2 p-10 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-text-main">{dept.name}</h3>
                  <p className="text-text-muted text-sm leading-relaxed font-light">{dept.description}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    to={`/doctors?dept=${dept.id}`}
                    className="flex-1 bg-primary text-white px-6 py-3.5 rounded-lg text-center font-bold text-xs hover:bg-primary-dark transition-colors uppercase tracking-widest shadow-sm"
                  >
                    View Specialists
                  </Link>
                  <Link
                    to="/appointment"
                    className="flex-1 bg-white text-text-main border border-border-subtle px-6 py-3.5 rounded-lg text-center font-bold text-xs hover:bg-bg transition-all uppercase tracking-widest"
                  >
                    Inquiry
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Departments;
