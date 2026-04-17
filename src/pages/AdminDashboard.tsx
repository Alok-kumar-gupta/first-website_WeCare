import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, addDoc, serverTimestamp, deleteDoc, limit } from 'firebase/firestore';
import { db, auth as firebaseAuth } from '../lib/firebase';
import { AppointmentData } from '../types';
import { DEPARTMENTS, DOCTORS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  Stethoscope, 
  MoreVertical, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Plus, 
  X,
  Search,
  Filter,
  Download
} from 'lucide-react';
import { format } from 'date-fns';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'appointments' | 'users'>('appointments');
  const [users, setUsers] = useState<any[]>([]);
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [dbError, setDbError] = useState<string | null>(null);
  const [isCreatingSample, setIsCreatingSample] = useState(false);
  
  // New appointment form state
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    departmentId: '',
    doctorId: '',
    date: '',
    time: '',
    reason: ''
  });

  useEffect(() => {
    if (!user) {
      console.log("AdminDashboard: No user authenticated yet.");
      return;
    }
    
    // Check connection
    const checkConn = async () => {
      try {
        const { getDocFromServer, doc } = await import('firebase/firestore');
        await getDocFromServer(doc(db, '_connection_test_', 'check'));
        setDbStatus('connected');
        setDbError(null);
      } catch (err: any) {
        console.error("Dashboard Connection Check Error:", err);
        // If it's a permission error, it's still "connected" but rules are tight
        if (err.code === 'permission-denied') {
          setDbStatus('connected');
          setDbError("Permission Denied (Rules issue)");
        } else if (err.message.includes('client is offline')) {
          setDbStatus('error');
          setDbError("Client is offline (Check Firebase Config)");
        } else {
          // Other errors usually mean the doc is missing, but server responded
          setDbStatus('connected');
          setDbError(null);
        }
      }
    };
    checkConn();

    console.log("AdminDashboard: Initializing listener for user:", user.email);
    
    const q = query(
      collection(db, 'appointments'), 
      limit(100)
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log("AdminDashboard: Data received, count:", snapshot.docs.length);
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as AppointmentData[];
      setAppointments(docs);
      setLoading(false);
      setErrorStatus(null);
    }, (error) => {
      console.error("AdminDashboard ERROR:", error.code, error.message);
      setErrorStatus(`Firestore Error: ${error.message} (Code: ${error.code})`);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!user || activeTab !== 'users' || users.length > 0) return;
    
    const q = query(
      collection(db, 'users'), 
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(docs);
    }, (error) => {
      console.error("Error fetching users:", error);
    });
    return () => unsubscribe();
  }, [activeTab, user]);

  const handleStatusUpdate = async (id: string, newStatus: 'confirmed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'appointments', id), {
        status: newStatus
      });
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        await deleteDoc(doc(db, 'appointments', id));
      } catch (error) {
        console.error("Error deleting appointment:", error);
      }
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      await addDoc(collection(db, 'appointments'), {
        ...formData,
        userId: user.uid,
        status: 'confirmed', // Admin bookings are confirmed by default
        createdAt: serverTimestamp(),
      });
      setShowAddForm(false);
      setFormData({
        patientName: '',
        email: '',
        phone: '',
        departmentId: '',
        doctorId: '',
        date: '',
        time: '',
        reason: ''
      });
    } catch (error) {
      console.error("Error creating booking:", error);
    }
  };

  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          app.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    }
  };

  return (
    <div className="min-h-screen bg-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl font-bold text-text-main">Admin Dashboard</h1>
              <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-all flex items-center space-x-1 ${
                dbStatus === 'connected' ? 'bg-green-100 text-green-700' : 
                dbStatus === 'error' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
              }`}>
                <div className={`h-1.5 w-1.5 rounded-full ${
                  dbStatus === 'connected' ? 'bg-green-500' : dbStatus === 'error' ? 'bg-red-500' : 'bg-gray-400 animate-pulse'
                }`} />
                <span>DB: {dbStatus === 'error' ? 'Disconnected' : dbStatus}</span>
              </div>
            </div>
            {dbError && <p className="text-[10px] text-red-500 font-medium mt-1 uppercase tracking-wider">{dbError}</p>}
            <p className="text-text-muted mt-1">Manage hospital bookings and appointments</p>
          </div>
          <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg hover:shadow-primary/20"
          >
            <Plus className="h-5 w-5" />
            <span>New Booking</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          <button 
            onClick={() => {
              const csvContent = [
                ['Patient Name', 'Email', 'Phone', 'Date', 'Time', 'Department', 'Doctor', 'Status', 'Reason'],
                ...appointments.map(a => [
                  a.patientName,
                  a.email,
                  a.phone,
                  a.date,
                  a.time,
                  DEPARTMENTS.find(d => d.id === a.departmentId)?.name || '',
                  DOCTORS.find(d => d.id === a.doctorId)?.name || '',
                  a.status || 'pending',
                  (a.reason || '').replace(/,/g, ';')
                ])
              ].map(e => e.join(",")).join("\n");
              
              const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
              const link = document.createElement("a");
              const url = URL.createObjectURL(blob);
              link.setAttribute("href", url);
              link.setAttribute("download", `hospital_bookings_${new Date().toLocaleDateString()}.csv`);
              link.style.visibility = 'hidden';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="flex items-center space-x-2 bg-white border border-border-subtle text-text-main px-4 py-2 rounded-lg text-xs font-bold hover:bg-bg transition-all"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          
          <button 
            disabled={isCreatingSample}
            onClick={async () => {
              setIsCreatingSample(true);
              try {
                await addDoc(collection(db, 'appointments'), {
                  patientName: 'Test Patient',
                  email: 'test@example.com',
                  phone: '1234567890',
                  departmentId: DEPARTMENTS[0].id,
                  doctorId: DOCTORS[0].id,
                  date: format(new Date(), 'yyyy-MM-dd'),
                  time: '10:00',
                  reason: 'Sample Data for Connection Test',
                  status: 'pending',
                  userId: user?.uid || 'anonymous',
                  createdAt: serverTimestamp()
                });
                alert("Sample collection created successfully!");
              } catch (err: any) {
                alert("Failed to start collection: " + err.message);
              } finally {
                setIsCreatingSample(false);
              }
            }}
            className="flex items-center space-x-2 bg-accent/20 border border-primary/20 text-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-accent/40 transition-all disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            <span>{isCreatingSample ? 'Starting...' : 'Start New Collection'}</span>
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card-professional p-6 flex flex-col items-center justify-center space-y-2">
            <span className="text-3xl font-bold text-primary">{appointments.length}</span>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Total Bookings</span>
          </div>
          <div className="card-professional p-6 flex flex-col items-center justify-center space-y-2">
            <span className="text-3xl font-bold text-green-500">
              {appointments.filter(a => a.status === 'confirmed').length}
            </span>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Confirmed</span>
          </div>
          <div className="card-professional p-6 flex flex-col items-center justify-center space-y-2">
            <span className="text-3xl font-bold text-yellow-500">
              {appointments.filter(a => !a.status || a.status === 'pending').length}
            </span>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Pending</span>
          </div>
          <div className="card-professional p-6 flex flex-col items-center justify-center space-y-2">
            <span className="text-3xl font-bold text-red-500">
              {appointments.filter(a => a.status === 'cancelled').length}
            </span>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Cancelled</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border-subtle">
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`px-6 py-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'appointments' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'
            }`}
          >
            Manage Appointments
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-6 py-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'users' ? 'border-primary text-primary' : 'border-transparent text-text-muted hover:text-text-main'
            }`}
          >
            Patient Registry
          </button>
        </div>

        {activeTab === 'appointments' ? (
          <>
            {/* Filters and Search */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative col-span-2">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted opacity-50" />
                <input 
                  type="text" 
                  placeholder="Search patients by name or email..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-border-subtle rounded-xl focus:border-primary outline-none transition-all shadow-sm"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted opacity-50" />
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-border-subtle rounded-xl focus:border-primary outline-none transition-all shadow-sm appearance-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Appointments Grid/List */}
            <div className="card-professional overflow-hidden">
              {loading ? (
                <div className="p-12 text-center text-text-muted italic">Loading appointments...</div>
              ) : errorStatus ? (
                <div className="p-12 text-center space-y-4">
                  <XCircle className="h-12 w-12 text-red-500 mx-auto opacity-50" />
                  <p className="text-red-600 font-bold">Access Denied or Connection Error</p>
                  <p className="text-xs text-text-muted max-w-md mx-auto">{errorStatus}</p>
                  <button 
                    onClick={() => window.location.reload()}
                    className="text-primary font-bold hover:underline"
                  >
                    Retry Connection
                  </button>
                </div>
              ) : filteredAppointments.length === 0 ? (
                <div className="p-12 text-center space-y-4">
                  <Calendar className="h-12 w-12 text-text-muted mx-auto opacity-20" />
                  <p className="text-text-muted">No appointments found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-bottom border-border-subtle bg-accent/50 text-[11px] font-bold uppercase tracking-widest text-text-muted">
                        <th className="px-6 py-4">Patient</th>
                        <th className="px-6 py-4">Details</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {filteredAppointments.map((app) => (
                        <motion.tr 
                          layout
                          key={app.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="group hover:bg-accent/30 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                {app.patientName.charAt(0)}
                              </div>
                              <div>
                                <div className="font-bold text-text-main">{app.patientName}</div>
                                <div className="text-xs text-text-muted flex items-center space-x-1">
                                  <Mail className="h-3 w-3" />
                                  <span>{app.email}</span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <div className="text-sm font-medium flex items-center space-x-2">
                                <Calendar className="h-3.5 w-3.5 text-primary" />
                                <span>{app.date} • {app.time}</span>
                              </div>
                              <div className="text-xs text-text-muted flex items-center space-x-2">
                                <Stethoscope className="h-3.5 w-3.5 opacity-50" />
                                <span>{DEPARTMENTS.find(d => d.id === app.departmentId)?.name}</span>
                                <span className="opacity-50 mx-1">•</span>
                                <span>{DOCTORS.find(d => d.id === app.doctorId)?.name}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(app.status)}`}>
                              {app.status || 'pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              {app.status !== 'confirmed' && (
                                <button 
                                  onClick={() => handleStatusUpdate(app.id!, 'confirmed')}
                                  className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-all"
                                  title="Confirm"
                                >
                                  <CheckCircle className="h-5 w-5" />
                                </button>
                              )}
                              {app.status !== 'cancelled' && (
                                <button 
                                  onClick={() => handleStatusUpdate(app.id!, 'cancelled')}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                  title="Cancel"
                                >
                                  <XCircle className="h-5 w-5" />
                                </button>
                              )}
                              <button 
                                onClick={() => handleDelete(app.id!)}
                                className="p-2 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                title="Delete"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="card-professional overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-bottom border-border-subtle bg-accent/50 text-[11px] font-bold uppercase tracking-widest text-text-muted">
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-accent/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-text-muted text-xs font-bold">
                            {u.displayName?.charAt(0) || u.email?.charAt(0)}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-text-main">{u.displayName || 'Unnamed User'}</div>
                            <div className="text-xs text-text-muted font-light">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          u.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-text-muted">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add Appointment Modal */}
      <AnimatePresence>
        {showAddForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
            >
              <div className="px-8 py-6 bg-primary text-white flex justify-between items-center">
                <h2 className="text-xl font-bold">New Booking (Admin End)</h2>
                <button onClick={() => setShowAddForm(false)} className="hover:rotate-90 transition-transform">
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <form onSubmit={handleCreateBooking} className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Patient Info */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center space-x-2">
                      <User className="h-3 w-3" />
                      <span>Patient Information</span>
                    </h3>
                    <div className="space-y-4">
                      <input 
                        type="text" required placeholder="Full Name"
                        value={formData.patientName} onChange={e => setFormData({...formData, patientName: e.target.value})}
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none"
                      />
                      <input 
                        type="email" required placeholder="Email"
                        value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none"
                      />
                      <input 
                        type="tel" required placeholder="Phone"
                        value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none"
                      />
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-text-muted uppercase tracking-widest flex items-center space-x-2">
                      <Calendar className="h-3 w-3" />
                      <span>Booking Details</span>
                    </h3>
                    <div className="space-y-4">
                      <select 
                        required value={formData.departmentId} 
                        onChange={e => setFormData({...formData, departmentId: e.target.value})}
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none appearance-none"
                      >
                        <option value="">Select Department</option>
                        {DEPARTMENTS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                      <select 
                        required value={formData.doctorId} 
                        onChange={e => setFormData({...formData, doctorId: e.target.value})}
                        className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none appearance-none"
                      >
                        <option value="">Select Doctor</option>
                        {DOCTORS.filter(d => d.departmentId === formData.departmentId).map(d => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="date" required
                          value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}
                          className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none"
                        />
                        <input 
                          type="time" required
                          value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})}
                          className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">Reason for Visit</label>
                  <textarea 
                    rows={3}
                    value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})}
                    placeholder="Brief description..."
                    className="w-full px-4 py-3 bg-bg rounded-xl border border-border-subtle focus:border-primary outline-none resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-primary-dark transition-all shadow-lg"
                >
                  Create Appointment
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
