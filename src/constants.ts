import { Department, Doctor } from "./types";

export const DEPARTMENTS: Department[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Expert care for your heart with advanced diagnostics and treatment options.",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "neurology",
    name: "Neurology",
    description: "Specialized treatment for disorders of the brain, spinal cord, and nerves.",
    icon: "Brain",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    description: "Comprehensive bone and joint care for patients of all ages.",
    icon: "Stethoscope",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    description: "Compassionate healthcare for children from birth through adolescence.",
    icon: "Baby",
    image: "https://images.unsplash.com/photo-1584285418504-00551e944f3e?auto=format&fit=crop&q=80&w=800",
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Sarah Johnson",
    specialty: "Senior Cardiologist",
    departmentId: "cardiology",
    image: "https://images.unsplash.com/photo-1559839734-2b71f1536780?auto=format&fit=crop&q=80&w=800",
    education: "MD, Harvard Medical School",
    experience: "15 Years",
  },
  {
    id: "d2",
    name: "Dr. Michael Chen",
    specialty: "Interventional Cardiologist",
    departmentId: "cardiology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800",
    education: "MD, Stanford University",
    experience: "10 Years",
  },
  {
    id: "d3",
    name: "Dr. Elena Rodriguez",
    specialty: "Chief Neurologist",
    departmentId: "neurology",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
    education: "MD, Johns Hopkins",
    experience: "12 Years",
  },
  {
    id: "d4",
    name: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    departmentId: "orthopedics",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800",
    education: "MD, Yale Medicine",
    experience: "8 Years",
  },
  {
    id: "d5",
    name: "Dr. Emily Brown",
    specialty: "Pediatric Specialist",
    departmentId: "pediatrics",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=800",
    education: "MD, Columbia University",
    experience: "7 Years",
  },
];
