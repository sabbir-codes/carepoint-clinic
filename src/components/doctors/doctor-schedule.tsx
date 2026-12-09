import { CalendarDaysIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ScheduleSlot } from "@/types/clinic";

type DoctorScheduleProps = {
  schedule: ScheduleSlot[];
};

export function DoctorSchedule({ schedule }: DoctorScheduleProps) {
  return (
    <Card className="gap-4 py-6 shadow-xs [--card-spacing:--spacing(6)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <CalendarDaysIcon
            className="size-5 text-brand-teal"
            aria-hidden="true"
          />
          <h2 className="text-lg">Weekly schedule</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="divide-y rounded-lg border">
          {schedule.map((slot) => (
            <div
              key={slot.day}
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
            >
              <dt className="font-medium">{slot.day}</dt>
              <dd className="text-muted-foreground tabular-nums">
                {slot.hours}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
