import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-1 font-[var(--font-accent)] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[rgba(201,168,76,0.36)] bg-[color:color-mix(in_oklab,var(--color-clay)_15%,white)] text-[var(--color-surface)]",
        outline:
          "border-[var(--color-border)] bg-transparent text-[var(--color-muted)]",
        subtle:
          "border-[#1A237E] bg-[#E8EAF6] text-[#1A237E]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
