"use client";

import { type ReactNode } from "react";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ChevronLeft, X } from "lucide-react";
import { useMobile } from "@/hooks/use-mobile";

export function BaseListSheet({
  isOpen,
  onClose,
  headerLines,
  children,
  headerExtra,
  footerAction,
  sheetClassName,
}: Readonly<{
  isOpen: boolean;
  onClose: () => void;
  headerLines?: string[];
  children?: ReactNode;
  headerExtra?: ReactNode;
  footerAction?: ReactNode;
  sheetClassName?: string;
}>) {
  const deviceIsMobile = useMobile();

  const header = (
    <div className="flex items-center justify-between p-4 border-b border-dash-border shrink-0">
      <Button
        aria-label="Back"
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="h-8 w-8 text-dash-text-muted hover:text-dash-text hover:bg-dash-surface"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <div className="text-center">
        {headerLines?.map((line, i) => (
          <div
            key={i}
            className={`leading-tight ${
              i === 0
                ? "text-sm text-dash-text-muted"
                : "text-base font-semibold text-dash-gold"
            }`}
          >
            {line}
          </div>
        ))}
      </div>

      <Button
        aria-label="Close"
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="h-8 w-8 text-dash-text-muted hover:text-dash-text hover:bg-dash-surface"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );

  const content = (
    <div className="flex flex-col h-full bg-dash-bg overflow-hidden">
      {header}
      {headerExtra}
      <div className="flex-1 overflow-y-auto custom-scrollbar">{children}</div>
      {(footerAction !== undefined) && (
        <div className="shrink-0 p-4 border-t border-dash-border bg-dash-surface">
          {footerAction ?? (
            <Button className="w-full" variant="outline" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      )}
    </div>
  );

  if (deviceIsMobile) {
    return (
      <Drawer
        open={isOpen}
        onOpenChange={(open) => { if (!open) onClose(); }}
      >
        <DrawerContent
          className="h-[90vh] mt-0 p-0 bg-dash-bg border-t border-dash-border"
          forceMount
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          {content}
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => { if (!open) onClose(); }}
    >
      <SheetContent
        side="right"
        className={`w-full sm:max-w-md p-0 bg-dash-bg border-l border-dash-border ${sheetClassName ?? ""}`}
        forceMount
        onOpenAutoFocus={(e) => e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        {content}
      </SheetContent>
    </Sheet>
  );
}
