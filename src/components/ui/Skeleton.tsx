import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton rounded-lg", className)} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-2 min-w-[140px]">
      <Skeleton className="w-full aspect-square rounded-xl" />
      <Skeleton className="h-3.5 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
      <Skeleton className="h-8 w-full rounded-lg" />
    </div>
  );
}

export function BannerSkeleton() {
  return <Skeleton className="w-full aspect-[3/2] rounded-2xl" />;
}

export function PromotionCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-brand-border">
      <Skeleton className="w-full h-36" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}
