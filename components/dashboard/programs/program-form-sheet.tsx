/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { programSchema, type ProgramFormValues } from "@/schema/programs";
import {
  Field,
  FieldLabel,
  FieldError,
  FieldGroup,
} from "@/components/ui/field";
import { Camera, Plus, Trash2 } from "lucide-react";
import dynamic from "next/dynamic";

const RichTextEditor = dynamic(
  () => import("@/components/ui/rich-text-editor"),
  { ssr: false },
);
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ProgramsService, type Program } from "@/services/programs";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { useState, useRef, useEffect, useMemo } from "react";
import {
  useGetProgramCategoriesAdmin,
  useGetProgramSubcategoriesAdmin,
} from "@/hooks/use-programs-admin";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QueryKeys } from "@/models/query";
import { CountryDropdown } from "@/components/ui/county-dropdown";
import { countries } from "country-data-list";
import { cn } from "@/lib/utils";
import { captureFormError } from "@/lib/sentry-logger";
import { getErrorMessage } from "@/lib/error-utils";

const getProgramDraftKey = (
  mode: "create" | "edit",
  programId?: number | null,
) => `golafly_program_draft_${mode}_${programId ?? "new"}`;

interface ProgramFormSheetProps {
  mode: "create" | "edit";
  program: Program | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmittingChange?: (isSubmitting: boolean) => void;
}

