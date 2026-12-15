import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

const DialogRoot = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn("fixed inset-0 z-[9999] bg-black/50", className)}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Content
    ref={ref}
    className={cn("fixed left-1/2 top-1/2 z-[10000] -translate-x-1/2 -translate-y-1/2", className)}
    {...props}
  >
    {children}
  </DialogPrimitive.Content>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("font-onest text-body-20 text-color-12", className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("font-noto-sans text-body-sm-14 text-color-11", className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

type CompatibilityDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  onRequestClose?: () => boolean;
  labelledBy?: string;
  className?: string;
  style?: React.CSSProperties;
  overlayStyle?: React.CSSProperties;
  restoreFocusSelector?: string;
};

function Dialog({
  open,
  onOpenChange,
  children,
  onRequestClose,
  labelledBy,
  className,
  style,
  overlayStyle,
  restoreFocusSelector,
}: CompatibilityDialogProps) {
  return (
    <DialogRoot
      open={open}
      onOpenChange={(next) => {
        if (!next && onRequestClose && onRequestClose() === false) return;
        onOpenChange(next);
      }}
    >
      <DialogPortal>
        <DialogOverlay className={className} style={overlayStyle} />
        <DialogPrimitive.Content
          aria-labelledby={labelledBy}
          style={style}
          className="z-[10000]"
          onEscapeKeyDown={(event) => {
            if (onRequestClose && onRequestClose() === false) {
              event.preventDefault();
            }
          }}
          onPointerDownOutside={(event) => {
            if (onRequestClose && onRequestClose() === false) {
              event.preventDefault();
            }
          }}
          onCloseAutoFocus={(event) => {
            if (!restoreFocusSelector) return;
            const target = document.querySelector<HTMLElement>(restoreFocusSelector);
            if (target) {
              event.preventDefault();
              target.focus();
            }
          }}
        >
          <DialogTitle className="sr-only">Dialog</DialogTitle>
          {children}
        </DialogPrimitive.Content>
      </DialogPortal>
    </DialogRoot>
  );
}

export {
  Dialog,
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogClose,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
};
