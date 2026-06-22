import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface PageInfoProps {
  onPageSizeChange: (newPageSize: number) => void;
  perPage: number;
}

export const PageInfo = ({ onPageSizeChange, perPage }: PageInfoProps) => {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-11">
      <span>Show</span>
      <Select
        value={perPage.toString()}
        onValueChange={(val) => onPageSizeChange(Number(val))}
      >
        <SelectTrigger className="h-8 w-[70px] border-gray-4">
          <SelectValue placeholder={perPage} />
        </SelectTrigger>
        <SelectContent>
          {[10, 20, 30, 40, 50].map((size) => (
            <SelectItem key={size} value={size.toString()}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span>entries</span>
    </div>
  );
};

interface PaginationProps {
  currentPage: number;
  perPage: number;
  totalCount: number;
  from: number;
  to: number;
  hideShowingClassName?: string;
  className?: string;
  onPageChange: (newPage: number) => void;
  onPageSizeChange: (newPageSize: number) => void;
}

export const PaginationWithApiLinks = ({
  currentPage,
  perPage,
  totalCount,
  className,
  onPageChange,
}: PaginationProps) => {
  const totalPages = Math.ceil(totalCount / perPage);

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="h-8 w-8 p-0 border-gray-4"
      >
        <ChevronLeft className="h-4 w-4 text-gray-11" />
      </Button>
      <div className="flex items-center gap-1 font-inter text-sm font-medium">
        <span className="text-gray-12">{currentPage}</span>
        <span className="text-gray-11">/</span>
        <span className="text-gray-11">{totalPages || 1}</span>
      </div>
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => onPageChange(currentPage + 1)}
        className="h-8 w-8 p-0 border-gray-4"
      >
        <ChevronRight className="h-4 w-4 text-gray-11" />
      </Button>
    </div>
  );
};
