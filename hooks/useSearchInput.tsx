import { useState, useMemo, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * useSearchInput hook
 * @param delay Debounce delay in ms
 * @param containerClassName Custom class for the container
 * @param inputClassName Custom class for the input element
 */
export const useSearchInput = (
  delay: number = 300,
  containerClassName?: string,
  inputClassName?: string
) => {
  const [inputValue, setInputValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchValue(inputValue);
    }, delay);

    return () => clearTimeout(handler);
  }, [inputValue, delay]);

  const SearchComponent = useMemo(
    () => (
      <div className={cn("relative w-full", containerClassName)}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-11" />
        <Input
          placeholder="Search..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className={cn(
            "pl-10 h-[40px] bg-white border-gray-4 text-sm font-inter placeholder:text-gray-11",
            inputClassName
          )}
        />
      </div>
    ),
    [inputValue, containerClassName, inputClassName]
  );

  return {
    inputValue,
    setInputValue,
    searchValue,
    SearchComponent,
  };
};
