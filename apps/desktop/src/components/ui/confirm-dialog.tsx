import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  dontShowAgainLabel,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  /** When set, renders a "don't show again" toggle; its checked state is passed
   *  to `onConfirm` so the caller can persist the preference. */
  dontShowAgainLabel?: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: (dontShowAgain: boolean) => void;
}) {
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const toggleId = useId();
  // Reset the toggle each time the dialog opens so a prior tick never leaks
  // into the next confirmation.
  useEffect(() => {
    if (open) setDontShowAgain(false);
  }, [open]);

  return (
    <DialogPrimitive.Root onOpenChange={onOpenChange} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-[90] bg-foreground/25 backdrop-blur-[2px] data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Popup className="fixed top-[25%] left-1/2 z-[100] w-[420px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-border bg-popover p-5 shadow-2xl outline-none">
          <DialogPrimitive.Title className="text-base font-semibold text-foreground">
            {title}
          </DialogPrimitive.Title>
          {description ? (
            <DialogPrimitive.Description className="mt-2 text-sm text-muted-foreground">
              {description}
            </DialogPrimitive.Description>
          ) : null}
          {dontShowAgainLabel ? (
            <label
              className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
              htmlFor={toggleId}
            >
              <Switch
                checked={dontShowAgain}
                id={toggleId}
                onCheckedChange={setDontShowAgain}
              />
              {dontShowAgainLabel}
            </label>
          ) : null}
          <div className="mt-4 flex items-center justify-end gap-2">
            <Button
              onClick={() => onOpenChange(false)}
              size="sm"
              type="button"
              variant="ghost"
            >
              {cancelLabel}
            </Button>
            <Button
              onClick={() => onConfirm(dontShowAgain)}
              size="sm"
              type="button"
              variant={destructive ? "destructive" : "default"}
            >
              {confirmLabel}
            </Button>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
