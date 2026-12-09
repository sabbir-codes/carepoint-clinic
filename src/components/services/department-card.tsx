import Link from "next/link";
import { ArrowRightIcon, CheckIcon, UsersIcon } from "lucide-react";

import { DepartmentIcon } from "@/components/services/department-icon";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { Department } from "@/types/clinic";

type DepartmentCardProps = {
  department: Department;
  doctorCount: number;
};

export function DepartmentCard({ department, doctorCount }: DepartmentCardProps) {
  const href = `/services/${department.slug}`;

  return (
    <Card className="group relative h-full gap-5 py-6 shadow-xs transition-shadow hover:shadow-md [--card-spacing:--spacing(6)]">
      <CardHeader className="gap-4">
        <DepartmentIcon name={department.icon} />
        <div className="space-y-1.5">
          <h2 className="text-lg">
            <Link
              href={href}
              className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            >
              {department.name}
            </Link>
          </h2>
          <CardDescription className="text-sm leading-relaxed">
            {department.summary}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <ul className="space-y-2 text-sm">
          {department.services.slice(0, 3).map((service) => (
            <li key={service.name} className="flex items-start gap-2">
              <CheckIcon
                className="mt-0.5 size-4 shrink-0 text-brand-teal"
                aria-hidden="true"
              />
              {service.name}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="justify-between border-t bg-muted/60 py-4 text-sm">
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <UsersIcon className="size-4" aria-hidden="true" />
          {doctorCount} {doctorCount === 1 ? "specialist" : "specialists"}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1 font-medium text-brand-teal-strong"
        >
          Explore
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </CardFooter>
    </Card>
  );
}
