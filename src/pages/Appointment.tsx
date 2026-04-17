import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { DEPARTMENTS, DOCTORS } from "../constants";
import { AppointmentData } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, CheckCircle2, ChevronRight, Clock, User, Phone, Mail, Stethoscope, AlertCircle, ShieldCheck } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { db, auth as firebaseAuth } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: firebaseAuth.currentUser?.uid,
      email: firebaseAuth.currentUser?.email,
      emailVerified: firebaseAuth.currentUser?.emailVerified,
      isAnonymous: firebaseAuth.currentUser?.isAnonymous,
      tenantId: firebaseAuth.currentUser?.tenantId,
      providerInfo: firebaseAuth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const Appointment: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const initialDoctor = searchParams.get("doctor") || "";
  const initialDept = DOCTORS.find(d => d.id === initialDoctor)?.departmentId || "";

  const [formData, setFormData] = useState<AppointmentData>({
    patientName: userProfile?.displayName || user?.displayName || "",
    email: user?.email || "",
    phone: "",
    departmentId: initialDept,
    doctorId: initialDoctor,
    date: "",
    time: "",
    reason: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentData, string>>>({});
  const [submitError, setSubmitError] = useState("");

  const availableDoctors = DOCTORS.filter(d => d.departmentId === formData.departmentId);

  useEffect(() => {
    if (formData.departmentId !== initialDept && formData.departmentId !== "") {
       // Reset doctor if department changes
       if (!availableDoctors.find(d => d.id === formData.doctorId)) {
         setFormData(prev => ({ ...prev, doctorId: "" }));
       }
    }
  }, [formData.departmentId]);

  const validate = () => {
    const newErrors: Partial<Record<keyof AppointmentData, string>> = {};
    if (!formData.patientName) newErrors.patientName = "Patient name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.departmentId) newErrors.departmentId = "Please select a department";
    if (!formData.doctorId) newErrors.doctorId = "Please select a doctor";
    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.time) newErrors.time = "Please select a time slot";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (validate() && user) {
      setIsLoading(true);
      const path = 'appointments';
      try {
        await addDoc(collection(db, path), {
          ...formData,
          userId: user.uid,
          status: 'pending',
          createdAt: serverTimestamp()
        });
        setIsSubmitted(true);
      } catch (error) {
        setSubmitError("Failed to book appointment. Please try again.");
        handleFirestoreError(error, OperationType.WRITE, path);
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-32 text-center space-y-8">
        <motion.div
           initial={{ scale: 0.5, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto"
        >
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </motion.div>
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">Appointment Requested!</h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            Thank you, <span className="font-bold text-gray-900">{formData.patientName}</span>. Your appointment request has been received. Our team will contact you shortly to confirm your booking.
          </p>
        </div>
        <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-100 text-left space-y-4 max-w-lg mx-auto">
           <p className="text-sm font-bold text-gray-400 uppercase tracking-widest text-center mb-6">Details</p>
           <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Doctor</span>
              <span className="font-bold">{DOCTORS.find(d => d.id === formData.doctorId)?.name}</span>
           </div>
           <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Date & Time</span>
              <span className="font-bold">{formData.date} at {formData.time}</span>
           </div>
           <div className="flex justify-between">
              <span className="text-gray-500">Department</span>
              <span className="font-bold">{DEPARTMENTS.find(d => d.id === formData.departmentId)?.name}</span>
           </div>
        </div>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-dark/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
               Book Your <span className="text-accent">Consultation</span>
            </h1>
            <p className="text-lg text-white/80 font-light leading-relaxed">
              Fill out the form below to request an appointment. Our team will get back to you within 24 hours to confirm.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <form onSubmit={handleSubmit} className="card-professional p-8 md:p-12 space-y-12">
          
          {/* Section 1: Personal Info */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 pb-2 border-b border-border-subtle">
               <User className="h-5 w-5 text-primary" />
               <h3 className="text-lg font-bold text-text-main">Patient Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Full Name</label>
                <div className="relative">
                   <input
                    type="text"
                    className={`w-full p-3 rounded-lg bg-bg border ${errors.patientName ? 'border-red-500 ring-1 ring-red-100' : 'border-border-subtle focus:border-primary'} focus:ring-2 focus:ring-primary/20 outline-none font-medium text-text-main`}
                    placeholder="Enter patient name"
                    value={formData.patientName}
                    onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                  />
                  {errors.patientName && <p className="text-xs text-red-500 mt-1 font-bold">{errors.patientName}</p>}
                </div>
              </div>
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Email Address</label>
                <div className="relative">
                   <input
                    type="email"
                    className={`w-full p-3 rounded-lg bg-bg border ${errors.email ? 'border-red-500 ring-1 ring-red-100' : 'border-border-subtle focus:border-primary'} focus:ring-2 focus:ring-primary/20 outline-none font-medium text-text-main`}
                    placeholder="example@mail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-bold">{errors.email}</p>}
                </div>
              </div>
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Phone Number</label>
                <div className="relative">
                   <input
                    type="tel"
                    className={`w-full p-3 rounded-lg bg-bg border ${errors.phone ? 'border-red-500 ring-1 ring-red-100' : 'border-border-subtle focus:border-primary'} focus:ring-2 focus:ring-primary/20 outline-none font-medium text-text-main`}
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1 font-bold">{errors.phone}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Appointment Info */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 pb-2 border-b border-border-subtle">
               <Stethoscope className="h-5 w-5 text-primary" />
               <h3 className="text-lg font-bold text-text-main">Appointment Details</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Department</label>
                <select
                  className="w-full p-3 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-main"
                  value={formData.departmentId}
                  onChange={(e) => setFormData({...formData, departmentId: e.target.value})}
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                {errors.departmentId && <p className="text-xs text-red-500 mt-1 font-bold">{errors.departmentId}</p>}
              </div>
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Doctor</label>
                <select
                  className="w-full p-3 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-main"
                  value={formData.doctorId}
                   disabled={!formData.departmentId}
                  onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                >
                  <option value="">Select Doctor</option>
                  {availableDoctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                {errors.doctorId && <p className="text-xs text-red-500 mt-1 font-bold">{errors.doctorId}</p>}
              </div>
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Preferred Date</label>
                <input
                  type="date"
                  className="w-full p-3 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-main"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
                {errors.date && <p className="text-xs text-red-500 mt-1 font-bold">{errors.date}</p>}
              </div>
              <div className="space-y-1.5 font-sans">
                <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Preferred Time Slot</label>
                <select
                  className="w-full p-3 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-bold text-text-main"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                >
                  <option value="">Select Time Slot</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
                {errors.time && <p className="text-xs text-red-500 mt-1 font-bold">{errors.time}</p>}
              </div>
            </div>
            <div className="space-y-1.5 font-sans">
              <label className="text-[12px] font-semibold tracking-wider text-text-muted uppercase">Reason for Visit (Optional)</label>
              <textarea
                rows={4}
                className="w-full p-3 rounded-lg bg-bg border border-border-subtle focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none font-medium text-text-main text-sm"
                placeholder="Briefly describe your symptoms or reason for the visit..."
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
              />
            </div>
          </div>

          <div className="pt-8">
            {submitError && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-bold border border-red-100 flex items-center space-x-2">
                <AlertCircle className="h-4 w-4" />
                <span>{submitError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white px-8 py-4 rounded-lg text-sm font-bold hover:bg-primary-dark transition-all shadow-md flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Calendar className="h-5 w-5" />
                  <span>Confirm Appointment Request</span>
                </>
              )}
            </button>
            <p className="text-center text-[11px] text-text-muted mt-6 flex items-center justify-center">
              We'll send a confirmation SMS shortly.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Appointment;
