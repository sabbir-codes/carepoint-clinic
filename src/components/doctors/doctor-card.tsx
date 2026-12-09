import Link from "next/link";
import { ArrowRightIcon, AwardIcon } from "lucide-react";

import { DoctorPortrait } from "@/components/doctors/doctor-portrait";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Doctor } from "@/types/clinic";

type DoctorCardProps = {
  doctor: Doctor;
  /** Department display name, e.g. "Cardiology". */
  specialty: string;
  headingLevel?: "h2" | "h3";
};

export function DoctorCard({
  doctor,
  specialty,
  headingLevel: Heading = "h3",
}: DoctorCardProps) {
  return (
    <Card className="group relative h-full gap-0 py-0 shadow-xs transition-shadow hover:shadow-md">
      <DoctorPortrait
        image={doctor.image}
        className="transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
      />
      <CardContent className="flex flex-1 flex-col gap-2 p-5">
        <Badge variant="secondary" className="text-brand-teal-strong">
          {specialty}
        </Badge>
        <Heading className="text-lg leading-snug">
          <Link
            href={`/doctors/${doctor.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring focus-visible:after:ring-inset"
          >
            {doctor.name}
          </Link>
        </Heading>
        <p className="text-sm text-muted-foreground">{doctor.role}</p>
      </CardContent>
      <CardFooter className="justify-between border-t bg-muted/60 px-5 py-3.5 text-sm">
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <AwardIcon className="size-4 text-brand-teal" aria-hidden="true" />
          {doctor.experienceYears}+ years experience
        </span>
        <ArrowRightIcon
          className="size-4 text-brand-teal-strong transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </CardFooter>
    </Card>
  );
}
