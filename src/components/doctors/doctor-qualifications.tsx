import { GraduationCapIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Qualification } from "@/types/clinic";

type DoctorQualificationsProps = {
  qualifications: Qualification[];
};

export function DoctorQualifications({
  qualifications,
}: DoctorQualificationsProps) {
  return (
    <Card className="gap-4 py-6 shadow-xs [--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <GraduationCapIcon
            className="size-5 text-brand-teal"
            aria-hidden="true"
          />
          <h2 className="text-lg">Qualifications</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-5 border-l border-brand-teal/25 pl-5">
          {qualifications.map((item) => (
            <li key={`${item.degree}-${item.year}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-brand-teal ring-4 ring-card"
              />
              <p className="font-medium">{item.degree}</p>
              <p className="text-sm text-muted-foreground">
                {item.institution} · {item.year}
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
