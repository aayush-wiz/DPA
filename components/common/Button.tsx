// components/Button.tsx
import React, {
  ReactNode,
  ButtonHTMLAttributes,
  forwardRef,
  memo,
} from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
type Size = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  loadingLabel?: string;
}

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors select-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 " +
  "focus-visible:ring-offset-2 ring-offset-white dark:ring-offset-gray-900 " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-600/70",
  secondary:
    "bg-gray-700 text-white hover:bg-gray-800 active:bg-gray-900 disabled:bg-gray-700/70",
  outline:
    "border-2 border-gray-300 bg-white text-gray-800 hover:bg-gray-50 active:bg-gray-100 " +
    "dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800",
  ghost:
    "bg-transparent text-gray-800 hover:bg-gray-100 active:bg-gray-200 " +
    "dark:text-gray-100 dark:hover:bg-gray-800 dark:active:bg-gray-700",
  destructive:
    "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 disabled:bg-red-600/70",
};

const sizes: Record<
  Size,
  { root: string; iconBox: string; text: string; icon: string }
> = {
  sm: {
    root: "h-8 px-3 text-sm",
    iconBox: "h-4 w-4",
    text: "leading-none",
    icon: "h-4 w-4",
  },
  md: {
    root: "h-10 px-4 text-[15px]",
    iconBox: "h-5 w-5",
    text: "leading-none",
    icon: "h-5 w-5",
  },
  lg: {
    root: "h-12 px-5 text-base",
    iconBox: "h-5 w-5",
    text: "leading-none",
    icon: "h-5 w-5",
  },
  icon: {
    root: "h-10 w-10 p-0",
    iconBox: "h-5 w-5",
    text: "sr-only",
    icon: "h-5 w-5",
  },
};

// Tiny spinner that doesn’t trigger “manual memoization” warnings
const Spinner = memo(function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("animate-spin", className)}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V2C6.477 2 2 6.477 2 12h2z"
      />
    </svg>
  );
});

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    className,
    disabled,
    loadingLabel = "Loading…",
    type,
    ...props
  },
  ref
) {
  // Gentle dev hint for icon-only buttons
  if (
    process.env.NODE_ENV !== "production" &&
    size === "icon" &&
    !children &&
    !("aria-label" in props) &&
    !("aria-labelledby" in props)
  ) {
    console.warn(
      "Icon-only <Button> should have aria-label or aria-labelledby for accessibility."
    );
  }

  const showLeft = !loading && !!leftIcon;
  const showRight = !loading && !!rightIcon;

  return (
    <button
      ref={ref}
      type={type ?? "button"}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size].root,
        loading && "cursor-wait",
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {/* left slot (fixed size to prevent layout shift) */}
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center",
          sizes[size].iconBox,
          size !== "icon" && !loading && !leftIcon && "w-0 h-0 overflow-hidden"
        )}
      >
        {loading ? (
          <Spinner className={sizes[size].icon} />
        ) : showLeft ? (
          <span className={sizes[size].icon}>{leftIcon}</span>
        ) : null}
      </span>

      {/* label */}
      {children ? (
        <span className={cn("truncate", sizes[size].text)}>{children}</span>
      ) : (
        <span className={sizes[size].text} />
      )}

      {/* right slot */}
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center",
          sizes[size].iconBox,
          size !== "icon" && !loading && !rightIcon && "w-0 h-0 overflow-hidden"
        )}
      >
        {!loading && showRight ? (
          <span className={sizes[size].icon}>{rightIcon}</span>
        ) : null}
      </span>

      {/* SR-only live message while loading */}
      {loading && (
        <span className="sr-only" aria-live="polite">
          {loadingLabel}
        </span>
      )}
    </button>
  );
});

export default Button;
