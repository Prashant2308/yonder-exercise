export function CountryCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden animate-pulse">
      {/* Flag Skeleton */}
      <div className="h-32 bg-gray-200" />
      
      {/* Content Skeleton */}
      <div className="p-4">
        {/* Country Name Skeleton */}
        <div className="h-6 bg-gray-200 rounded mb-3" />
        
        {/* Details Skeleton */}
        <div className="space-y-2">
          {/* Capital */}
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded flex-1" />
          </div>
          
          {/* Population */}
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-16" />
          </div>
          
          {/* Currency */}
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-20" />
          </div>
        </div>
        
        {/* Languages Skeleton */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex gap-1">
            <div className="h-6 bg-gray-200 rounded-full w-16" />
            <div className="h-6 bg-gray-200 rounded-full w-12" />
          </div>
        </div>
      </div>
    </div>
  );
}