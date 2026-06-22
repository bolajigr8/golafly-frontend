"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import {
  useForm,
  FormProvider,
  useFormContext,
  useWatch,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  matchdayBookingSchema,
  STEP_FIELD_MAP,
  type MatchdayBookingFormData,
} from "@/lib/matchday-builder/schemas";
import {
  mockMatches,
  mockHotels,
  mockExtras,
  SERVICE_FEE,
} from "@/lib/matchday-builder/mock-data";
import type { BookingStep } from "@/lib/matchday-builder/types";

interface BookingContextValue {
  currentStep: BookingStep;
  nextStep: () => Promise<boolean>;
  prevStep: () => void;
  goToStep: (step: BookingStep) => void;
  subtotal: number;
  serviceFee: number;
  total: number;
  completedSteps: Set<BookingStep>;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx)
    throw new Error("useBooking must be used within MatchdayBookingProvider");
  return ctx;
}

export function useBookingForm() {
  return useFormContext<MatchdayBookingFormData>();
}

export function MatchdayBookingProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<BookingStep>(1);
  const [completedSteps, setCompletedSteps] = useState<Set<BookingStep>>(
    new Set(),
  );

  const methods = useForm<MatchdayBookingFormData>({
    resolver: zodResolver(matchdayBookingSchema),
    mode: "onChange",
    defaultValues: {
      match: { selectedMatchId: "", selectedTicketCategoryId: "" },
      hotel: { selectedHotelId: "", nights: 2 },
      extras: { selectedExtraIds: [] },
      payment: {
        guests: 1,
        paymentMethod: "card",
        cardName: "",
        cardNumber: "",
        expiry: "",
        cvc: "",
        agreedToTerms: undefined as unknown as true,
      },
    },
  });

  const { trigger } = methods;
  const formValues = useWatch({ control: methods.control });

  const nextStep = useCallback(async () => {
    const fields = STEP_FIELD_MAP[currentStep] as Array<
      keyof MatchdayBookingFormData | `${string}.${string}`
    >;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const valid = await trigger(fields as any);
    if (valid) {
      setCompletedSteps((prev) => new Set(prev).add(currentStep));
      setCurrentStep((prev) => Math.min(prev + 1, 4) as BookingStep);
      return true;
    }
    return false;
  }, [currentStep, trigger]);

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 1) as BookingStep);
  }, []);

  const goToStep = useCallback(
    (step: BookingStep) => {
      if (step < currentStep || completedSteps.has(step)) {
        setCurrentStep(step);
      }
    },
    [currentStep, completedSteps],
  );

  const { subtotal, serviceFee, total } = useMemo(() => {
    let sub = 0;

    // Ticket price
    const selectedMatch = mockMatches.find(
      (m) => m.id === formValues?.match?.selectedMatchId,
    );
    const selectedTicket = selectedMatch?.ticketCategories.find(
      (t) => t.id === formValues?.match?.selectedTicketCategoryId,
    );
    if (selectedTicket) sub += selectedTicket.price;

    // Hotel price
    const selectedHotel = mockHotels.find(
      (h) => h.id === formValues?.hotel?.selectedHotelId,
    );
    if (selectedHotel)
      sub += selectedHotel.pricePerNight * (formValues?.hotel?.nights || 2);

    // Extras
    const selectedExtras = mockExtras.filter((e) =>
      formValues?.extras?.selectedExtraIds?.includes(e.id),
    );
    for (const extra of selectedExtras) sub += extra.price;

    // Multiply by guests
    const guests = formValues?.payment?.guests || 1;
    sub *= guests;

    const fee = sub > 0 ? SERVICE_FEE : 0;
    return { subtotal: sub, serviceFee: fee, total: sub + fee };
  }, [formValues]);

  const value = useMemo<BookingContextValue>(
    () => ({
      currentStep,
      nextStep,
      prevStep,
      goToStep,
      subtotal,
      serviceFee,
      total,
      completedSteps,
    }),
    [
      currentStep,
      nextStep,
      prevStep,
      goToStep,
      subtotal,
      serviceFee,
      total,
      completedSteps,
    ],
  );

  return (
    <BookingContext.Provider value={value}>
      <FormProvider {...methods}>{children}</FormProvider>
    </BookingContext.Provider>
  );
}
