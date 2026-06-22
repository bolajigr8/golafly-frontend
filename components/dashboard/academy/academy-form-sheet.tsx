"use client";

import { useForm, useController } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { X, Plus, Loader2, Save } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { type AcademyFormValues, academySchema } from "@/schema/academy";
import { AcademyService, type Academy } from "@/services/academy";
import { QueryKeys } from "@/models/query";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import { CountryDropdown } from "@/components/ui/county-dropdown";
import { countries } from "country-data-list";
import { Switch } from "@/components/ui/switch";
import { getHtmlContent } from "@/lib/content-normalizers";
import { captureFormError } from "@/lib/sentry-logger";
import { getErrorMessage } from "@/lib/error-utils";

const RichTextEditor = dynamic(
  () => import("@/components/ui/rich-text-editor"),
  { ssr: false },
);

const getAcademyDraftKey = (mode: "create" | "edit", academyId?: number | null) =>
  `golafly_academy_draft_${mode}_${academyId ?? "new"}`;

interface AcademyFormSheetProps {
  academy?: Academy | null;
  mode?: "create" | "edit";
  isOpen: boolean;
  onClose: () => void;
}

const AcademyFormSheet = ({
  academy,
  mode = "create",
  isOpen,
  onClose,
}: AcademyFormSheetProps) => {
  const queryClient = useQueryClient();
  const [headerPreview, setHeaderPreview] = useState<string | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<
    Array<{ url: string; name: string }>
  >([]);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0);
  const [featureInput, setFeatureInput] = useState("");

  const form = useForm<AcademyFormValues>({
    resolver: zodResolver(academySchema as any),
    defaultValues: {
      name: academy?.name || "",
      slug: academy?.slug || "",
      city: academy?.city || "",
      country_name: academy?.country_name || "",
      country_code: academy?.country_code || "",
      duration_label: academy?.duration_label || "",
      age_min: academy?.age_min || 5,
      age_max: academy?.age_max || 18,
      price_from: academy?.price_from ? Number(academy.price_from) : 0,
      price_currency: academy?.price_currency || "EUR",
      features: academy?.features
        ? Array.isArray(academy.features)
          ? academy.features
          : String(academy.features).split(",")
        : [],
      has_accommodation: academy?.has_accommodation ?? false,
      accepts_all_ages: academy?.accepts_all_ages ?? false,
      status: academy?.status ?? false,
      description: getHtmlContent(academy?.description) || "",
      header_image: null,
      images: [],
    },
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty },
    setValue,
    getValues,
    watch,
    reset,
  } = form;

  const watchedName = watch("name");
  const watchedCountryCode = watch("country_code");

  // Lookup alpha3 for the dropdown's defaultValue
  const currentCountryAlpha3 = useMemo(() => {
    if (!watchedCountryCode) return undefined;
    const match = countries.all.find(c => c.alpha2 === watchedCountryCode.toUpperCase());
    return match?.alpha3;
  }, [watchedCountryCode]);

  // Auto-slugging logic
  useEffect(() => {
    if (mode === "create" && watchedName) {
      const slug = watchedName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setValue("slug", slug, { shouldValidate: true });
    }
  }, [watchedName, mode, setValue]);

  // Reset form when academy changes or mode changes
  useEffect(() => {
    if (isOpen) {
      reset({
        name: academy?.name || "",
        slug: academy?.slug || "",
        city: academy?.city || "",
        country_name: academy?.country_name || "",
        country_code: academy?.country_code || "",
        duration_label: academy?.duration_label || "",
        age_min: academy?.age_min || 5,
        age_max: academy?.age_max || 18,
        price_from: academy?.price_from ? Number(academy.price_from) : 0,
        price_currency: academy?.price_currency || "EUR",
        features: academy?.features
          ? Array.isArray(academy.features)
            ? academy.features
            : String(academy.features).split(",")
          : [],
        has_accommodation: academy?.has_accommodation ?? false,
        accepts_all_ages: academy?.accepts_all_ages ?? false,
        status: academy?.status ?? false,
        description: getHtmlContent(academy?.description) || "",
        header_image: null,
        images: [],
      });
      setHeaderPreview(academy?.header_image_url || academy?.primary_image_url || null);
      setGalleryFiles([]);
      setGalleryPreviews(
        (academy?.images || []).map((img) => ({
          url: img.url,
          name: `Image ${img.id}`,
        }))
      );
    }
  }, [academy, isOpen, reset]);

  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    const draftRaw = window.localStorage.getItem(
      getAcademyDraftKey(mode, academy?.id),
    );
    if (!draftRaw) return;
    try {
      const draft = JSON.parse(draftRaw);
      if (draft.values) {
        reset({ ...draft.values, status: draft.values.status ?? false, images: [] });
      }
      if (Array.isArray(draft.filePreviews)) {
        setGalleryPreviews([]);
      }
      if (typeof draft.featureInput === "string") {
        setFeatureInput(draft.featureInput);
      }
      toast.info("Draft restored for academy form.");
    } catch {
      window.localStorage.removeItem(getAcademyDraftKey(mode, academy?.id));
    }
  }, [academy?.id, isOpen, mode, reset]);

  useEffect(() => {
    if (!isOpen || !isDirty || typeof window === "undefined") return;
    const values = watch();
    const draftPayload = {
      values: { ...values, images: [] },
      featureInput,
    };
    window.localStorage.setItem(
      getAcademyDraftKey(mode, academy?.id),
      JSON.stringify(draftPayload),
    );
  }, [academy?.id, featureInput, isDirty, isOpen, mode, watch]);

  const { field: accommodationField } = useController({
    name: "has_accommodation",
    control,
  });
  const { field: allAgesField } = useController({
    name: "accepts_all_ages",
    control,
  });
  const { field: statusField } = useController({ name: "status", control });

  const academyMutation = useMutation({
    mutationFn: async (data: AcademyFormValues) => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === "images" || key === "header_image") {
          // handled separately below
        } else if (key === "features") {
          formData.append(key, JSON.stringify(value));
        } else if (typeof value === "boolean") {
          formData.append(key, value ? "1" : "0");
        } else if (value === null || value === undefined) {
          formData.append(key, "");
        } else {
          formData.append(key, String(value));
        }
      });

      // Append header image
      if (data.header_image) {
        formData.append("header_image", data.header_image);
      }

      // Append gallery images
      galleryFiles.forEach((file, index) => {
        formData.append(`images[${index}][file]`, file);
      });

      if (mode === "edit" && academy?.id) {
        return AcademyService.updateAcademy(academy.id, formData);
      }
      return AcademyService.createAcademy(formData);
    },
    onSuccess: (res) => {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(getAcademyDraftKey(mode, academy?.id));
      }
      toast.success(res.message || `Academy ${mode}d successfully`);
      queryClient.invalidateQueries({
        queryKey: [QueryKeys.Get_Academies_Admin],
      });
      onClose();
    },
    onError: (error: any, data: AcademyFormValues) => {
      captureFormError(error, "AcademyForm", data);
      toast.error(getErrorMessage(error, `Failed to ${mode} academy`));
    },
  });

  const onSubmit = (values: AcademyFormValues) => {
    academyMutation.mutate(values);
  };

  const handleHeaderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (headerPreview && headerPreview.startsWith("blob:")) {
        URL.revokeObjectURL(headerPreview);
      }
      setHeaderPreview(URL.createObjectURL(file));
      setValue("header_image", file);
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      const newPreviews = newFiles.map((f) => ({
        url: URL.createObjectURL(f),
        name: f.name,
      }));
      setGalleryFiles((prev) => [...prev, ...newFiles]);
      setGalleryPreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const handleRemoveGallery = (index: number) => {
    setGalleryPreviews((prev) => {
      const updated = [...prev];
      const removed = updated.splice(index, 1)[0];
      if (removed.url.startsWith("blob:")) URL.revokeObjectURL(removed.url);
      return updated;
    });
    setGalleryFiles((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  const currentFeatures = watch("features") || [];

  const addFeature = () => {
    if (featureInput.trim()) {
      setValue("features", [...currentFeatures, featureInput.trim()]);
      setFeatureInput("");
    }
  };

  const removeFeature = (idx: number) => {
    setValue("features", currentFeatures.filter((_, i) => i !== idx));
  };

  const inputClass =
    "rounded-none border-0 border-b border-dash-border bg-transparent text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold  outline-none h-11 px-0 transition-colors";

  const labelClass =
    "text-dash-text/60  font-medium ";

  const footerAction = (
    <Button
      type="submit"
      form="academy-form"
      disabled={academyMutation.isPending}
      className="w-full h-11 bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-bold uppercase tracking-wider gap-2 shadow-lg"
    >
      <span className="inline-flex size-4 items-center justify-center">
        {academyMutation.isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Save className="size-4" />
        )}
      </span>
      <span>{mode === "create" ? "Create Academy" : "Save Changes"}</span>
    </Button>
  );

  return (
    <BaseListSheet
      isOpen={isOpen}
      onClose={onClose}
      headerLines={[
        mode === "create" ? "Add New Academy" : `Editing: ${academy?.name}`,
      ]}
      footerAction={footerAction}
    >
      <form
        id="academy-form"
        onSubmit={handleSubmit(onSubmit)}
        className="px-8 py-6"
      >
        {/* Single Consolidated Field Group */}
        <FieldGroup className="space-y-1">
          {/* Basic Info */}
          <Field>
            <FieldLabel className={labelClass}>Academy Name</FieldLabel>
            <Input
              placeholder="E.g. Barcelona Elite Academy"
              className={inputClass}
              {...register("name")}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>

          <Field>
            <FieldLabel className={labelClass}>Internal Slug</FieldLabel>
            <Input
              placeholder="E.g. barcelona-elite-academy"
              className={inputClass}
              {...register("slug")}
            />
            {errors.slug && <FieldError>{errors.slug.message}</FieldError>}
          </Field>

          {/* Location Selection */}
          <Field>
            <FieldLabel className={labelClass}>Country & Currency</FieldLabel>
            <CountryDropdown
              defaultValue={currentCountryAlpha3}
              triggerClassName="h-11 px-0 border-0 border-b border-dash-border rounded-none shadow-none hover:bg-transparent focus:ring-0"
              onChange={(country) => {
                setValue("country_name", country.name, { shouldValidate: true });
                setValue("country_code", country.alpha2, { shouldValidate: true });
                if (country.currencies.length > 0) {
                  setValue("price_currency", country.currencies[0], { shouldValidate: true });
                }
              }}
            />
            {(errors.country_name || errors.country_code) && (
              <FieldError>
                {errors.country_name?.message || errors.country_code?.message}
              </FieldError>
            )}
          </Field>

          <div className="grid grid-cols-2 gap-6 pt-2">
            <Field>
              <FieldLabel className={labelClass}>City</FieldLabel>
              <Input
                placeholder="E.g. Barcelona"
                className={inputClass}
                {...register("city")}
              />
              {errors.city && <FieldError>{errors.city.message}</FieldError>}
            </Field>

            <Field>
              <FieldLabel className={labelClass}>Preferred Currency</FieldLabel>
              <Input
                placeholder="EUR"
                maxLength={3}
                className={`${inputClass} uppercase`}
                {...register("price_currency")}
              />
              {errors.price_currency && (
                <FieldError>{errors.price_currency.message}</FieldError>
              )}
            </Field>
          </div>

          <Field>
            <FieldLabel className={labelClass}>Duration Display</FieldLabel>
            <Input
              placeholder="2 Weeks / 1 Month"
              className={inputClass}
              {...register("duration_label")}
            />
            {errors.duration_label && (
              <FieldError>{errors.duration_label.message}</FieldError>
            )}
          </Field>

          {/* Age Range */}
          <div className="grid grid-cols-2 gap-6">
            <Field>
              <FieldLabel className={labelClass}>Min Age</FieldLabel>
              <Input
                type="number"
                placeholder="5"
                className={inputClass}
                {...register("age_min")}
              />
              {errors.age_min && (
                <FieldError>{errors.age_min.message}</FieldError>
              )}
            </Field>
            <Field>
              <FieldLabel className={labelClass}>Max Age</FieldLabel>
              <Input
                type="number"
                placeholder="18"
                className={inputClass}
                {...register("age_max")}
              />
              {errors.age_max && (
                <FieldError>{errors.age_max.message}</FieldError>
              )}
            </Field>
          </div>

          {/* Price */}
          <Field>
            <FieldLabel className={labelClass}>Base Price</FieldLabel>
            <Input
              type="number"
              placeholder="1200"
              className={inputClass}
              {...register("price_from")}
            />
            {errors.price_from && (
              <FieldError>{errors.price_from.message}</FieldError>
            )}
          </Field>

          {/* Features */}
          <Field>
            <FieldLabel className={labelClass}>Key Features</FieldLabel>
            <div className="flex gap-4 border-b border-dash-border group focus-within:border-dash-gold transition-colors">
              <input
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addFeature();
                  }
                }}
                placeholder="E.g. UEFA Pro Coaches"
                className="flex-1 bg-transparent text-dash-text text-sm h-11 outline-none"
              />
              <button
                type="button"
                onClick={addFeature}
                className="text-dash-gold text-[10px] font-bold uppercase transition-opacity hover:opacity-80"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {currentFeatures.map((f, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-dash-surface border border-dash-border text-dash-text text-[11px] rounded flex items-center gap-2"
                >
                  {f}
                  <X
                    className="size-3 cursor-pointer text-dash-text-dim hover:text-dash-red transition-colors"
                    onClick={() => removeFeature(i)}
                  />
                </span>
              ))}
            </div>
          </Field>

          {/* Description */}
          <Field>
            <FieldLabel className={labelClass}>Description</FieldLabel>
            <div className="pt-2">
              <RichTextEditor
                value={watch("description") || ""}
                onChange={(value) =>
                  setValue("description", value, { shouldValidate: true })
                }
                placeholder="Describe the academy..."
                className="[&_.ql-editor]:min-h-[280px]"
              />
            </div>
            {errors.description && (
              <FieldError>{errors.description.message}</FieldError>
            )}
          </Field>

          {/* Settings */}
          <div className="pt-4 space-y-3">
            <h4 className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">Configurations</h4>
            <div className="flex flex-col gap-2">
              <Field
                orientation="horizontal"
                className="items-center justify-between p-3 bg-dash-surface/50 rounded border border-dash-border/50"
              >
                <FieldLabel
                  htmlFor="has_accommodation"
                  className="text-xs font-medium text-dash-text-muted cursor-pointer"
                >
                  On-site Accommodation
                </FieldLabel>
                <Checkbox
                  id="has_accommodation"
                  checked={accommodationField.value}
                  onCheckedChange={accommodationField.onChange}
                  className="data-[state=checked]:bg-dash-gold data-[state=checked]:border-dash-gold"
                />
              </Field>

              <Field
                orientation="horizontal"
                className="items-center justify-between p-3 bg-dash-surface/50 rounded border border-dash-border/50"
              >
                <FieldLabel
                  htmlFor="accepts_all_ages"
                  className="text-xs font-medium text-dash-text-muted cursor-pointer"
                >
                  Open to All Ages
                </FieldLabel>
                <Checkbox
                  id="accepts_all_ages"
                  checked={allAgesField.value}
                  onCheckedChange={allAgesField.onChange}
                  className="data-[state=checked]:bg-dash-gold data-[state=checked]:border-dash-gold"
                />
              </Field>

            </div>
          </div>

          <div className="pt-4 flex items-center justify-between p-4 bg-dash-surface/50 border border-dash-border/50 rounded-lg">
            <div>
              <h4 className="text-xs font-bold text-dash-text mb-0.5">Publish</h4>
              <p className="text-[10px] text-dash-text-dim">
                Draft by default. Turn on to publish publicly.
              </p>
            </div>
            <Switch
              checked={statusField.value}
              onCheckedChange={statusField.onChange}
              className="data-[state=checked]:bg-dash-gold"
            />
          </div>

          {/* Header Image */}
          <div className="pt-4 space-y-3">
            <h4 className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">Header Banner</h4>
            <div className="grid grid-cols-4 gap-3">
              <input
                type="file"
                className="hidden"
                id="academy-header"
                accept="image/*"
                onChange={handleHeaderChange}
              />
              <label
                htmlFor="academy-header"
                className="flex flex-col items-center justify-center aspect-square border border-dashed border-dash-border rounded bg-dash-surface/50 hover:bg-dash-surface cursor-pointer transition-all"
              >
                <Plus className="size-5 text-dash-text-dim" />
                <span className="text-[8px] uppercase font-bold text-dash-text-dim mt-1">
                  {headerPreview ? "Change" : "Add"}
                </span>
              </label>
              {headerPreview && (
                <div className="relative group aspect-square border border-dash-border rounded overflow-hidden shadow-sm">
                  <img
                    src={headerPreview}
                    alt="Header preview"
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (headerPreview.startsWith("blob:")) URL.revokeObjectURL(headerPreview);
                      setHeaderPreview(null);
                      setValue("header_image", null);
                    }}
                    className="absolute top-0.5 right-0.5 size-4 flex items-center justify-center rounded-full bg-dash-bg/90 text-dash-text hover:bg-dash-red transition-all shadow-md"
                  >
                    <X className="size-2.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Gallery Images */}
          <div className="pt-4 space-y-3">
            <div className="flex items-center justify-between">
               <h4 className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">Gallery Images</h4>
               <span className="text-[9px] text-dash-text-dim italic">{galleryPreviews.length} image(s)</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              <input
                type="file"
                className="hidden"
                id="academy-gallery"
                accept="image/*"
                multiple
                onChange={handleGalleryChange}
              />
              <label
                htmlFor="academy-gallery"
                className="flex flex-col items-center justify-center aspect-square border border-dashed border-dash-border rounded bg-dash-surface/50 hover:bg-dash-surface cursor-pointer transition-all"
              >
                <Plus className="size-5 text-dash-text-dim" />
                <span className="text-[8px] uppercase font-bold text-dash-text-dim mt-1">
                  Add
                </span>
              </label>

              {galleryPreviews.map((preview, index) => (
                <div
                  key={index}
                  className="relative group aspect-square border border-dash-border rounded overflow-hidden shadow-sm"
                >
                  <img
                    src={preview.url}
                    alt="preview"
                    className="size-full object-cover cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => {
                      setCurrentPreviewIndex(index);
                      setIsPreviewDialogOpen(true);
                    }}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveGallery(index);
                    }}
                    className="absolute top-0.5 right-0.5 size-4 flex items-center justify-center rounded-full bg-dash-bg/90 text-dash-text hover:bg-dash-red transition-all shadow-md"
                  >
                    <X className="size-2.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </FieldGroup>

        <div className="h-4" />
      </form>

      <Dialog open={isPreviewDialogOpen} onOpenChange={setIsPreviewDialogOpen}>
        <DialogContent className="sm:max-w-2xl bg-dash-surface border-dash-border p-0 overflow-hidden shadow-2xl">
          <div className="p-4 flex items-center justify-between border-b border-dash-border bg-dash-surface">
            <h4 className="text-xs font-bold text-dash-text uppercase tracking-[0.2em]">
              Media Preview
            </h4>
            <button
              onClick={() => setIsPreviewDialogOpen(false)}
              className="size-8 flex items-center justify-center text-dash-text-dim hover:text-dash-text hover:bg-dash-bg transition-all rounded-full"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="p-10">
            <Carousel
              className="w-full"
              opts={{ startIndex: currentPreviewIndex }}
            >
              <CarouselContent>
                {galleryPreviews.map((preview, index) => (
                  <CarouselItem key={index}>
                    <div className="flex items-center justify-center h-[400px]">
                      <img
                        src={preview.url}
                        alt={`Preview ${index + 1}`}
                        className="max-h-full max-w-full object-contain rounded-lg shadow-xl"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden sm:block">
                <CarouselPrevious className="left-4 bg-dash-surface/80 border-dash-border text-dash-text hover:bg-dash-gold hover:text-dash-bg transition-all" />
                <CarouselNext className="right-4 bg-dash-surface/80 border-dash-border text-dash-text hover:bg-dash-gold hover:text-dash-bg transition-all" />
              </div>
            </Carousel>
          </div>
        </DialogContent>
      </Dialog>
    </BaseListSheet>
  );
};

export default AcademyFormSheet;
