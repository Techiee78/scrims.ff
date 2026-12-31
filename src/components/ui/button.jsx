import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "crystal-btn text-primary-foreground shadow hover:brightness-105",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "glass-soft border border-white/10 text-foreground shadow-sm hover:border-white/20 hover:bg-white/10",
        secondary:
          "glass-soft border border-white/10 text-secondary-foreground shadow-sm hover:bg-white/10",
        ghost:
          "glass-soft border border-white/5 text-foreground hover:border-white/15 hover:bg-white/[0.07]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        // 44px tall so every action clears the touch-target minimum.
        default: "h-11 px-4 py-2",
        sm: "h-11 rounded-md px-3 text-sm",
        lg: "h-12 rounded-md px-8",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }