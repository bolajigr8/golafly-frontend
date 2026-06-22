import React from "react";
import { Check, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";

interface Option {
  label?: string;
  name?: string;
  value?: string | number;
  id?: string | number;
}

interface CustomMultiSelectFilterProps {
  title?: string;
  options: Option[];
  selectedValues: (string | number)[];
  onApplyFilter: (values: (string | number)[]) => void;
  isLoading?: boolean;
}

export default function CustomMultiSelectFilter({
  title,
  options,
  selectedValues,
  onApplyFilter,
  isLoading,
}: CustomMultiSelectFilterProps) {
  const selectedValuesSet = new Set(selectedValues);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 border-dashed border-gray-4 bg-white hover:bg-gray-2 text-gray-12"
          disabled={isLoading}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          {title}
          {selectedValuesSet.size > 0 && (
            <>
              <Separator orientation="vertical" className="mx-2 h-4" />
              <Badge
                variant="secondary"
                className="rounded-sm px-1 font-normal lg:hidden"
              >
                {selectedValuesSet.size}
              </Badge>
              <div className="hidden space-x-1 lg:flex">
                {selectedValuesSet.size > 2 ? (
                  <Badge
                    variant="secondary"
                    className="rounded-sm px-1 font-normal"
                  >
                    {selectedValuesSet.size} selected
                  </Badge>
                ) : (
                  options
                    .filter((option) => selectedValuesSet.has((option.id || option.value) as string | number))
                    .map((option) => (
                      <Badge
                        variant="secondary"
                        key={(option.id || option.value)}
                        className="rounded-sm px-1 font-normal"
                      >
                        {option.name || option.label}
                      </Badge>
                    ))
                )}
              </div>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0" align="start">
        <Command>
          <CommandInput placeholder={title} />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = selectedValuesSet.has((option.id || option.value) as string | number);
                return (
                  <CommandItem
                    key={(option.id || option.value)}
                    onSelect={() => {
                      const value = (option.id || option.value) as string | number;
                      if (isSelected) {
                        onApplyFilter(selectedValues.filter((v) => v !== value));
                      } else {
                        onApplyFilter([...selectedValues, value]);
                      }
                    }}
                  >
                    <div
                      className={cn(
                        "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "opacity-50 [&_svg]:invisible"
                      )}
                    >
                      <Check className={cn("h-4 w-4")} />
                    </div>
                    <span>{option.name || option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
            {selectedValuesSet.size > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => onApplyFilter([])}
                    className="justify-center text-center"
                  >
                    Clear filters
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
