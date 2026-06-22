"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Field, FieldError } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useProgramMutations } from "@/hooks/use-programs-admin";
import { Switch } from "@/components/ui/switch";
import { useEffect } from "react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug is required"),
  status: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

interface CategoryFormSheetProps {
  type: "category" | "subcategory";
  mode: "create" | "edit";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData?: any;
  parentId?: number; // categoryId if type is subcategory
  onClose: () => void;
}

export default function CategoryFormSheet({
  type,
  mode,
  initialData,
  parentId,
  onClose,
}: CategoryFormSheetProps) {
  const {
    createCategory,
    updateCategory,
    createSubcategory,
    updateSubcategory,
  } = useProgramMutations();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, dirtyFields },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialData?.name || "",
      slug: initialData?.slug || "",
      status: initialData?.status ?? true,
    },
  });

  const watchName = watch("name");

  useEffect(() => {
    if (mode === "create" && watchName && !dirtyFields.slug) {
      const generatedSlug = watchName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setValue("slug", generatedSlug, { shouldValidate: true });
    }
  }, [watchName, mode, dirtyFields.slug, setValue]);

  const onSubmit = (data: FormValues) => {
    if (type === "category") {
      if (mode === "create") {
        createCategory.mutate(data, { onSuccess: onClose });
      } else {
        updateCategory.mutate(
          { id: initialData.id, payload: data },
          { onSuccess: onClose },
        );
      }
    } else {
      if (!parentId) {
        console.error("Parent ID is required for subcategory");
        return;
      }
      const payload = { ...data, program_category_id: parentId };
      if (mode === "create") {
        createSubcategory.mutate(payload, { onSuccess: onClose });
      } else {
        updateSubcategory.mutate(
          { id: initialData.id, payload: data },
          { onSuccess: onClose },
        );
      }
    }
  };

  const isPending =
    createCategory.isPending ||
    updateCategory.isPending ||
    createSubcategory.isPending ||
    updateSubcategory.isPending;

  const inputClass =
    "bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus:border-dash-gold outline-none w-full px-3 py-2 rounded-md border text-sm";
  const labelClass =
    "text-dash-text text-opacity-80 text-[11px] font-bold uppercase tracking-wider mb-1 block";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-6">
      <div className="space-y-4">
        <Field className="flex flex-col">
          <label className={labelClass}>Name</label>
          <input
            type="text"
            {...register("name")}
            className={inputClass}
            placeholder={`${type === "category" ? "Category" : "Subcategory"} Name`}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </Field>

        <Field className="flex flex-col">
          <label className={labelClass}>Slug</label>
          <input type="text" {...register("slug")} className={inputClass} />
          {errors.slug && <FieldError>{errors.slug.message}</FieldError>}
        </Field>

        <div className="flex items-center justify-between p-3 bg-dash-surface rounded-lg border border-dash-border mt-2">
          <div>
            <p className="text-sm font-medium text-dash-text">Status</p>
            <p className="text-[10px] text-dash-text-dim uppercase tracking-wider">
              Active on site
            </p>
          </div>
          <Switch
            checked={watch("status")}
            onCheckedChange={(val) => setValue("status", val)}
            className="data-[state=checked]:bg-dash-gold"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-dash-border">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="border-dash-border text-dash-text hover:bg-dash-surface"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isPending}
          className="bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-semibold min-w-[100px]"
        >
          {isPending ? <Loader2 className="size-4 animate-spin" /> : "Save"}
        </Button>
      </div>
    </form>
  );
}
