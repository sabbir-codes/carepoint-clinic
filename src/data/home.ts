import {
  CalendarClockIcon,
  ClipboardListIcon,
  FlaskConicalIcon,
  HeartHandshakeIcon,
  MicroscopeIcon,
  UsersRoundIcon,
} from "lucide-react";

import facilityProcedure from "@/assets/landing/facility-procedure.jpg";
import facilityReception from "@/assets/landing/facility-reception.jpg";
import facilityWard from "@/assets/landing/facility-ward.jpg";
import type { Facility, FaqItem, Feature, Testimonial } from "@/types/home";

/**
 * Landing page content for the fictional CarePoint demo.
 * Photos are royalty-free stock images (Unsplash) used for illustration only.
 */

/** One featured doctor per department, shown on the home page. */
export const featuredDoctorSlugs = [
  "amelia-hart",
  "priya-raman",
  "daniel-kim",
  "omar-haddad",
];

export const whyChooseFeatures: Feature[] = [
  {
    icon: UsersRoundIcon,
    title: "Coordinated specialist care",
    description:
      "Six departments share one record, so referrals, test results and follow-ups never fall through the cracks.",
  },
  {
    icon: CalendarClockIcon,
    title: "Same-week appointments",
    description:
      "Most new patients are seen within the week, with evening and Saturday clinics for busy schedules.",
  },
  {
    icon: MicroscopeIcon,
    title: "On-site diagnostics",
    description:
      "ECG, ultrasound and routine lab tests happen in the same building, often on the day of your visit.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Time to talk",
    description:
      "Unhurried consultations and clear next steps, written down so you can review them at home.",
  },
];

export const facilities: Facility[] = [
  {
    title: "Welcoming reception",
    description: "Bright, calm waiting areas with quick digital check-in.",
    image: {
      src: facilityReception,
      alt: "Bright clinic reception desk with blue accent wall",
    },
  },
  {
    title: "Procedure suite",
    description: "Equipped for minor procedures and specialist examinations.",
    image: {
      src: facilityProcedure,
      alt: "Clean procedure room with examination chair and surgical light",
    },
  },
  {
    title: "Observation rooms",
    description: "Private, comfortable recovery and observation bays.",
    image: {
      src: facilityWard,
      alt: "Observation room with beds separated by privacy curtains",
    },
  },
  {
    title: "In-house laboratory",
    description: "Routine blood and urine tests processed on site.",
    icon: FlaskConicalIcon,
  },
  {
    title: "Digital records",
    description: "Your history follows you across every department.",
    icon: ClipboardListIcon,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Dr. Raman explained my daughter's asthma plan so clearly that we finally feel in control. Booking a follow-up took less than a minute.",
    name: "Maria L.",
    context: "Parent of a pediatrics patient",
  },
  {
    quote:
      "My cardiologist and family doctor were already on the same page when I arrived. No repeating my history three times.",
    name: "James O.",
    context: "Cardiology patient",
  },
  {
    quote:
      "I was seen the same week for a knee injury, had imaging on site and left with a rehab plan I could actually follow.",
    name: "Sofia R.",
    context: "Orthopedics patient",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Is CarePoint Medical Center a real clinic?",
    answer:
      "No. CarePoint is a fictional clinic created to demonstrate a modern healthcare website. Doctors, testimonials, phone numbers and addresses are illustrative, and no appointments can actually be booked.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Use the online request form to choose a department, doctor, date and preferred time, or call our care team during opening hours. In a real clinic, we would confirm your visit within one business day.",
  },
  {
    question: "Do I need a referral to see a specialist?",
    answer:
      "Many specialist visits can be booked directly. If your insurance requires a referral, one of our family physicians can see you first and coordinate the specialist appointment for you.",
  },
  {
    question: "How quickly can I be seen?",
    answer:
      "Most new patients are offered an appointment within the same week. Evening clinics run Monday to Friday until 8:00 PM, and Saturday mornings are available for many departments.",
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Bring a photo ID, your insurance details, a list of current medications and any recent test results or letters from other doctors. Please arrive 10 minutes early for check-in.",
  },
  {
    question: "Can different specialists see my records?",
    answer:
      "Yes. With your consent, your CarePoint care team shares one record across departments, so test results and treatment plans stay coordinated.",
  },
];
