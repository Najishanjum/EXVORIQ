import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "dark" | "outlineLight" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  external?: boolean;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#171716] text-[#F3F0E9] border border-[#171716] hover:bg-[#252522] hover:border-[#252522]",
  secondary:
    "bg-transparent text-[#171716] border border-[#171716]/30 hover:border-[#171716] hover:bg-[#171716]/[0.04]",
  dark:
    "bg-[#F3F0E9] text-[#171716] border border-[#F3F0E9] hover:bg-[#B5A184] hover:border-[#B5A184]",
  outlineLight:
    "bg-transparent text-[#F3F0E9] border border-[#F3F0E9]/35 hover:border-[#B5A184] hover:text-[#B5A184]",
  ghost:
    "bg-transparent text-[#171716] border border-transparent hover:text-[#B5A184] px-0",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-xs",
  md: "px-6 py-3.5 text-xs",
  lg: "px-8 py-4 text-xs",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    showArrow = true,
    className,
    children,
  } = props;

  const baseClasses = cn(
    "group inline-flex items-center justify-center gap-3 font-tech font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
    variantStyles[variant],
    variant === "ghost" ? "py-1.5 text-xs" : sizeStyles[size],
    className
  );

  const arrow = showArrow ? (
    <ArrowUpRight
      className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      strokeWidth={1.5}
      aria-hidden="true"
    />
  ) : null;

  if (typeof props.href === "string") {
    const { href, onClick, external } = props;
    if (external) {
      return (
        <a
          href={href}
          onClick={onClick}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          <span>{children}</span>
          {arrow}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        <span>{children}</span>
        {arrow}
      </Link>
    );
  }

  const {
    type = "button",
    disabled,
    onClick,
    "aria-label": ariaLabel,
  } = props;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      <span>{children}</span>
      {arrow}
    </button>
  );
}
