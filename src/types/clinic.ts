export type DepartmentIconName =
  | "cardiology"
  | "pediatrics"
  | "orthopedics"
  | "dermatology"
  | "neurology"
  | "general";

export type DepartmentService = {
  name: string;
  description: string;
};

export type Department = {
  slug: string;
  name: string;
  /** Singular specialty label, e.g. "Cardiologist" */
  specialistTitle: string;
  icon: DepartmentIconName;
  summary: string;
  description: string;
  services: DepartmentService[];
  conditions: string[];
};

export type Qualification = {
  degree: string;
  institution: string;
  year: number;
};

export type ScheduleSlot = {
  day: string;
  hours: string;
};

export type Doctor = {
  slug: string;
  name: string;
  /** Post-nominal credentials, e.g. "MD, FACC" */
  credentials: string;
  role: string;
  departmentSlug: Department["slug"];
  experienceYears: number;
  image: { src: string; alt: string };
  bio: string;
  focusAreas: string[];
  languages: string[];
  qualifications: Qualification[];
  schedule: ScheduleSlot[];
};
