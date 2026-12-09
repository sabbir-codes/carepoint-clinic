"use client";

import { Calendar } from "@/components/ui/calendar";
import { getEarliestDate, getLatestDate } from "@/lib/validations/appointment";

type AppointmentCalendarProps = {
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
};

/**
 * Calendar limited to bookable days (tomorrow → booking window, no Sundays).
 * Only mounted while the date popover is open, so "today" is always read in
 * the browser and never during server prerendering.
 */
export function AppointmentCalendar({ selected, onSelect }: AppointmentCalendarProps) {
  const earliest = getEarliestDate();
  const latest = getLatestDate();

  return (
    <Calendar
      mode="single"
      selected={selected}
      onSelect={onSelect}
      defaultMonth={selected ?? earliest}
      startMonth={earliest}
      endMonth={latest}
      disabled={[{ before: earliest }, { after: latest }, { dayOfWeek: [0] }]}
      autoFocus
      className="[--cell-size:--spacing(9)]"
    />
  );
}
