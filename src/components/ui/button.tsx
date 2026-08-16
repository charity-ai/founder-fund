/** Style anchor — Capital Ledger: this primitive stays visually neutral so the editorial page owns the visual language. */
import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "ghost" | "outline";
  size?: "default" | "sm" | "lg";
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className = "", variant: _variant, size: _size, type = "button", ...props },
  ref,
) {
  return <button ref={ref} type={type} className={className} {...props} />;
});

export { Button };
