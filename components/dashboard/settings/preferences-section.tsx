"use client";

import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const labelClass =
  "text-dash-text-muted text-xs uppercase tracking-wider font-semibold";

interface PreferenceFormValues {
  language: string;
  timezone: string;
}

interface PreferencesSectionProps {
  defaultValues: PreferenceFormValues;
}

export function PreferencesSection({ defaultValues }: PreferencesSectionProps) {
  const { control, handleSubmit } = useForm<PreferenceFormValues>({
    defaultValues,
  });

  function onSubmit(data: PreferenceFormValues) {
    // console.log("Preferences form submitted:", data);
  }

  return (
    <section className="bg-dash-surface border border-dash-border rounded-xl p-6 flex flex-col gap-5">
      <h2 className={labelClass}>Preferences</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FieldGroup className="gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Language */}
            <Field>
              <FieldLabel className={labelClass}>Language</FieldLabel>
              <Controller
                name="language"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="bg-dash-surface border-dash-border text-dash-text focus:ring-dash-gold/40 focus:border-dash-gold/60">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-dash-surface border-dash-border">
                      <SelectItem
                        value="en-gb"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        English (UK)
                      </SelectItem>
                      <SelectItem
                        value="en-us"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        English (US)
                      </SelectItem>
                      <SelectItem
                        value="es"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        Spanish
                      </SelectItem>
                      <SelectItem
                        value="fr"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        French
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>

            {/* Timezone */}
            <Field>
              <FieldLabel className={labelClass}>Timezone</FieldLabel>
              <Controller
                name="timezone"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="bg-dash-surface border-dash-border text-dash-text focus:ring-dash-gold/40 focus:border-dash-gold/60">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-dash-surface border-dash-border">
                      <SelectItem
                        value="GMT+00:00"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        (GMT+00:00) London
                      </SelectItem>
                      <SelectItem
                        value="GMT+01:00"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        (GMT+01:00) Paris
                      </SelectItem>
                      <SelectItem
                        value="GMT+02:00"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        (GMT+02:00) Cairo
                      </SelectItem>
                      <SelectItem
                        value="GMT+03:00"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        (GMT+03:00) Moscow
                      </SelectItem>
                      <SelectItem
                        value="GMT-05:00"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        (GMT-05:00) New York
                      </SelectItem>
                      <SelectItem
                        value="GMT-08:00"
                        className="text-dash-text focus:bg-dash-gold/10 focus:text-dash-text"
                      >
                        (GMT-08:00) Los Angeles
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </div>
        </FieldGroup>

        {/* Submit Button */}
        <div className="flex items-center justify-end pt-4">
          <Button
            type="submit"
            className="bg-dash-gold hover:bg-dash-gold/90 text-dash-text font-semibold"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </section>
  );
}
