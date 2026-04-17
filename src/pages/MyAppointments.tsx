import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { db, auth } from "../lib/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, ChevronRight, AlertCircle, CheckCircle2, XCircle, Search, Stethoscope } from "lucide-react";
import { AppointmentData } from "../types";
import { DOCTORS, DEPARTMENTS } from "../constants";

const MyAppointments: React.FC = () => {
  const { user, isAuthReady } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthReady || !user) return;

    const appointmentsRef = collection(db, "appointments");
    const q = query(
      appointmentsRef,
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const appointmentsData: AppointmentData[] = [];
      snapshot.forEach((doc) => {
        appointmentsData.push({ id: doc.id, ...doc.data() } as AppointmentData);
      });
      setAppointments(appointmentsData);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching appointments:", err);
      setError("Failed to load appointments. Please ensure firestore rules are deployed.");
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, isAuthReady]);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "confirmed": return "text-green-600 bg-green-50 border-green-100";
      case "cancelled": return "text-red-600 bg-red-50 border-red-100";
      case "pending": return "text-amber-600 bg-amber-50 border-amber-100";
      default: return "text-text-muted bg-bg border-border-subtle";
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "confirmed": return <CheckCircle2 className="h-4 w-4" />;
      case "cancelled": return <XCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <nav className="flex space-x-2 text-sm font-medium text-text-muted items-center">
              <Link to="/" className="hover:underline">Home</Link>
              <ChevronRight className="h-4 w-4 opacity-50" />
              <span>My Appointments</span>
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-text-main leading-tight">
              Manage Your <span className="text-primary">Appointments</span>
            </h1>
            <p className="text-lg text-text-muted font-light">
              View the status of your upcoming and past medical consultations.
            </p>
          </div>
        </div>
      </section>

      {/* List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-10 relative z-10">
        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-bold border border-red-100 flex items-center space-x-2 shadow-sm">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}

        {appointments.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence>
              {appointments.map((appt, index) => (
                <motion.div
                  key={appt.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card-professional p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                >
                  <div className="flex items-center space-x-6">
                    <div className="bg-accent p-4 rounded-xl hidden sm:block">
                      <Stethoscope className="h-8 w-8 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-3">
                         <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center space-x-1.5 ${getStatusColor(appt.status)}`}>
                            {getStatusIcon(appt.status)}
                            <span>{appt.status}</span>
                         </span>
                         <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest opacity-50">#ID-{appt.id?.slice(-6)}</span>
                      </div>
                      <h3 className="text-xl font-bold text-text-main">
                        {DOCTORS.find(d => d.id === appt.doctorId)?.name}
                      </h3>
                      <p className="text-sm font-medium text-primary uppercase tracking-wider">
                        {DEPARTMENTS.find(d => d.id === appt.departmentId)?.name}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 w-full md:w-auto md:text-right border-t md:border-t-0 pt-6 md:pt-0 mt-4 md:mt-0">
                    <div className="space-y-1">
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Date</p>
                        <div className="flex items-center md:justify-end space-x-2 text-text-main font-bold">
                           <Calendar className="h-4 w-4 text-primary" />
                           <span>{appt.date}</span>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Time Slot</p>
                        <div className="flex items-center md:justify-end space-x-2 text-text-main font-bold">
                           <Clock className="h-4 w-4 text-primary" />
                           <span>{appt.time}</span>
                        </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="card-professional p-16 text-center space-y-6">
            <div className="bg-accent w-20 h-20 rounded-full flex items-center justify-center mx-auto">
              <Calendar className="h-10 w-10 text-primary opacity-30" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-text-main">No appointments found</h3>
              <p className="text-text-muted font-light max-w-md mx-auto">
                You haven't booked any consultations yet. Ready to prioritize your health?
              </p>
            </div>
            <Link
              to="/appointment"
              className="inline-block bg-primary text-white px-8 py-3.5 rounded-lg text-sm font-bold hover:bg-primary-dark transition-all uppercase tracking-widest"
            >
              Book Now
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default MyAppointments;
