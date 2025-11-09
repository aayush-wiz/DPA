// components/Dropdown.tsx
"use client";

import { ReactNode, useEffect, useMemo, useRef, useState, useId } from "react";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string; disabled?: boolean };
type Variant = "default" | "outline" | "ghost" | "filled" | "underline";
type Size = "sm" | "md" | "lg";

interface DropdownProps {
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  searchable?: boolean;
  className?: string;
  leftIcon?: ReactNode;
  id?: string;
  ariaLabel?: string;
  helpText?: string; // optional helper text (or error text)
  invalid?: boolean; // visual invalid state only; no aria-invalid on button
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  variant = "default",
  size = "md",
  disabled = false,
  loading = false,
  searchable = false,
  className,
  leftIcon,
  id,
  ariaLabel,
  helpText,
  invalid = false,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const reactId = useId(); // SSR-safe, pure
  const baseId = id ?? `dropdown-${reactId}`;
  const listboxId = `${baseId}-listbox`;
  const labelId = label ? `${baseId}-label` : undefined;
  const helpId = helpText ? `${baseId}-help` : undefined;

  const selected = options.find((opt) => opt.value === value);

  const filteredOptions = useMemo(() => {
    if (!searchable || !search.trim()) return options;
    const q = search.toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, searchable, search]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  const baseClasses =
    "w-full flex items-center justify-between transition-all rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ring-offset-white dark:ring-offset-gray-900";

  const variants: Record<Variant, string> = {
    default:
      "border bg-white text-gray-900 border-gray-300 hover:border-gray-400 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700 dark:hover:border-gray-600",
    outline:
      "border-2 bg-transparent text-gray-900 border-gray-400 hover:border-gray-500 dark:text-gray-100 dark:border-gray-600 dark:hover:border-gray-500",
    ghost:
      "border border-transparent bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-100",
    filled:
      "border border-transparent bg-gray-200 hover:bg-gray-300 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100",
    underline:
      "rounded-none border-0 border-b-2 bg-transparent text-gray-900 border-gray-400 hover:border-gray-600 focus-visible:ring-0 dark:text-gray-100 dark:border-gray-600 dark:hover:border-gray-400",
  };

  const sizes: Record<Size, { trigger: string; icon: string; option: string }> =
    {
      sm: {
        trigger: "px-3 py-1.5 text-sm",
        icon: "h-4 w-4",
        option: "px-3 py-2 text-sm",
      },
      md: {
        trigger: "px-4 py-2.5 text-[15px]",
        icon: "h-4 w-4",
        option: "px-4 py-2.5 text-[15px]",
      },
      lg: {
        trigger: "px-5 py-3.5 text-base",
        icon: "h-5 w-5",
        option: "px-5 py-3 text-base",
      },
    };

  const openList = () => {
    setIsOpen(true);
    // next tick
    setTimeout(() => {
      if (searchable) inputRef.current?.focus();
      const idx = filteredOptions.findIndex((o) => o.value === value);
      setActiveIndex(
        idx >= 0 ? idx : filteredOptions.findIndex((o) => !o.disabled) ?? -1
      );
    }, 0);
  };

  const closeList = () => {
    setIsOpen(false);
    setSearch("");
    setActiveIndex(-1);
  };

  const commit = (opt: Option) => {
    if (opt.disabled) return;
    onChange?.(opt.value);
    closeList();
    triggerRef.current?.focus();
  };

  const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!isOpen) openList();
    }
  };

  const onListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      let i = activeIndex;
      do i = Math.min(i + 1, filteredOptions.length - 1);
      while (filteredOptions[i]?.disabled && i < filteredOptions.length - 1);
      setActiveIndex(i);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      let i = activeIndex;
      do i = Math.max(i - 1, 0);
      while (filteredOptions[i]?.disabled && i > 0);
      setActiveIndex(i);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(filteredOptions.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const opt = filteredOptions[activeIndex];
      if (opt && !opt.disabled) commit(opt);
    }
  };

  const invalidStyles =
    invalid && variant !== "underline"
      ? "border-red-500 focus-visible:ring-red-500"
      : invalid && variant === "underline"
      ? "border-b-red-500"
      : "";

  return (
    <div className={cn("relative", className)}>
      {label && (
        <label
          id={labelId}
          htmlFor={baseId}
          className={cn(
            "mb-1.5 block text-sm font-medium",
            disabled
              ? "text-gray-400 dark:text-gray-500"
              : "text-gray-700 dark:text-gray-300"
          )}
        >
          {label}
        </label>
      )}

      <button
        id={baseId}
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-describedby={helpId}
        // no aria-invalid on a button
        disabled={disabled || loading}
        onClick={() => (isOpen ? closeList() : openList())}
        onKeyDown={onTriggerKeyDown}
        data-invalid={invalid || undefined}
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size].trigger,
          "pr-10",
          disabled && "opacity-60 cursor-not-allowed",
          loading && "cursor-wait",
          invalidStyles
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {leftIcon}
          <span
            className={cn(
              "truncate",
              !selected && "text-gray-500 dark:text-gray-400"
            )}
          >
            {selected?.label || placeholder}
          </span>
        </span>

        {loading ? (
          <Loader2
            className={cn("absolute right-3 animate-spin", sizes[size].icon)}
          />
        ) : (
          <ChevronDown
            className={cn(
              "absolute right-3 transition-transform duration-200",
              sizes[size].icon,
              isOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        )}
      </button>

      {helpText && (
        <p
          id={helpId}
          className={cn(
            "mt-1.5 text-xs",
            invalid
              ? "text-red-600 dark:text-red-400"
              : "text-gray-500 dark:text-gray-400"
          )}
        >
          {helpText}
        </p>
      )}

      {isOpen && (
        <>
          <div
            role="listbox"
            id={listboxId}
            tabIndex={-1}
            onKeyDown={onListKeyDown}
            ref={listRef}
            className={cn(
              "absolute z-50 mt-2 w-full overflow-hidden rounded-lg border bg-white shadow-lg outline-none",
              "border-gray-200 dark:border-gray-700 dark:bg-gray-900",
              "origin-top scale-95 opacity-0 animate-[dropdown-in_120ms_ease-out_forwards]"
            )}
          >
            {searchable && (
              <div className="border-b border-gray-200 dark:border-gray-700">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-gray-400 text-gray-900 dark:text-gray-100"
                  aria-label={ariaLabel || "Search options"}
                />
              </div>
            )}

            <div className="max-h-64 overflow-y-auto py-1">
              {filteredOptions.length === 0 ? (
                <div className="px-4 py-3 text-center text-sm text-gray-500 dark:text-gray-400">
                  No options found
                </div>
              ) : (
                filteredOptions.map((option, idx) => {
                  const isSelected = option.value === value;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={option.value}
                      role="option"
                      aria-selected={isSelected}
                      data-index={idx}
                      disabled={option.disabled}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => commit(option)}
                      className={cn(
                        "group flex w-full items-center justify-between text-left transition-colors",
                        sizes[size].option,
                        option.disabled
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer",
                        isSelected
                          ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                          : isActive
                          ? "bg-gray-100 dark:bg-gray-800"
                          : "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800"
                      )}
                    >
                      <span className="truncate">{option.label}</span>
                      {isSelected && <Check className={sizes[size].icon} />}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
        </>
      )}

      <style jsx>{`
        @keyframes dropdown-in {
          from {
            opacity: 0;
            transform: translateY(-4px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
