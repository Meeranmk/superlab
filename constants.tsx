
import React from 'react';
import { Heart, Home, Clock, CheckCircle, ShieldCheck, MapPin, Phone } from 'lucide-react';

export const COLORS = {
  primary: '#2E7D9A', // Medical Blue
  success: '#4CAF50', // Caring Green
  cta: '#FF9800',     // Warm Orange
  bg: '#F5F5F5',
  text: '#333333',
};

export const CONTACT_INFO = {
  name: "SUPER LAB",
  address: "No.220, Periyar Pathai, Choolaimedu, Chennai – 600094",
  phone: "+919876543210", // Example number
  whatsapp: "919876543210",
  tagline: "Ungalukka Ungal Arukil",
  taglineEng: "Nearby, For You"
};

export const TESTS = [
  { name: "Blood Sugar (Fasting/Random)", description: "Screening for early signs of Diabetes." },
  { name: "Blood Creatinine", description: "Essential check for Kidney health and function." },
  { name: "Blood Cholesterol – Total", description: "Monitoring heart health and lipid levels." },
  { name: "Blood Pressure Monitoring", description: "Detection of hypertension risks." },
  { name: "Height, Weight & BMI", description: "Basic vitals for overall wellness tracking." },
];

export const BENEFITS = [
  {
    title: "100% Free Home Collection",
    description: "No need for parents to travel. Our technician visits your home at your preferred time.",
    icon: <Home className="w-10 h-10 text-[#4CAF50]" />
  },
  {
    title: "Digital Report Delivery",
    description: "Get accurate results directly on your phone/email within 24 hours.",
    icon: <Clock className="w-10 h-10 text-[#4CAF50]" />
  },
  {
    title: "Trusted Neighborhood Lab",
    description: "Serving Chennai families with reliability and care for years.",
    icon: <ShieldCheck className="w-10 h-10 text-[#4CAF50]" />
  }
];
