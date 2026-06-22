/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { offerSchema, type OfferFormValues } from "@/schema/offers";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import { X, Loader2, UploadCloud, Plus, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { OffersService, type Offer } from "@/services/offers";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { useGetOfferCategories } from "@/hooks/use-offers";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getHtmlContent } from "@/lib/content-normalizers";
import { captureFormError } from "@/lib/sentry-logger";
import { getErrorMessage } from "@/lib/error-utils";

const RichTextEditor = dynamic(
  () => import("@/components/ui/rich-text-editor"),
  { ssr: false },
);

const getOfferDraftKey = (mode: "create" | "edit", offerId?: number | null) =>
  `golafly_offer_draft_${mode}_${offerId ?? "new"}`;

interface OfferFormSheetProps {
  mode: "create" | "edit";
  offer: Offer | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmittingChange?: (isSubmitting: boolean) => void;
}

export default function OfferFormSheet({
  mode,
  offer,
  isOpen,
  onClose,
  onSubmittingChange,
}: OfferFormSheetProps) {
  const queryClient = useQueryClient();
  const { data: categoriesData } = useGetOfferCategories();
  const categories = categoriesData || [];

  type DetailType = "string" | "number" | "boolean" | "array";
  type DetailEntry = {
    id: string;
    key: string;
    type: DetailType;
    value: string;
  };

  const [detailEntries, setDetailEntries] = useState<DetailEntry[]>([
    { id: Math.random().toString(), key: "", type: "string", value: "" },
  ]);

  const addDetailEntry = () => {
    setDetailEntries([
      ...detailEntries,
      { id: Math.random().toString(), key: "", type: "string", value: "" },
    ]);
  };

  const removeDetailEntry = (id: string) => {
    if (detailEntries.length <= 1) {
      setDetailEntries([
        { id: Math.random().toString(), key: "", type: "string", value: "" },
      ]);
      return;
    }
    setDetailEntries(detailEntries.filter((e) => e.id !== id));
  };

  const updateDetailEntry = (
    id: string,
    field: keyof DetailEntry,
    value: string,
  ) => {
    setDetailEntries(
      detailEntries.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );
  };

  const [previewImage, setPreviewImage] = useState<string | null>(offer?.icon_image || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, dirtyFields, isDirty },
  } = useForm<OfferFormValues>({
    resolver: zodResolver(offerSchema as any),
    defaultValues: {
      offer_category_id: offer?.offer_category_id || 0,
      title: offer?.title || "",
      slug: offer?.slug || "",
      description: getHtmlContent(offer?.description) || "",
      season_label: offer?.season_label || "",
      country_code: offer?.country_code || "",
      price_from: offer?.price_from ? Number(offer.price_from) : undefined,
      price_currency: offer?.price_currency || "EUR",
      deadline: offer?.deadline || "",
      status: offer ? offer.status : false,
      details: offer?.details || {},
    },
  });

  const watchCategory = watch("offer_category_id");
  const watchTitle = watch("title");

  useEffect(() => {
    if (mode === "create" && watchTitle && !dirtyFields.slug) {
      const generatedSlug = watchTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setValue("slug", generatedSlug, { shouldValidate: true });
    }
  }, [watchTitle, mode, dirtyFields.slug, setValue]);

  const [badgesStr, setBadgesStr] = useState("");
  const [optionalAddonsStr, setOptionalAddonsStr] = useState("");
  const [includedPackageStr, setIncludedPackageStr] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const baseValues = {
      offer_category_id: offer?.offer_category_id || 0,
      title: offer?.title || "",
      slug: offer?.slug || "",
      description:
        typeof offer?.description === "string"
          ? offer.description
          : offer?.description &&
              typeof offer.description === "object" &&
              "html" in offer.description &&
              typeof (offer.description as { html?: unknown }).html === "string"
            ? (offer.description as { html: string }).html
            : "",
      season_label: offer?.season_label || "",
      country_code: offer?.country_code || "",
      price_from: offer?.price_from ? Number(offer.price_from) : undefined,
      price_currency: offer?.price_currency || "EUR",
      deadline: offer?.deadline || "",
      status: offer ? offer.status : false,
      details: offer?.details || {},
    };
    reset(baseValues);
    setPreviewImage(offer?.icon_image || null);
    setBadgesStr(Array.isArray(offer?.badges) ? offer.badges.join(", ") : "");
    setOptionalAddonsStr(
      Array.isArray(offer?.details?.optional_addons)
        ? offer.details.optional_addons.join(", ")
        : "",
    );
    setIncludedPackageStr(
      Array.isArray(offer?.details?.included_in_package)
        ? offer.details.included_in_package.join(", ")
        : "",
    );

    if (!offer?.details || Object.keys(offer.details).length === 0) {
      setDetailEntries([
        { id: Math.random().toString(), key: "", type: "string", value: "" },
      ]);
      return;
    }

    const mappedDetails = Object.entries(offer.details).map(([k, v]) => {
      let type: DetailType = "string";
      let valStr = String(v);

      if (Array.isArray(v)) {
        type = "array";
        valStr = v.join(", ");
      } else if (typeof v === "boolean") {
        type = "boolean";
        valStr = v ? "true" : "false";
      } else if (typeof v === "number") {
        type = "number";
      } else if (typeof v === "object" && v !== null) {
        valStr = JSON.stringify(v);
      }

      return { id: Math.random().toString(), key: k, type, value: valStr };
    });
    setDetailEntries(mappedDetails.length > 0 ? mappedDetails : [
      { id: Math.random().toString(), key: "", type: "string", value: "" },
    ]);
  }, [isOpen, offer, reset]);

  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    const draftRaw = window.localStorage.getItem(
      getOfferDraftKey(mode, offer?.id),
    );
    if (!draftRaw) return;
    try {
      const draft = JSON.parse(draftRaw);
      if (draft.values) {
        reset({ ...draft.values, status: draft.values.status ?? false });
      }
      if (Array.isArray(draft.detailEntries) && draft.detailEntries.length > 0) {
        setDetailEntries(draft.detailEntries);
      }
      if (typeof draft.badgesStr === "string") setBadgesStr(draft.badgesStr);
      if (typeof draft.optionalAddonsStr === "string") setOptionalAddonsStr(draft.optionalAddonsStr);
      if (typeof draft.includedPackageStr === "string") setIncludedPackageStr(draft.includedPackageStr);
      toast.info("Draft restored for offer form.");
    } catch {
      window.localStorage.removeItem(getOfferDraftKey(mode, offer?.id));
    }
  }, [isOpen, mode, offer, reset]);

  useEffect(() => {
    if (!isOpen || !isDirty || typeof window === "undefined") return;
    const values = watch();
    const draftPayload = {
      values: { ...values, image: undefined },
      detailEntries,
      badgesStr,
      optionalAddonsStr,
      includedPackageStr,
    };
    window.localStorage.setItem(
      getOfferDraftKey(mode, offer?.id),
      JSON.stringify(draftPayload),
    );
  }, [
    isOpen,
    badgesStr,
    detailEntries,
    includedPackageStr,
    isDirty,
    mode,
    offer?.id,
    optionalAddonsStr,
    watch,
  ]);

  const mutation = useMutation({
    mutationFn: async (data: OfferFormValues) => {
      // Dynamic Details serialization
      const baseDetails = data.details || {};
      const parsedDetails: Record<string, any> = { ...baseDetails };

      const catId = Number(data.offer_category_id);
      if (catId === 1) {
        // Sports marketing arrays
        parsedDetails.optional_addons = optionalAddonsStr
          ? optionalAddonsStr
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
        parsedDetails.included_in_package = includedPackageStr
          ? includedPackageStr
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
      }

      detailEntries.forEach((entry) => {
        const k = entry.key.trim();
        if (!k) return;

        let val: any = entry.value;
        if (entry.type === "number") {
          val = Number(entry.value);
        } else if (entry.type === "boolean") {
          val = entry.value === "true";
        } else if (entry.type === "array") {
          val = entry.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (
          entry.type === "string" &&
          val.startsWith("{") &&
          val.endsWith("}")
        ) {
          try {
            val = JSON.parse(val);
          } catch (e) {}
        }
        parsedDetails[k] = val;
      });

      const selectedCategory = categories.find(
        (cat) => cat.id === Number(data.offer_category_id),
      );
      const categorySlug = selectedCategory?.slug || "";

      // Remove null values from payload to satisfy CreateOfferPayload type
      const basePayload: any = {
        ...data,
        category_slug: categorySlug,
        badges: badgesStr
          ? badgesStr
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        details: parsedDetails,
      };

      const payload: any = {};
      for (const [key, value] of Object.entries(basePayload)) {
        if (value !== null) {
          payload[key] = value;
        }
      }

      let createdOrUpdatedOffer: Offer;

      if (mode === "create") {
        const res = await OffersService.createOffer(payload);
        createdOrUpdatedOffer = res.data;
      } else {
        const res = await OffersService.updateOffer(offer!.id, payload);
        createdOrUpdatedOffer = res.data;
      }

      // Handle Image upload if a file was selected
      if (data.image && createdOrUpdatedOffer.id) {
        const formData = new FormData();
        formData.append("image", data.image);
        formData.append("type", "icon");
        await OffersService.uploadOfferImage(
          createdOrUpdatedOffer.id,
          formData,
        );
      }
      return createdOrUpdatedOffer;
    },
    onSuccess: async () => {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(getOfferDraftKey(mode, offer?.id));
      }
      toast.success(
        `Offer ${mode === "create" ? "created" : "updated"} successfully`,
      );
      // Invalidate both admin and landing page offer queries
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["offers"] }),
        queryClient.invalidateQueries({ queryKey: ["landing-offers"] }),
      ]);
      onClose();
    },
    onError: (err: any, data: OfferFormValues) => {
      captureFormError(err, "OfferForm", data);
      toast.error(getErrorMessage(err, "Failed to save offer"));
    },
  });

  const onSubmit = (data: any) => {
    mutation.mutate(data as OfferFormValues);
  };

  useEffect(() => {
    onSubmittingChange?.(mutation.isPending);
  }, [mutation.isPending, onSubmittingChange]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("image", file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const inputClass =
    "rounded-none border-0 border-b border-dash-border bg-transparent text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none h-11 px-0 transition-colors w-full text-sm";
  const labelClass = "text-dash-text/60 font-medium text-[11px] uppercase tracking-wider block";

  return (
    <form
      id="offer-form"
      onSubmit={handleSubmit(onSubmit)}
      className="px-8 py-6"
    >
      <FieldGroup className="space-y-6">
        <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
          Basic Details
        </div>

        <Field>
          <FieldLabel className={labelClass}>Category</FieldLabel>
          {mode === "edit" && offer ? (
            <input
              type="text"
              value={categories.find((c: any) => c.id === offer.offer_category_id)?.name || offer.category_slug || `Category #${offer.offer_category_id}`}
              disabled
              className={`${inputClass} opacity-60 cursor-not-allowed`}
            />
          ) : (
            <Controller
              control={control}
              name="offer_category_id"
              render={({ field }) => (
                <Select
                  value={field.value ? String(field.value) : undefined}
                  onValueChange={(val) => field.onChange(Number(val))}
                >
                  <SelectTrigger className={inputClass}>
                    <SelectValue placeholder="Select Category" />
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
            />
          )}
          {errors.offer_category_id && (
            <FieldError>{errors.offer_category_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel className={labelClass}>Title</FieldLabel>
          <input
            type="text"
            {...register("title")}
            className={inputClass}
            placeholder="e.g. FC Barcelona Trials"
          />
          {errors.title && <FieldError>{errors.title.message}</FieldError>}
        </Field>

        <Field>
          <FieldLabel className={labelClass}>Slug</FieldLabel>
          <input
            type="text"
            {...register("slug")}
            className={inputClass}
            placeholder="e.g. fc-barcelona-trials"
          />
          {errors.slug && <FieldError>{errors.slug.message}</FieldError>}
        </Field>

        <Field>
          <FieldLabel className={labelClass}>Description</FieldLabel>
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <RichTextEditor
                value={field.value || ""}
                onChange={field.onChange}
                placeholder="Brief description..."
                className="[&_.ql-editor]:min-h-[260px]"
              />
            )}
          />
        </Field>

        <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em] pt-2">
          Extended Parameters
        </div>

        <div className="grid grid-cols-2 gap-6">
          <Field>
            <FieldLabel className={labelClass}>Season Label</FieldLabel>
            <input
              type="text"
              {...register("season_label")}
              className={inputClass}
              placeholder="2026 SEASON WINDOW"
            />
          </Field>
          <Field>
            <FieldLabel className={labelClass}>Country Code</FieldLabel>
            <input
              type="text"
              {...register("country_code")}
              className={inputClass}
              placeholder="ES"
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <Field>
            <FieldLabel className={labelClass}>Price From</FieldLabel>
            <input
              type="number"
              {...register("price_from")}
              className={inputClass}
              placeholder="2500000"
            />
          </Field>
          <Field>
            <FieldLabel className={labelClass}>Currency</FieldLabel>
            <input
              type="text"
              {...register("price_currency")}
              className={`${inputClass} uppercase`}
              placeholder="EUR"
              maxLength={3}
            />
          </Field>
        </div>

        <Field>
          <FieldLabel className={labelClass}>Deadline</FieldLabel>
          <input
            type="date"
            {...register("deadline")}
            className={`${inputClass} block dark:[color-scheme:dark]`}
          />
        </Field>

        {/* Specific Offer Category Fields */}
        {Number(watchCategory) === 3 && ( // Football Tourism
          <div className="pt-4 space-y-4">
            <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
              Football Tourism Specifics
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field className="flex flex-col">
                <label className={labelClass}>Location</label>
                <input
                  type="text"
                  {...register("details.location")}
                  className={inputClass}
                  placeholder="e.g. Girona, Spain"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Position</label>
                <input
                  type="text"
                  {...register("details.position")}
                  className={inputClass}
                  placeholder="e.g. Midfielder / Winger"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Age Range</label>
                <input
                  type="text"
                  {...register("details.age_range")}
                  className={inputClass}
                  placeholder="e.g. 17 - 21"
                />
              </Field>
            </div>
          </div>
        )}

        {Number(watchCategory) === 2 && ( // Club Offers
          <div className="pt-4 space-y-4">
            <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
              Club Offer Specifics
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field className="flex flex-col">
                <label className={labelClass}>Club Name</label>
                <input
                  type="text"
                  {...register("details.club_name")}
                  className={inputClass}
                  placeholder="e.g. FC Girona"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Location</label>
                <input
                  type="text"
                  {...register("details.location")}
                  className={inputClass}
                  placeholder="e.g. Girona, Spain"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Offer Type</label>
                <input
                  type="text"
                  {...register("details.offer_type")}
                  className={inputClass}
                  placeholder="e.g. Youth Development"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Duration</label>
                <input
                  type="text"
                  {...register("details.duration")}
                  className={inputClass}
                  placeholder="e.g. Season Long"
                />
              </Field>
            </div>
          </div>
        )}

        {Number(watchCategory) === 1 && ( // Sports Marketing
          <div className="pt-4 space-y-4">
            <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
              Sports Marketing Specifics
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field className="flex flex-col">
                <label className={labelClass}>League</label>
                <input
                  type="text"
                  {...register("details.league")}
                  className={inputClass}
                  placeholder="e.g. La Liga (Top Tier)"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Placement</label>
                <input
                  type="text"
                  {...register("details.placement")}
                  className={inputClass}
                  placeholder="e.g. Front-of-Shirt"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Exposure</label>
                <input
                  type="text"
                  {...register("details.exposure")}
                  className={inputClass}
                  placeholder="e.g. Full Season (All Competitions)"
                />
              </Field>
              <Field className="flex flex-col">
                <label className={labelClass}>Market</label>
                <input
                  type="text"
                  {...register("details.market")}
                  className={inputClass}
                  placeholder="e.g. Spain – Global Broadcast"
                />
              </Field>
              <Field className="flex flex-col col-span-full">
                <label className={labelClass}>Audience Reach</label>
                <input
                  type="text"
                  {...register("details.audience_reach")}
                  className={inputClass}
                  placeholder="e.g. 500M+ Global Viewers"
                />
              </Field>
              <Field className="flex flex-col col-span-full">
                <label className={labelClass}>Content Rights</label>
                <input
                  type="text"
                  {...register("details.content_rights")}
                  className={inputClass}
                  placeholder="e.g. Full brand usage + digital content"
                />
              </Field>
              <Field className="flex flex-col col-span-full">
                <label className={labelClass}>
                  Optional Add-ons (Comma Separated)
                </label>
                <textarea
                  value={optionalAddonsStr}
                  onChange={(e) => setOptionalAddonsStr(e.target.value)}
                  className={`${inputClass} min-h-[60px]`}
                  placeholder="e.g. VIP Hospitality, Social Media Campaign"
                />
              </Field>
              <Field className="flex flex-col col-span-full">
                <label className={labelClass}>
                  Included In Package (Comma Separated)
                </label>
                <textarea
                  value={includedPackageStr}
                  onChange={(e) => setIncludedPackageStr(e.target.value)}
                  className={`${inputClass} min-h-[60px]`}
                  placeholder="e.g. Shirt Branding, Dedicated Manager"
                />
              </Field>
            </div>
          </div>
        )}

        {/* Badges Settings */}
        <div className="pt-4 space-y-3">
          <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
            Tags & Badges
          </div>
          <Field>
            <FieldLabel className={labelClass}>Badges (Comma Separated)</FieldLabel>
            <input
              type="text"
              value={badgesStr}
              onChange={(e) => setBadgesStr(e.target.value)}
              className={inputClass}
              placeholder="e.g. premium, featured"
            />
          </Field>
        </div>

        {/* Custom Attributes Built Dynamically */}
        <div className="pt-4 space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
              Custom Attributes
            </div>
            <button
              type="button"
              onClick={addDetailEntry}
              className="text-[10px] font-bold text-dash-gold uppercase flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              <Plus className="size-3" /> Add Attribute
            </button>
          </div>

          <div className="space-y-3">
            {detailEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-2 bg-dash-bg p-3 rounded-lg border border-dash-border"
              >
                <div className="grid grid-cols-2 gap-2 flex-1">
                  <input
                    placeholder="Attribute Key"
                    className={inputClass}
                    value={entry.key}
                    onChange={(e) =>
                      updateDetailEntry(entry.id, "key", e.target.value)
                    }
                  />
                  <Select
                    value={entry.type}
                    onValueChange={(val) =>
                      updateDetailEntry(entry.id, "type", val as DetailType)
                    }
                  >
                    <SelectTrigger className={inputClass}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="string">Text</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                      <SelectItem value="array">List</SelectItem>
                      <SelectItem value="boolean">Yes/No</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="col-span-2">
                    {entry.type === "boolean" ? (
                      <Select
                        value={entry.value || "false"}
                        onValueChange={(val) =>
                          updateDetailEntry(entry.id, "value", val)
                        }
                      >
                        <SelectTrigger className={inputClass}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Yes</SelectItem>
                          <SelectItem value="false">No</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <input
                        placeholder={
                          entry.type === "array" ? "Item 1, Item 2..." : "Value"
                        }
                        className={inputClass}
                        value={entry.value}
                        onChange={(e) =>
                          updateDetailEntry(entry.id, "value", e.target.value)
                        }
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeDetailEntry(entry.id)}
                  className="text-dash-text-dim hover:text-red-400 p-2 shrink-0 transition-colors border border-transparent hover:bg-white/5 rounded-md"
                  title="Remove attribute"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-dash-text-muted mt-2">
            Set custom variables like location, club, or features. For List
            typings, separate values with commas.
          </p>
        </div>

        {/* Cover Image Upload (Icon) */}
        <div className="pt-4 space-y-4">
          <div className="text-[10px] font-bold text-dash-text-dim uppercase tracking-[0.2em]">
            Cover Image
          </div>
          <div
            className="border-2 border-dashed border-dash-border rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-dash-gold/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageChange}
            />
            {previewImage ? (
              <div className="relative size-32 rounded-lg overflow-hidden border border-dash-border">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-white text-xs font-semibold">
                    Change
                  </span>
                </div>
              </div>
            ) : (
              <>
                <div className="size-10 rounded-full bg-dash-bg flex items-center justify-center mb-3">
                  <UploadCloud className="size-5 text-dash-text-dim" />
                </div>
                <p className="text-sm font-medium text-dash-text">
                  Click to upload image
                </p>
                <p className="text-xs text-dash-text-muted mt-1">
                  Recommended 800x800px
                </p>
              </>
            )}
          </div>
        </div>

        {/* Status Toggle */}
        <div className="pt-4 flex items-center justify-between p-4 bg-dash-surface/50 border border-dash-border/50 rounded-lg">
          <div>
            <h4 className="text-xs font-bold text-dash-text mb-0.5">Visibility Status</h4>
            <p className="text-[10px] text-dash-text-dim">
              Visible to public across platform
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
