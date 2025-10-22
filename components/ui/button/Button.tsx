import { cn } from "@/utils/hooks";
import React, { forwardRef, MouseEventHandler } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  type?: "submit" | "button" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, className, type = "button", disabled, onClick, ...props },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(`rounded-lg p-2`, className)}
        type={type}
        disabled={disabled}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
