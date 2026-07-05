import { Skeleton } from "@/components/ui/skeleton";

/**
 * Skeleton loader pour une carte article ou étude de cas.
 */
export function BlogCardSkeleton() {
  return (
    <div className="border border-gray-200 rounded-sm overflow-hidden">
      <Skeleton className="h-48 w-full rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  );
}

/**
 * Skeleton loader pour une carte témoignage.
 */
export function TestimonialCardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 md:p-8 space-y-4">
      <Skeleton className="h-8 w-8" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <div className="pt-4 border-t border-gray-100 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-48" />
      </div>
    </div>
  );
}
