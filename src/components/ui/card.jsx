import * as React from "react"

import { cn } from "@/lib/utils"
import LiquidGlassSurface from "@/components/ui/LiquidGlassSurface"

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("liquid-glass-card relative isolate rounded-2xl border border-white/10 text-card-foreground shadow-sm", className)}
    {...props}
  >
    <LiquidGlassSurface
      aria-hidden="true"
      variant="soft"
      className="pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{ display: "block", position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <span aria-hidden="true" />
    </LiquidGlassSurface>
    {props.children}
  </div>
))
Card.displayName = "Card"

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-2 p-5 md:p-6", className)}
    {...props} />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props} />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props} />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-5 pb-5 md:px-6 md:pb-6", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center px-5 pb-5 md:px-6 md:pb-6", className)}
    {...props} />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
