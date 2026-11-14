import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A26A]/60 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#F7F5F0] text-[#09090B] hover:bg-white shadow-[0_1px_20px_rgba(247,245,240,0.12)]",
        gold:
          "bg-[#C8A26A] text-[#09090B] hover:bg-[#D4B27E] shadow-[0_1px_24px_rgba(200,162,106,0.25)]",
        outline:
          "border border-white/15 bg-white/[0.03] text-[#F7F5F0] hover:bg-white/[0.08] hover:border-white/25 backdrop-blur-md",
        ghost:
          "text-[#A1A1AA] hover:text-[#F7F5F0] hover:bg-white/[0.05]",
      },
      size: {
        sm: "h-8 px-3.5 text-xs",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-sm tracking-wide",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
