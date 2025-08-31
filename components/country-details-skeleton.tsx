export function CountryDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Skeleton */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-px bg-gray-300" />
            <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
          {/* Hero Section Skeleton */}
          <div className="h-64 sm:h-80 bg-gray-200 relative">
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="h-8 bg-gray-300 rounded mb-2 w-1/2" />
              <div className="h-5 bg-gray-300 rounded w-2/3" />
              <div className="flex items-center gap-4 mt-2">
                <div className="h-6 bg-gray-300 rounded-full w-20" />
                <div className="h-6 bg-gray-300 rounded-full w-24" />
              </div>
            </div>
          </div>

          {/* Content Grid Skeleton */}
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Basic Information Skeleton */}
              <div className="space-y-6">
                <div className="h-7 bg-gray-200 rounded w-1/3 mb-4" />
                
                <div className="space-y-4">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="h-5 w-5 bg-gray-200 rounded mt-0.5" />
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-20 mb-1" />
                        <div className="h-4 bg-gray-200 rounded w-32" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cultural & Economic Information Skeleton */}
              <div className="space-y-6">
                <div className="h-7 bg-gray-200 rounded w-1/2 mb-4" />
                
                <div className="space-y-4">
                  {/* Languages Skeleton */}
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 bg-gray-200 rounded mt-0.5" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-20 mb-2" />
                      <div className="flex flex-wrap gap-2">
                        <div className="h-6 bg-gray-200 rounded-full w-16" />
                        <div className="h-6 bg-gray-200 rounded-full w-20" />
                        <div className="h-6 bg-gray-200 rounded-full w-14" />
                      </div>
                    </div>
                  </div>

                  {/* Currencies Skeleton */}
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 bg-gray-200 rounded mt-0.5" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-20 mb-2" />
                      <div className="bg-gray-100 rounded-lg p-3">
                        <div className="h-4 bg-gray-200 rounded w-24 mb-1" />
                        <div className="h-3 bg-gray-200 rounded w-16" />
                      </div>
                    </div>
                  </div>

                  {/* Timezones Skeleton */}
                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 bg-gray-200 rounded mt-0.5" />
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-20 mb-2" />
                      <div className="flex flex-wrap gap-2">
                        <div className="h-6 bg-gray-200 rounded-full w-20" />
                        <div className="h-6 bg-gray-200 rounded-full w-24" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Maps Section Skeleton */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="h-7 bg-gray-200 rounded w-20 mb-4" />
              <div className="flex flex-wrap gap-4">
                <div className="h-10 bg-gray-200 rounded w-40" />
                <div className="h-10 bg-gray-200 rounded w-44" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}