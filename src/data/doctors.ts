import type { Doctor } from "@/types/clinic";

/**
 * Fictional doctor profiles for the CarePoint demo. Names, institutions,
 * credentials and schedules are illustrative and do not refer to real people.
 */
export const doctors: Doctor[] = [
  {
    slug: "amelia-hart",
    name: "Dr. Amelia Hart",
    credentials: "MD, FACC",
    role: "Senior Consultant Cardiologist",
    departmentSlug: "cardiology",
    experienceYears: 18,
    image: {
      src: "/images/doctors/amelia-hart.svg",
      alt: "Illustrated portrait of Dr. Amelia Hart",
    },
    bio: "Dr. Hart leads CarePoint's cardiology service with a focus on preventive cardiology and long-term management of heart failure. She is known for clear explanations and care plans patients can follow at home.",
    focusAreas: ["Preventive cardiology", "Heart failure", "Hypertension"],
    languages: ["English", "French"],
    qualifications: [
      {
        degree: "Fellowship in Cardiovascular Medicine",
        institution: "Northbridge University Hospital",
        year: 2010,
      },
      {
        degree: "Residency in Internal Medicine",
        institution: "Riverton General Hospital",
        year: 2007,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Northbridge University School of Medicine",
        year: 2004,
      },
    ],
    schedule: [
      { day: "Monday", hours: "9:00 AM – 3:00 PM" },
      { day: "Wednesday", hours: "9:00 AM – 3:00 PM" },
      { day: "Friday", hours: "10:00 AM – 2:00 PM" },
    ],
  },
  {
    slug: "rafael-ortega",
    name: "Dr. Rafael Ortega",
    credentials: "MD",
    role: "Consultant Cardiologist",
    departmentSlug: "cardiology",
    experienceYears: 11,
    image: {
      src: "/images/doctors/rafael-ortega.svg",
      alt: "Illustrated portrait of Dr. Rafael Ortega",
    },
    bio: "Dr. Ortega specializes in heart rhythm disorders and cardiac imaging. He works closely with patients to interpret test results and plan next steps together.",
    focusAreas: ["Arrhythmia", "Echocardiography", "Sports cardiology"],
    languages: ["English", "Spanish"],
    qualifications: [
      {
        degree: "Fellowship in Cardiac Electrophysiology",
        institution: "Lakeshore Heart Institute",
        year: 2016,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Westfield College of Medicine",
        year: 2011,
      },
    ],
    schedule: [
      { day: "Tuesday", hours: "8:00 AM – 4:00 PM" },
      { day: "Thursday", hours: "8:00 AM – 4:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 1:00 PM" },
    ],
  },
  {
    slug: "priya-raman",
    name: "Dr. Priya Raman",
    credentials: "MD, FAAP",
    role: "Lead Pediatrician",
    departmentSlug: "pediatrics",
    experienceYears: 14,
    image: {
      src: "/images/doctors/priya-raman.svg",
      alt: "Illustrated portrait of Dr. Priya Raman",
    },
    bio: "Dr. Raman cares for children from birth through adolescence, with a special interest in childhood asthma and allergies. Parents value her calm, practical approach.",
    focusAreas: ["Newborn care", "Childhood asthma", "Allergies"],
    languages: ["English", "Tamil", "Hindi"],
    qualifications: [
      {
        degree: "Residency in Pediatrics",
        institution: "Lakeside Children's Hospital",
        year: 2012,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Northbridge University School of Medicine",
        year: 2009,
      },
    ],
    schedule: [
      { day: "Monday", hours: "8:00 AM – 2:00 PM" },
      { day: "Tuesday", hours: "8:00 AM – 2:00 PM" },
      { day: "Thursday", hours: "12:00 PM – 6:00 PM" },
    ],
  },
  {
    slug: "samuel-okafor",
    name: "Dr. Samuel Okafor",
    credentials: "MD",
    role: "Pediatrician",
    departmentSlug: "pediatrics",
    experienceYears: 7,
    image: {
      src: "/images/doctors/samuel-okafor.svg",
      alt: "Illustrated portrait of Dr. Samuel Okafor",
    },
    bio: "Dr. Okafor focuses on adolescent health and developmental pediatrics. He makes a point of involving young patients in decisions about their own care.",
    focusAreas: ["Adolescent health", "Developmental pediatrics", "Vaccinations"],
    languages: ["English", "Igbo"],
    qualifications: [
      {
        degree: "Residency in Pediatrics",
        institution: "Riverton General Hospital",
        year: 2019,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Eastgate University Medical School",
        year: 2016,
      },
    ],
    schedule: [
      { day: "Wednesday", hours: "10:00 AM – 6:00 PM" },
      { day: "Friday", hours: "8:00 AM – 4:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 1:00 PM" },
    ],
  },
  {
    slug: "daniel-kim",
    name: "Dr. Daniel Kim",
    credentials: "MD, FAAOS",
    role: "Consultant Orthopedic Surgeon",
    departmentSlug: "orthopedics",
    experienceYears: 15,
    image: {
      src: "/images/doctors/daniel-kim.svg",
      alt: "Illustrated portrait of Dr. Daniel Kim",
    },
    bio: "Dr. Kim treats sports injuries and joint conditions, favoring conservative treatment and structured rehabilitation before considering surgery.",
    focusAreas: ["Sports injuries", "Knee & shoulder", "Joint preservation"],
    languages: ["English", "Korean"],
    qualifications: [
      {
        degree: "Fellowship in Sports Medicine",
        institution: "Harborview Orthopedic Institute",
        year: 2012,
      },
      {
        degree: "Residency in Orthopedic Surgery",
        institution: "Northbridge University Hospital",
        year: 2010,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Westfield College of Medicine",
        year: 2005,
      },
    ],
    schedule: [
      { day: "Monday", hours: "1:00 PM – 7:00 PM" },
      { day: "Wednesday", hours: "8:00 AM – 2:00 PM" },
      { day: "Thursday", hours: "8:00 AM – 2:00 PM" },
    ],
  },
  {
    slug: "mei-chen",
    name: "Dr. Mei Chen",
    credentials: "MD",
    role: "Orthopedic Specialist",
    departmentSlug: "orthopedics",
    experienceYears: 6,
    image: {
      src: "/images/doctors/mei-chen.svg",
      alt: "Illustrated portrait of Dr. Mei Chen",
    },
    bio: "Dr. Chen focuses on spine health and osteoporosis, helping patients manage chronic back pain and maintain bone strength as they age.",
    focusAreas: ["Back & neck pain", "Osteoporosis", "Rehabilitation"],
    languages: ["English", "Mandarin"],
    qualifications: [
      {
        degree: "Residency in Orthopedics",
        institution: "Riverton General Hospital",
        year: 2020,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Eastgate University Medical School",
        year: 2015,
      },
    ],
    schedule: [
      { day: "Tuesday", hours: "9:00 AM – 5:00 PM" },
      { day: "Friday", hours: "9:00 AM – 5:00 PM" },
    ],
  },
  {
    slug: "hannah-weiss",
    name: "Dr. Hannah Weiss",
    credentials: "MD, FAAD",
    role: "Consultant Dermatologist",
    departmentSlug: "dermatology",
    experienceYears: 9,
    image: {
      src: "/images/doctors/hannah-weiss.svg",
      alt: "Illustrated portrait of Dr. Hannah Weiss",
    },
    bio: "Dr. Weiss provides medical dermatology care for patients of all ages, with a particular interest in eczema, psoriasis and preventive skin checks.",
    focusAreas: ["Eczema & psoriasis", "Skin checks", "Acne"],
    languages: ["English", "German"],
    qualifications: [
      {
        degree: "Residency in Dermatology",
        institution: "Lakeshore University Hospital",
        year: 2017,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Northbridge University School of Medicine",
        year: 2013,
      },
    ],
    schedule: [
      { day: "Monday", hours: "9:00 AM – 5:00 PM" },
      { day: "Thursday", hours: "9:00 AM – 5:00 PM" },
    ],
  },
  {
    slug: "omar-haddad",
    name: "Dr. Omar Haddad",
    credentials: "MD, PhD",
    role: "Senior Consultant Neurologist",
    departmentSlug: "neurology",
    experienceYears: 20,
    image: {
      src: "/images/doctors/omar-haddad.svg",
      alt: "Illustrated portrait of Dr. Omar Haddad",
    },
    bio: "Dr. Haddad has two decades of experience in clinical neurology, focusing on headache disorders and epilepsy, and leads CarePoint's headache clinic.",
    focusAreas: ["Migraine & headache", "Epilepsy", "Neuropathy"],
    languages: ["English", "Arabic"],
    qualifications: [
      {
        degree: "PhD in Clinical Neuroscience",
        institution: "Westfield University",
        year: 2008,
      },
      {
        degree: "Residency in Neurology",
        institution: "Northbridge University Hospital",
        year: 2005,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Eastgate University Medical School",
        year: 2001,
      },
    ],
    schedule: [
      { day: "Tuesday", hours: "9:00 AM – 3:00 PM" },
      { day: "Wednesday", hours: "12:00 PM – 6:00 PM" },
      { day: "Friday", hours: "9:00 AM – 1:00 PM" },
    ],
  },
  {
    slug: "grace-lindqvist",
    name: "Dr. Grace Lindqvist",
    credentials: "MD, MPH",
    role: "Family Physician",
    departmentSlug: "general-medicine",
    experienceYears: 12,
    image: {
      src: "/images/doctors/grace-lindqvist.svg",
      alt: "Illustrated portrait of Dr. Grace Lindqvist",
    },
    bio: "Dr. Lindqvist provides comprehensive primary care for adults, with an emphasis on prevention, chronic disease management and coordinated specialist referrals.",
    focusAreas: ["Preventive care", "Diabetes", "Women's health"],
    languages: ["English", "Swedish"],
    qualifications: [
      {
        degree: "Master of Public Health (MPH)",
        institution: "Lakeshore University",
        year: 2014,
      },
      {
        degree: "Residency in Family Medicine",
        institution: "Riverton General Hospital",
        year: 2013,
      },
      {
        degree: "Doctor of Medicine (MD)",
        institution: "Westfield College of Medicine",
        year: 2010,
      },
    ],
    schedule: [
      { day: "Monday", hours: "8:00 AM – 4:00 PM" },
      { day: "Tuesday", hours: "8:00 AM – 4:00 PM" },
      { day: "Thursday", hours: "8:00 AM – 4:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 12:00 PM" },
    ],
  },
];

export function getDoctors() {
  return doctors;
}

export function getDoctorBySlug(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}

export function getDoctorsByDepartment(departmentSlug: string) {
  return doctors.filter((doctor) => doctor.departmentSlug === departmentSlug);
}
