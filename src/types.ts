export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  departmentId: string;
  image: string;
  education: string;
  experience: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
}

export interface AppointmentData {
  id?: string;
  userId?: string;
  patientName: string;
  email: string;
  phone: string;
  departmentId: string;
  doctorId: string;
  date: string;
  time: string;
  reason: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
  createdAt?: any;
}
