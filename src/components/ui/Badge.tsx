import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "bestseller" | "new" | "sale" | "limited" | "active" | "upcoming" | "custom";
  className?: string;
}

const variantStyles: Record<string, string> = {
  bestseller: "badge-bestseller",
  new: "bg-brand-green text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full",
  sale: "bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full",
  limited: "bg-white text-brand-orange border border-brand-orange text-[10px] font-bold px-2 py-1 rounded-full",
  active: "status-active text-[10px] font-semibold px-2.5 py-1 rounded-full",
  upcoming: "bg-blue-50 text-blue-600 border border-blue-200 text-[10px] font-semibold px-2.5 py-1 rounded-full",
  custom: "",
};

export default function Badge({ children, variant = "custom", className }: BadgeProps) {
  return (
    <span className={cn(variantStyles[variant], className)}>
      {children}
    </span>
  );
}
