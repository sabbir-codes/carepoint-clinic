import type { Department } from "@/types/clinic";

/** Illustrative department content for the CarePoint demo. Not medical advice. */
export const departments: Department[] = [
  {
    slug: "cardiology",
    name: "Cardiology",
    specialistTitle: "Cardiologist",
    icon: "cardiology",
    summary:
      "Prevention, diagnosis and long-term care for heart and blood vessel conditions.",
    description:
      "Our cardiology team combines preventive check-ups with modern diagnostics to assess heart health, manage chronic conditions and coordinate follow-up care in one place.",
    services: [
      {
        name: "Cardiac consultation",
        description:
          "A thorough review of symptoms, history and risk factors with a personalized care plan.",
      },
      {
        name: "ECG & Holter monitoring",
        description:
          "Resting ECG and 24–48 hour ambulatory monitoring to evaluate heart rhythm.",
      },
      {
        name: "Echocardiography",
        description:
          "Ultrasound imaging to assess heart structure, valves and pumping function.",
      },
      {
        name: "Preventive heart screening",
        description:
          "Blood pressure, cholesterol and lifestyle assessment to lower long-term risk.",
      },
    ],
    conditions: [
      "High blood pressure",
      "Arrhythmia",
      "Coronary artery disease",
      "Heart failure",
      "High cholesterol",
    ],
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    specialistTitle: "Pediatrician",
    icon: "pediatrics",
    summary:
      "Gentle, family-centered care for infants, children and adolescents.",
    description:
      "From newborn visits to teenage health, our pediatricians track growth and development, provide vaccinations and help families manage everyday and chronic conditions.",
    services: [
      {
        name: "Well-child visits",
        description:
          "Routine check-ups tracking growth, development and milestones.",
      },
      {
        name: "Childhood vaccinations",
        description:
          "Immunizations following the recommended schedule, with time for questions.",
      },
      {
        name: "Acute illness care",
        description:
          "Same-week appointments for fevers, infections and common childhood illnesses.",
      },
      {
        name: "Adolescent health",
        description:
          "Confidential, age-appropriate care for teens and young adults.",
      },
    ],
    conditions: [
      "Asthma",
      "Allergies",
      "Ear infections",
      "Childhood eczema",
      "Growth concerns",
    ],
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    specialistTitle: "Orthopedic Specialist",
    icon: "orthopedics",
    summary:
      "Care for bones, joints and muscles to help you move comfortably again.",
    description:
      "Our orthopedic specialists treat injuries and joint conditions with an emphasis on conservative treatment, rehabilitation and a clear path back to everyday activity.",
    services: [
      {
        name: "Joint pain assessment",
        description:
          "Clinical examination and imaging review for knee, hip and shoulder pain.",
      },
      {
        name: "Sports injury care",
        description:
          "Diagnosis and recovery planning for sprains, strains and overuse injuries.",
      },
      {
        name: "Fracture follow-up",
        description:
          "Ongoing monitoring and guidance through bone healing and recovery.",
      },
      {
        name: "Physiotherapy referral",
        description:
          "Coordinated rehabilitation plans with our partner physiotherapy team.",
      },
    ],
    conditions: [
      "Osteoarthritis",
      "Back and neck pain",
      "Ligament injuries",
      "Tendinitis",
      "Osteoporosis",
    ],
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    specialistTitle: "Dermatologist",
    icon: "dermatology",
    summary: "Medical care for skin, hair and nail conditions at every age.",
    description:
      "Our dermatology service focuses on accurate diagnosis and evidence-based treatment for common and chronic skin conditions, plus routine skin checks.",
    services: [
      {
        name: "Skin consultation",
        description:
          "Assessment of rashes, spots and persistent skin concerns.",
      },
      {
        name: "Mole & skin checks",
        description:
          "Full-body skin examinations with documented follow-up.",
      },
      {
        name: "Acne management",
        description:
          "Personalized treatment plans for teenage and adult acne.",
      },
      {
        name: "Chronic skin care",
        description:
          "Long-term management of eczema, psoriasis and rosacea.",
      },
    ],
    conditions: ["Acne", "Eczema", "Psoriasis", "Rosacea", "Hair loss"],
  },
  {
    slug: "neurology",
    name: "Neurology",
    specialistTitle: "Neurologist",
    icon: "neurology",
    summary:
      "Diagnosis and ongoing management of brain, spine and nerve conditions.",
    description:
      "Our neurology clinic evaluates symptoms such as headaches, dizziness and numbness, and supports patients living with long-term neurological conditions.",
    services: [
      {
        name: "Neurological consultation",
        description:
          "Detailed assessment of symptoms with a structured diagnostic plan.",
      },
      {
        name: "Headache clinic",
        description:
          "Identifying triggers and building treatment plans for chronic headaches.",
      },
      {
        name: "Nerve conduction studies",
        description:
          "Testing to evaluate nerve function and muscle response.",
      },
      {
        name: "Memory assessment",
        description:
          "Screening and follow-up for memory and cognitive concerns.",
      },
    ],
    conditions: [
      "Migraine",
      "Epilepsy",
      "Peripheral neuropathy",
      "Parkinson's disease",
      "Sleep disorders",
    ],
  },
  {
    slug: "general-medicine",
    name: "General Medicine",
    specialistTitle: "Family Physician",
    icon: "general",
    summary:
      "Everyday healthcare, check-ups and coordinated referrals for adults.",
    description:
      "Our family physicians are often the first point of contact, offering preventive care, chronic disease management and referrals to CarePoint specialists when needed.",
    services: [
      {
        name: "Annual health check",
        description:
          "Preventive exams, screenings and lifestyle guidance tailored to your age.",
      },
      {
        name: "Chronic condition care",
        description:
          "Ongoing support for diabetes, hypertension and thyroid conditions.",
      },
      {
        name: "Travel & adult vaccines",
        description:
          "Vaccinations and pre-travel health advice.",
      },
      {
        name: "Specialist referrals",
        description:
          "Coordinated referrals and shared records across CarePoint departments.",
      },
    ],
    conditions: [
      "Diabetes",
      "Hypertension",
      "Thyroid disorders",
      "Respiratory infections",
      "Fatigue",
    ],
  },
];

export function getDepartments() {
  return departments;
}

export function getDepartmentBySlug(slug: string) {
  return departments.find((department) => department.slug === slug);
}
