"use client";

import { useState } from "react";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, User, MessageSquare, Send } from "lucide-react";

interface ContactSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactSheet({ isOpen, onClose }: ContactSheetProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Reset form and close
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
    onClose();
  };

  return (
    <BaseListSheet
      isOpen={isOpen}
      onClose={onClose}
      headerLines={["Contact", "George Adeola"]}
      //   headerExtra={
      //     <div className="px-4 py-3 bg-brand-green-main border-b border-lp-border-strong">
      //       <p className="text-lp-text-subtle text-[13px] text-center">
      //         Send a message directly to our CEO & Founder
      //       </p>
      //     </div>
      //   }
      footerAction={
        <button
          onClick={handleSubmit}
          disabled={
            isSubmitting ||
            !formData.name ||
            !formData.email ||
            !formData.message
          }
          className="w-full btn-primary"
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              {/* <Send className="size-4 mr-2" /> */}
              Send Message
            </>
          )}
        </button>
      }
    >
      <form className="p-4 space-y-5" onSubmit={handleSubmit}>
        {/* Name */}
        <div className="space-y-2">
          <Label
            htmlFor="name"
            className="text-lp-text-muted text-[13px] flex items-center gap-2"
          >
            <User className="size-3.5" />
            Full Name
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-lp-bg-alt border-lp-border-strong text-lp-text-heading placeholder:text-lp-text-subtle focus:border-brand-gold-main"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-lp-text-muted text-[13px] flex items-center gap-2"
          >
            <Mail className="size-3.5" />
            Email Address
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-lp-bg-alt border-lp-border-strong text-lp-text-heading placeholder:text-lp-text-subtle focus:border-brand-gold-main"
          />
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <Label
            htmlFor="subject"
            className="text-lp-text-muted text-[13px] flex items-center gap-2"
          >
            <MessageSquare className="size-3.5" />
            Subject
          </Label>
          <Input
            id="subject"
            name="subject"
            type="text"
            placeholder="What is this regarding?"
            value={formData.subject}
            onChange={handleChange}
            className="bg-lp-bg-alt border-lp-border-strong text-lp-text-heading placeholder:text-lp-text-subtle focus:border-brand-gold-main"
          />
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="message" className="text-lp-text-muted text-[13px]">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="bg-lp-bg-alt border-lp-border-strong text-lp-text-heading placeholder:text-lp-text-subtle focus:border-brand-gold-main resize-none"
          />
        </div>

        {/* Contact Info */}
        <div className="pt-4 border-t border-lp-border-strong">
          <p className="text-lp-text-subtle text-[12px] mb-3">
            Or reach out directly via:
          </p>
          <div className="space-y-2">
            <a
              href="mailto:ceo@golafly.com"
              className="flex items-center gap-2 text-brand-gold-main text-[13px] hover:underline"
            >
              <Mail className="size-3.5" />
              ceo@golafly.com
            </a>
          </div>
        </div>
      </form>
    </BaseListSheet>
  );
}
