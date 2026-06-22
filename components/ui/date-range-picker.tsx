"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface CalendarDateRangePickerProps {
  value?: DateRange;
  onChange: (value: DateRange | undefined) => void;
  className?: string;
}

export function CalendarDateRangePicker({
  value,
  onChange,
  className,
}: CalendarDateRangePickerProps) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal border-gray-4 h-10 bg-white hover:bg-gray-2",
              !value && "text-gray-11"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {value?.from ? (
              value.to ? (
                <>
                  {format(value.from, "LLL dd, y")} -{" "}
                  {format(value.to, "LLL dd, y")}
                </>
              ) : (
                format(value.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-4 bg-white border-gray-4" align="start">
          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              <div className="grid gap-1">
                <label className="text-[10px] font-medium text-gray-11 uppercase">Start Date</label>
                <input
                  type="date"
                  className="p-2 border border-gray-4 rounded-md text-sm"
                  value={value?.from ? format(value.from, "yyyy-MM-dd") : ""}
                  onChange={(e) => {
                    const from = e.target.value ? new Date(e.target.value) : undefined;
                    onChange({ ...value, from });
                  }}
                />
              </div>
              <div className="grid gap-1">
                <label className="text-[10px] font-medium text-gray-11 uppercase">End Date</label>
                <input
                  type="date"
                  className="p-2 border border-gray-4 rounded-md text-sm"
                  value={value?.to ? format(value.to, "yyyy-MM-dd") : ""}
                  onChange={(e) => {
                    const to = e.target.value ? new Date(e.target.value) : undefined;
                    onChange({ ...value, to } as DateRange);
                  }}
                />
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onChange(undefined)}
              className="text-xs"
            >
              Clear
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
