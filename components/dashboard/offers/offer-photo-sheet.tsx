"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { UploadCloud, Loader2, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { OffersService, type Offer } from "@/services/offers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-utils";

interface OfferPhotoSheetProps {
  offer: Offer | null;
  onClose: () => void;
}

export default function OfferPhotoSheet({ offer, onClose }: OfferPhotoSheetProps) {
  const queryClient = useQueryClient();
  const [iconPreview, setIconPreview] = useState<string | null>(offer?.icon_image || null);
  const [heroPreview, setHeroPreview] = useState<string | null>(offer?.hero_image || null);
  
  const iconInputRef = useRef<HTMLInputElement>(null);
  const heroInputRef = useRef<HTMLInputElement>(null);

  const [activeUploadType, setActiveUploadType] = useState<"icon" | "hero" | null>(null);

  const uploadMutation = useMutation({
    mutationFn: async ({ file, type }: { file: File; type: "icon" | "hero" }) => {
      if (!offer) return;
      
      const formData = new FormData();
      formData.append("image", file);
      formData.append("type", type);
      
      return await OffersService.uploadOfferImage(offer.id, formData);
    },
    onSuccess: (res, variables) => {
      if (!res) return;
      toast.success(`${variables.type === "icon" ? "Icon" : "Hero"} image uploaded successfully`);
      queryClient.invalidateQueries({ queryKey: ["offers"] });
      
      if (variables.type === "icon") {
        setIconPreview(res.data.url);
      } else {
        setHeroPreview(res.data.url);
      }
      setActiveUploadType(null);
    },
    onError: (err: any) => {
      toast.error(getErrorMessage(err, "Upload failed"));
      setActiveUploadType(null);
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "icon" | "hero") => {
    const file = e.target.files?.[0];
    if (file) {
      setActiveUploadType(type);
      uploadMutation.mutate({ file, type });
    }
  };

  if (!offer) return null;

  return (
    <div className="flex flex-col h-full bg-dash-bg">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar space-y-8">
        
        {/* Intro */}
        <div>
          <h3 className="text-lg font-semibold text-dash-text mb-1">Photo Management</h3>
          <p className="text-sm text-dash-text-dim">Update the visual assets for <span className="text-dash-gold font-medium">{offer.title}</span></p>
        </div>

        {/* Icon Upload Section */}
        <div className="bg-dash-surface rounded-2xl border border-dash-border p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-dash-text uppercase tracking-wider">Offer Icon</h4>
              <p className="text-xs text-dash-text-dim mt-0.5">Used in lists and small cards (Square, min 400x400)</p>
            </div>
            {offer.icon_image && <CheckCircle2 className="size-4 text-dash-green" />}
          </div>

          <div 
            className={`relative group aspect-square max-w-[200px] mx-auto rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden
              ${activeUploadType === "icon" ? "border-dash-gold bg-dash-gold/5" : "border-dash-border hover:border-dash-gold/50 bg-dash-bg/50"}
            `}
            onClick={() => !uploadMutation.isPending && iconInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={iconInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={(e) => handleFileChange(e, "icon")}
              disabled={uploadMutation.isPending}
            />
            
            {iconPreview ? (
              <>
                <img src={iconPreview} alt="Icon Preview" className="size-full object-cover" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex flex-col items-center gap-2">
                    <UploadCloud className="size-6 text-white" />
                    <span className="text-white text-[10px] font-bold uppercase tracking-widest">Change Icon</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-2 text-dash-text-dim">
                <UploadCloud className="size-8" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-center">Upload Icon</span>
              </div>
            )}

            {activeUploadType === "icon" && uploadMutation.isPending && (
              <div className="absolute inset-0 bg-dash-bg/80 flex items-center justify-center">
                <Loader2 className="size-8 text-dash-gold animate-spin" />
              </div>
            )}
          </div>
        </div>

        {/* Hero Upload Section */}
        <div className="bg-dash-surface rounded-2xl border border-dash-border p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-dash-text uppercase tracking-wider">Hero Banner</h4>
              <p className="text-xs text-dash-text-dim mt-0.5">High-quality banner for the offer page (Landscape, min 1920x1080)</p>
            </div>
            {offer.hero_image && <CheckCircle2 className="size-4 text-dash-green" />}
          </div>

          <div 
            className={`relative group aspect-video w-full rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden
              ${activeUploadType === "hero" ? "border-dash-gold bg-dash-gold/5" : "border-dash-border hover:border-dash-gold/50 bg-dash-bg/50"}
            `}
            onClick={() => !uploadMutation.isPending && heroInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={heroInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={(e) => handleFileChange(e, "hero")}
              disabled={uploadMutation.isPending}
            />
            
            {heroPreview ? (
              <>
                <img src={heroPreview} alt="Hero Preview" className="size-full object-cover" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex flex-col items-center gap-2">
                    <UploadCloud className="size-8 text-white" />
                    <span className="text-white text-[11px] font-bold uppercase tracking-widest">Change Banner Image</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-2 text-dash-text-dim">
                <ImageIcon className="size-10" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-center">Upload Hero Image</span>
              </div>
            )}

            {activeUploadType === "hero" && uploadMutation.isPending && (
              <div className="absolute inset-0 bg-dash-bg/80 flex items-center justify-center">
                <Loader2 className="size-8 text-dash-gold animate-spin" />
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Footer sticky pinned */}
      <div className="p-4 md:p-6 border-t border-dash-border bg-dash-bg flex items-center justify-end gap-3 sticky bottom-0 z-10">
        <Button
          type="button"
          onClick={onClose}
          className="bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-semibold gap-2 min-w-[120px]"
        >
          Done
        </Button>
      </div>
    </div>
  );
}
