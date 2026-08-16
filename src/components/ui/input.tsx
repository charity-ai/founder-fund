/** Style anchor — Capital Ledger: clean input primitive for research-led filtering. */
import { forwardRef, type InputHTMLAttributes } from "react";

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className = "", ...props },
  ref,
) {
  return <input ref={ref} className={className} {...props} />;
});

export { Input };