export default function ProgramFormSheet({
  mode,
  program,
  isOpen,
  onClose,
  onSubmittingChange,
}: ProgramFormSheetProps) {
  const queryClient = useQueryClient();
  const { data: categoriesResponse, isLoading: isCategoriesLoading } =
    useGetProgramCategoriesAdmin();
  const categories = categoriesResponse?.data || [];

  const [selectedCategoryId, setSelectedCategoryId] = useState<number>(0);

  const { data: subcategoriesResponse, isLoading: isSubcategoriesLoading } =
    useGetProgramSubcategoriesAdmin(selectedCategoryId, selectedCategoryId > 0);
  const subcategories = subcategoriesResponse?.data?.subcategories || [];

  const [detailEntries, setDetailEntries] = useState<
    Array<{ id: string; key: string; value: string }>
  >([]);

  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const brochureInputRef = useRef<HTMLInputElement>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const [brochureFile, setBrochureFile] = useState<File | null>(null);
  const [existingBrochureUrl, setExistingBrochureUrl] = useState<string | null>(
    null,
  );
  const [badgesStr, setBadgesStr] = useState("");
  const [highlightsStr, setHighlightsStr] = useState("");

  const defaultValues = useMemo<ProgramFormValues>(
    () => ({
      program_category_id: 0,
      program_subcategory_id: 0,
      title: "",
      slug: "",
      description: "",
      inclusions: "",
      highlights: [],
      location: "",
      season_label: "",
      country_code: "",
      price_from: undefined,
      price_currency: "EUR",
      deadline: "",
      event_date: "",
      status: false,
      start_date: "",
      end_date: "",
      details: {},
      banner_image: undefined,
    }),
    [],
  );

  const form = useForm<ProgramFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(programSchema) as any,
    defaultValues,
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, dirtyFields, isDirty },
  } = form;

  const watchTitle = watch("title");
  const watchCountryCode = watch("country_code");
  const watchCategoryId = watch("program_category_id");

  // Sync internal selectedCategoryId with form state
  useEffect(() => {
    setSelectedCategoryId(watchCategoryId);
  }, [watchCategoryId]);

  // Handle Category Change -> Reset Subcategory
  const onCategoryChange = (val: string) => {
    const catId = Number(val);
    setValue("program_category_id", catId, { shouldValidate: true });
    // If category changed, reset subcategory
    if (program?.program_category_id !== catId || mode === "create") {
      setValue("program_subcategory_id", 0, { shouldValidate: true });
    }
  };

  // Reset form when sheet opens or program changes
  useEffect(() => {
    if (!isOpen) return;

    if (program) {
      const descriptionText =
        typeof program.description === "string"
          ? program.description
          : (program.description?.html ?? "");

      const initialDetails = Object.entries(program.details || {}).map(
        ([k, v]) => ({
          id: Math.random().toString(),
          key: k,
          value: typeof v === "string" ? v : JSON.stringify(v),
        }),
      );

      setDetailEntries(
        initialDetails.length > 0
          ? initialDetails
          : [{ id: Math.random().toString(), key: "", value: "" }],
      );
      setBadgesStr(
        Array.isArray(program.badges) ? program.badges.join(", ") : "",
      );
      setHighlightsStr(
        Array.isArray(program.highlights) ? program.highlights.join("\n") : "",
      );
      setBannerPreview(program.banner_url || program.hero_image || null);
      setGalleryFiles([]);
      setGalleryPreviews(program.gallery || []);
      setBrochureFile(null);
      setExistingBrochureUrl(program.brochure_url || null);

      reset({
        program_category_id:
          program.program_category?.id || program.program_category_id || 0,
        program_subcategory_id:
          program.program_subcategory?.id ||
          program.program_subcategory_id ||
          0,
        title: program.title || "",
        slug: program.slug || "",
        description: descriptionText,
        inclusions: (program as any).inclusions || "",
        highlights: Array.isArray(program.highlights) ? program.highlights : [],
        location: program.location || "",
        season_label: program.season_label || "",
        country_code: program.country_code || "",
        price_from: program.price_from ? Number(program.price_from) : undefined,
        price_currency: program.price_currency || "EUR",
        deadline: program.deadline || "",
        event_date: (program as any).event_date || "",
        status: program.status ?? false,
        start_date: program.start_date || "",
        end_date: program.end_date || "",
        details: program.details || {},
      });
    } else {
      reset(defaultValues);
      setDetailEntries([{ id: Math.random().toString(), key: "", value: "" }]);
      setBadgesStr("");
      setHighlightsStr("");
      setBannerPreview(null);
      setGalleryFiles([]);
      setGalleryPreviews([]);
      setBrochureFile(null);
      setExistingBrochureUrl(null);
    }
  }, [defaultValues, isOpen, program, reset]);

  // Draft restoration – only for CREATE mode (no existing program)
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    // Never restore draft when editing an existing program
    if (mode === "edit") return;

    const draftRaw = window.localStorage.getItem(
      getProgramDraftKey(mode, program?.id),
    );
    if (!draftRaw) return;
    try {
      const draft = JSON.parse(draftRaw);
      if (draft.values) {
        reset({
          ...defaultValues,
          ...draft.values,
          status: draft.values.status ?? false,
        });
      }
      if (
        Array.isArray(draft.detailEntries) &&
        draft.detailEntries.length > 0
      ) {
        setDetailEntries(draft.detailEntries);
      }
      if (typeof draft.badgesStr === "string") {
        setBadgesStr(draft.badgesStr);
      }
      if (typeof draft.highlightsStr === "string") {
        setHighlightsStr(draft.highlightsStr);
      }
      toast.info("Draft restored for program form.");
    } catch {
      window.localStorage.removeItem(getProgramDraftKey(mode, program?.id));
    }
  }, [defaultValues, isOpen, mode, program?.id, reset]);

  // Save draft on changes (works for both modes)
  useEffect(() => {
    if (!isOpen || !isDirty || typeof window === "undefined") return;
    const values = form.getValues();
    const draftPayload = {
      values: { ...values, banner_image: undefined },
      detailEntries,
      badgesStr,
      highlightsStr,
    };
    window.localStorage.setItem(
      getProgramDraftKey(mode, program?.id),
      JSON.stringify(draftPayload),
    );
  }, [
    badgesStr,
    detailEntries,
    form,
    highlightsStr,
    isDirty,
    isOpen,
    mode,
    program?.id,
  ]);

  // Lookup alpha3 for the dropdown's defaultValue
  const currentCountryAlpha3 = useMemo(() => {
    if (!watchCountryCode) return undefined;
    const match = countries.all.find(
      (c) => c.alpha2 === watchCountryCode.toUpperCase(),
    );
    return match?.alpha3;
  }, [watchCountryCode]);

  // Auto-slugging logic
  useEffect(() => {
    if (mode === "create" && watchTitle && !dirtyFields.slug) {
      const generatedSlug = watchTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setValue("slug", generatedSlug, { shouldValidate: true });
    }
  }, [watchTitle, mode, dirtyFields.slug, setValue]);

  const mutation = useMutation({
    mutationFn: async (data: ProgramFormValues) => {
      // eslint-disable-next-line prefer-const
      let parsedDetails: Record<string, any> = {};
      detailEntries.forEach((entry) => {
        if (entry.key.trim()) {
          parsedDetails[entry.key.trim()] = entry.value;
        }
      });

      const payload = {
        program_category_id: data.program_category_id,
        program_subcategory_id: data.program_subcategory_id,
        title: data.title,
        slug: data.slug,
        description: data.description || "",
        inclusions: data.inclusions || "",
        highlights: highlightsStr
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        price_from: data.price_from || 0,
        price_currency: data.price_currency || "EUR",
        location: data.location || "",
        status: data.status ?? false,
        season_label: data.season_label || "",
        country_code: data.country_code || "",
        deadline: data.deadline || "",
        event_date: data.event_date || "",
        start_date: data.start_date || "",
        end_date: data.end_date || "",
        badges: badgesStr
          ? badgesStr
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        details: { ...(data.details || {}), ...parsedDetails },
      };

      let res: Program;
      if (mode === "create") {
        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          if (key === "highlights" && Array.isArray(value)) {
            value.forEach((item) => {
              formData.append("highlights[]", item);
            });
          } else if (key === "status") {
            formData.append("status", value ? "1" : "0");
          } else if (key === "details" || key === "badges") {
            formData.append(key, JSON.stringify(value));
          } else if (value !== undefined && value !== null) {
            formData.append(key, String(value));
          }
        });

        galleryFiles.forEach((file) => {
          formData.append("gallery[]", file);
        });

        const response = await ProgramsService.createProgram(formData);
        res = response.data;
      } else {
        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          if (key === "highlights" && Array.isArray(value)) {
            value.forEach((item) => {
              formData.append("highlights[]", item);
            });
          } else if (key === "status") {
            formData.append("status", value ? "1" : "0");
          } else if (key === "details" || key === "badges") {
            formData.append(key, JSON.stringify(value));
          } else if (value !== undefined && value !== null) {
            formData.append(key, String(value));
          }
        });

        galleryFiles.forEach((file) => {
          formData.append("gallery[]", file);
        });

        const response = await ProgramsService.updateProgram(
          program!.id,
          formData as any,
        );
        res = response.data;
      }

      if (data.banner_image && res?.id) {
        const bannerFormData = new FormData();
        bannerFormData.append("banner", data.banner_image);
        const bannerResponse = await ProgramsService.uploadProgramBanner(
          res.id,
          bannerFormData,
        );
        if (bannerResponse?.data?.url) {
          setBannerPreview(bannerResponse.data.url);
        }
      }

      if (brochureFile && res?.id) {
        const brochureFormData = new FormData();
        brochureFormData.append("brochure", brochureFile);
        const brochureResponse = await ProgramsService.uploadProgramBrochure(
          res.id,
          brochureFormData,
        );
        if (brochureResponse?.data?.url) {
          setExistingBrochureUrl(brochureResponse.data.url);
        }
      }

      return res;
    },
    onSuccess: () => {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(getProgramDraftKey(mode, program?.id));
      }
      toast.success(
        `Program ${mode === "create" ? "created" : "updated"} successfully`,
      );
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Programs_Admin],
      });
      onClose();
    },
    onError: (err: any, data: ProgramFormValues) => {
      captureFormError(err, "ProgramForm", data);
      toast.error(getErrorMessage(err, "Failed to save program"));
    },
  });

  const onSubmit = (data: ProgramFormValues) => {
    mutation.mutate(data);
  };

  useEffect(() => {
    onSubmittingChange?.(mutation.isPending);
  }, [mutation.isPending, onSubmittingChange]);

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("banner_image", file, { shouldValidate: true });
      setBannerPreview(URL.createObjectURL(file));
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setGalleryFiles((prev) => [...prev, ...files]);
    const urls = files.map((file) => URL.createObjectURL(file));
    setGalleryPreviews((prev) => [...prev, ...urls]);
  };

  const removeGalleryAt = (index: number) => {
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
    setGalleryFiles((prev) => {
      if (index >= prev.length) return prev;
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleBrochureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBrochureFile(file);
  };

  const inputClass =
    "rounded-none border-0 border-b border-dash-border bg-transparent text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none h-11 px-0 transition-colors w-full text-sm";

  const labelClass =
    "text-dash-text/60 font-medium text-[11px] uppercase tracking-wider block";

  return (
    <form
      id="program-form"
      onSubmit={handleSubmit(onSubmit)}
      className="px-8 py-6"
    >
      <FieldGroup className="space-y-6">
        {/* Categorization */}
        <div className="grid grid-cols-2 gap-6">
          <Field>
            <FieldLabel className={labelClass}>Main Category</FieldLabel>
            {mode === "edit" && program?.program_category ? (
              <input
                type="text"
                value={program.program_category.name}
                disabled
                className={`${inputClass} opacity-60 cursor-not-allowed`}
              />
            ) : (
              <Select
                value={watchCategoryId ? String(watchCategoryId) : undefined}
                onValueChange={onCategoryChange}
                disabled={isCategoriesLoading}
              >
                <SelectTrigger className={inputClass}>
                  <SelectValue
                    placeholder={
                      isCategoriesLoading ? "Loading..." : "Select Category"
                    }
                  />
                </SelectTrigger>
                <SelectContent className="bg-dash-surface border-dash-border">
                  {categories.map((c: any) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {errors.program_category_id && (
              <FieldError>{errors.program_category_id.message}</FieldError>
            )}
          </Field>

          <Field>
            <FieldLabel className={labelClass}>Subcategory</FieldLabel>
            {mode === "edit" && program?.program_subcategory ? (
              <input
                type="text"
                value={program.program_subcategory.name}
                disabled
                className={`${inputClass} opacity-60 cursor-not-allowed`}
              />
            ) : (
              <Controller
                control={control}
                name="program_subcategory_id"
                render={({ field }) => (
                  <Select
                    value={field.value ? String(field.value) : undefined}
                    onValueChange={(val) => field.onChange(Number(val))}
                    disabled={!watchCategoryId || isSubcategoriesLoading}
                  >
                    <SelectTrigger className={inputClass}>
                      <SelectValue
                        placeholder={
                          isSubcategoriesLoading
                            ? "Loading..."
                            : watchCategoryId
                              ? "Select Sub"
                              : "Select Category first"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent className="bg-dash-surface border-dash-border">
                      {subcategories.map((s: any) => (
                        <SelectItem key={s.id} value={String(s.id)}>
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            )}
            {errors.program_subcategory_id && (
              <FieldError>{errors.program_subcategory_id.message}</FieldError>
            )}
          </Field>
        </div>

        <Field>
          <FieldLabel className={labelClass}>Location</FieldLabel>
          <input
            type="text"
            {...register("location")}
            className={inputClass}
            placeholder="E.g. Madrid"
          />
        </Field>

        {/* Basic Details */}
        <Field>
          <FieldLabel className={labelClass}>Program Title</FieldLabel>
          <input
            type="text"
            {...register("title")}
            className={inputClass}
            placeholder="E.g. Summer Elite Training"
          />
          {errors.title && <FieldError>{errors.title.message}</FieldError>}
        </Field>

        <Field>
          <FieldLabel className={labelClass}>Internal Slug</FieldLabel>
          <input
            type="text"
            {...register("slug")}
            className={inputClass}
            placeholder="summer-elite-training"
          />
          {errors.slug && <FieldError>{errors.slug.message}</FieldError>}
        </Field>

        {/* Geographical Context */}
        <Field>
          <FieldLabel className={labelClass}>Country & Region</FieldLabel>
          <CountryDropdown
            defaultValue={currentCountryAlpha3}
            triggerClassName="h-11 px-0 border-0 border-b border-dash-border rounded-none shadow-none hover:bg-transparent focus:ring-0"
            onChange={(country) => {
              setValue("country_code", country.alpha2, {
                shouldValidate: true,
              });
              if (country.currencies.length > 0) {
                setValue("price_currency", country.currencies[0], {
                  shouldValidate: true,
                });
              }
            }}
          />
          {errors.country_code && (
            <FieldError>{errors.country_code.message}</FieldError>
          )}
        </Field>

        <div className="grid grid-cols-2 gap-6">
          <Field>
            <FieldLabel className={labelClass}>Season Label</FieldLabel>
            <input
              type="text"
              {...register("season_label")}
              className={inputClass}
              placeholder="E.g. 2026 Season"
            />
          </Field>
          <Field>
            <FieldLabel className={labelClass}>Application Deadline</FieldLabel>
            <input
              type="date"
              {...register("deadline")}
              className={cn(inputClass, "block dark:[color-scheme:dark]")}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel className={labelClass}>Event Date</FieldLabel>
          <input
            type="date"
            {...register("event_date")}
            className={cn(inputClass, "block dark:[color-scheme:dark]")}
          />
        </Field>

        <div className="grid grid-cols-2 gap-6">
          <Field>
            <FieldLabel className={labelClass}>Event Start Date</FieldLabel>
            <input
              type="date"
              {...register("start_date")}
              className={cn(inputClass, "block dark:[color-scheme:dark]")}
            />
          </Field>
          <Field>
            <FieldLabel className={labelClass}>Event End Date</FieldLabel>
            <input
              type="date"
              {...register("end_date")}
              className={cn(inputClass, "block dark:[color-scheme:dark]")}
            />
          </Field>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-2 gap-6">
          <Field>
            <FieldLabel className={labelClass}>Entry Price</FieldLabel>
            <input
              type="number"
              {...register("price_from")}
              className={inputClass}
              placeholder="0.00"
            />
          </Field>
          <Field>
            <FieldLabel className={labelClass}>Currency Code</FieldLabel>
            <input
              type="text"
              {...register("price_currency")}
              className={cn(inputClass, "uppercase")}
              placeholder="EUR"
              maxLength={3}
            />
          </Field>
        </div>

        {/* Dynamic Attributes */}
        <div className="pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className={labelClass}>Technical Requirements</h4>
            <button
              type="button"
              onClick={() =>
                setDetailEntries([
                  ...detailEntries,
                  { id: Math.random().toString(), key: "", value: "" },
                ])
              }
              className="text-[10px] font-bold text-dash-gold uppercase flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              <Plus className="size-3" />
              Add Detail
            </button>
          </div>

          <div className="space-y-3">
            {detailEntries.map((entry, index) => (
              <div key={entry.id} className="flex gap-4 items-end group">
                <div className="flex-1 space-y-1">
                  <input
                    placeholder="Key (e.g. Skill Level)"
                    value={entry.key}
                    onChange={(e) => {
                      const newEntries = [...detailEntries];
                      newEntries[index].key = e.target.value;
                      setDetailEntries(newEntries);
                    }}
                    className={inputClass}
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <input
                    placeholder="Value (e.g. Professional)"
                    value={entry.value}
                    onChange={(e) => {
                      const newEntries = [...detailEntries];
                      newEntries[index].value = e.target.value;
                      setDetailEntries(newEntries);
                    }}
                    className={inputClass}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDetailEntries(
                      detailEntries.filter((e) => e.id !== entry.id),
                    )
                  }
                  className="size-11 flex items-center justify-center text-dash-text-dim hover:text-dash-red transition-colors"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <Field>
          <FieldLabel className={labelClass}>Program Badges (Tags)</FieldLabel>
          <input
            type="text"
            value={badgesStr}
            onChange={(e) => setBadgesStr(e.target.value)}
            className={inputClass}
            placeholder="E.g. Trending, Limited, Early Bird"
          />
          <span className="text-[9px] text-dash-text-dim italic mt-1 uppercase tracking-tight">
            Separate tags with commas
          </span>
        </Field>

        {/* Description - WYSIWYG */}
        <Field>
          <FieldLabel className={labelClass}>Program Overview</FieldLabel>
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <RichTextEditor
                value={field.value || ""}
                onChange={field.onChange}
                placeholder="Provide a detailed overview of the program objectives..."
                className="[&_.ql-editor]:min-h-[220px]"
              />
            )}
          />
        </Field>

        <Field>
          <FieldLabel className={labelClass}>
            Highlights (One per line)
          </FieldLabel>
          <textarea
            value={highlightsStr}
            onChange={(e) => setHighlightsStr(e.target.value)}
            className={cn(inputClass, "min-h-[140px] py-3")}
            placeholder={
              "5 competitive matches against La Liga academy sides\nGuaranteed attendance by 12+ verified scouts\n7-night all-inclusive stay in central Madrid"
            }
          />
        </Field>

        <Field>
          <FieldLabel className={labelClass}>Inclusions</FieldLabel>
          <Controller
            control={control}
            name="inclusions"
            render={({ field }) => (
              <RichTextEditor
                value={field.value || ""}
                onChange={field.onChange}
                placeholder="Describe what is included in this package..."
                className="[&_.ql-editor]:min-h-[280px]"
              />
            )}
          />
        </Field>

        {/* Header / Banner Icon Upload */}
        <div className="pt-4">
          <FieldLabel className={labelClass}>Header/Banner Icon</FieldLabel>
          <div className="mt-3 flex items-start gap-6">
            <div
              className="size-24 rounded-lg border-2 border-dashed border-dash-border flex flex-col items-center justify-center cursor-pointer hover:border-dash-gold/50 transition-all bg-dash-surface/50 overflow-hidden relative group shadow-sm"
              onClick={() => bannerInputRef.current?.click()}
            >
              <input
                type="file"
                ref={bannerInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleBannerChange}
              />
              {bannerPreview ? (
                <img
                  src={bannerPreview}
                  alt="Banner preview"
                  className="size-full object-cover"
                />
              ) : (
                <Camera className="size-6 text-dash-text-dim group-hover:text-dash-gold transition-colors" />
              )}
            </div>
            <div className="flex-1 pt-1">
              <p className="text-xs text-dash-text font-semibold mb-1">
                Program Header
              </p>
              <p className="text-[10px] text-dash-text-dim leading-relaxed">
                Upload banner media for the program header area. This uploads
                through the dedicated banner endpoint after saving.
              </p>
              <button
                type="button"
                onClick={() => bannerInputRef.current?.click()}
                className="mt-3 text-[10px] font-bold text-dash-gold uppercase hover:underline"
              >
                Select Image
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Upload for program creation */}
        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <FieldLabel className={labelClass}>Program Gallery</FieldLabel>
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="text-[10px] font-bold text-dash-gold uppercase hover:underline"
            >
              Add Photos
            </button>
          </div>
          <input
            type="file"
            ref={galleryInputRef}
            className="hidden"
            accept="image/*"
            multiple
            onChange={handleGalleryChange}
          />
          <div className="grid grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="flex flex-col items-center justify-center aspect-square border border-dashed border-dash-border rounded bg-dash-surface/50 hover:bg-dash-surface transition-all"
            >
              <Plus className="size-5 text-dash-text-dim" />
              <span className="text-[8px] uppercase font-bold text-dash-text-dim mt-1">
                Add
              </span>
            </button>
            {galleryPreviews.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative group aspect-square border border-dash-border rounded overflow-hidden shadow-sm"
              >
                <img
                  src={src}
                  alt={`gallery-${index}`}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeGalleryAt(index)}
                  className="absolute top-0.5 right-0.5 size-4 flex items-center justify-center rounded-full bg-dash-bg/90 text-dash-text hover:bg-dash-red transition-all shadow-md"
                >
                  <Trash2 className="size-2.5" />
                </button>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-dash-text-dim italic uppercase tracking-tight">
            Program gallery images appear in the gallery strip. The first image
            in gallery is automatically used as Icon Cover.
          </p>
        </div>

        {/* Brochure Upload */}
        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <FieldLabel className={labelClass}>
              Program Brochure (PDF)
            </FieldLabel>
            <button
              type="button"
              onClick={() => brochureInputRef.current?.click()}
              className="text-[10px] font-bold text-dash-gold uppercase hover:underline"
            >
              {brochureFile ? "Replace File" : "Upload PDF"}
            </button>
          </div>
          <input
            type="file"
            ref={brochureInputRef}
            className="hidden"
            accept="application/pdf"
            onChange={handleBrochureChange}
          />
          <div className="rounded border border-dash-border bg-dash-surface/40 px-3 py-2 text-xs">
            {brochureFile ? (
              <p className="text-dash-text">
                Selected:{" "}
                <span className="font-medium">{brochureFile.name}</span>
              </p>
            ) : existingBrochureUrl ? (
              <a
                href={existingBrochureUrl.replace(
                  /^http:\/\/localhost\//,
                  "https://api.golafly.com/",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dash-gold hover:underline"
              >
                View current brochure
              </a>
            ) : (
              <p className="text-dash-text-dim">No brochure uploaded yet.</p>
            )}
          </div>
          <p className="text-[9px] text-dash-text-dim italic uppercase tracking-tight">
            Uploads to /v1/program/{`{id}`}/brochure/upload after saving this
            program.
          </p>
        </div>

        {/* Draft / Published */}
        <div className="pt-4 flex items-center justify-between p-4 bg-dash-surface/50 border border-dash-border/50 rounded-lg">
          <div>
            <h4 className="text-xs font-bold text-dash-text mb-0.5">Publish</h4>
            <p className="text-[10px] text-dash-text-dim">
              Draft by default. Turn on to publish publicly.
            </p>
          </div>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                className="data-[state=checked]:bg-dash-gold"
              />
            )}
          />
        </div>
      </FieldGroup>
      <div className="h-4" />
    </form>
  );
}
