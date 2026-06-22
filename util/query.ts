import type { Query } from "@tanstack/react-query";
import { toast } from "sonner";

export function queryErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
}

export function queryCacheOnError({ message, query }: { message: string; query: Query }) {
  const errCode = (query.meta?.errCode as string | undefined) ?? "Query";
  toast.error(`${errCode}: ${message}`);
}
