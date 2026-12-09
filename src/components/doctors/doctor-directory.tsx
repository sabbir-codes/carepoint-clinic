"use client";

import { useId, useMemo, useState } from "react";
import { SearchIcon, SearchXIcon } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import { DoctorCard } from "@/components/doctors/doctor-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Doctor } from "@/types/clinic";

const ALL = "all";

type SpecialtyOption = { value: string; label: string };

type DoctorDirectoryProps = {
  doctors: Doctor[];
  specialties: SpecialtyOption[];
};

export function DoctorDirectory({ doctors, specialties }: DoctorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState<string>(ALL);
  const searchId = useId();
  const specialtyLabelId = useId();

  const options = useMemo<SpecialtyOption[]>(
    () => [{ value: ALL, label: "All specialties" }, ...specialties],
    [specialties]
  );
  const specialtyNames = useMemo(
    () => new Map(specialties.map((s) => [s.value, s.label])),
    [specialties]
  );

  const normalizedQuery = query.trim().toLowerCase();
  const results = doctors.filter(
    (doctor) =>
      (specialty === ALL || doctor.departmentSlug === specialty) &&
      doctor.name.toLowerCase().includes(normalizedQuery)
  );
  const hasFilters = normalizedQuery !== "" || specialty !== ALL;

  function resetFilters() {
    setQuery("");
    setSpecialty(ALL);
  }

  return (
    <div className="space-y-8">
      <div
        role="search"
        className="grid gap-4 rounded-2xl border bg-card p-4 shadow-xs sm:grid-cols-[1fr_16rem] sm:p-5"
      >
        <div className="space-y-1.5">
          <label htmlFor={searchId} className="text-sm font-medium">
            Search by name
          </label>
          <div className="relative">
            <SearchIcon
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. Hart"
              autoComplete="off"
              className="h-10 pl-9"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <span id={specialtyLabelId} className="block text-sm font-medium">
            Specialty
          </span>
          <Select
            items={options}
            value={specialty}
            onValueChange={(value) => setSpecialty(value ?? ALL)}
          >
            <SelectTrigger
              aria-labelledby={specialtyLabelId}
              size="lg"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex min-h-8 items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">{results.length}</span>{" "}
          of {doctors.length} doctors
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Clear filters
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {results.map((doctor) => (
              <m.li
                key={doctor.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <DoctorCard
                  doctor={doctor}
                  specialty={specialtyNames.get(doctor.departmentSlug) ?? ""}
                  headingLevel="h2"
                />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="surface-soft flex flex-col items-center gap-3 px-6 py-14 text-center"
        >
          <SearchXIcon className="size-8 text-brand-teal" aria-hidden="true" />
          <h2 className="text-lg">No doctors match your search</h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Try a different name or choose another specialty.
          </p>
          <Button variant="outline" onClick={resetFilters} className="mt-2">
            Clear filters
          </Button>
        </m.div>
      )}
    </div>
  );
}
