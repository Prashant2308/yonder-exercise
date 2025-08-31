'use client';

import { Suspense, useDeferredValue, useTransition } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { SearchBar } from '@/components/search-bar';
import { CountryCard } from '@/components/country-card';
import { CountryCardSkeleton } from '@/components/country-card-skeleton';
import { Pagination } from '@/components/pagination';
import { SortControls } from '@/components/sort-controls';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Country {
  name: string;
  officialName: string;
  cca2: string;
  cca3: string;
  region: string;
  subregion?: string;
  capital?: string;
  population: number;
  languages: string[];
  flag?: string;
  currencies?: { [key: string]: { name: string; symbol: string } };
}

interface SearchResponse {
  countries: Country[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  
  const query = searchParams.get('q') || '';
  const continent = searchParams.get('continent') || 'all';
  const page = parseInt(searchParams.get('page') || '1');
  const sortBy = searchParams.get('sortBy') || 'name';
  const sortOrder = searchParams.get('sortOrder') || 'asc';
  
  const deferredQuery = useDeferredValue(query);
  const deferredContinent = useDeferredValue(continent);
  const deferredPage = useDeferredValue(page);
  const deferredSortBy = useDeferredValue(sortBy);
  const deferredSortOrder = useDeferredValue(sortOrder);

  const { data, isLoading, error } = useQuery<SearchResponse>({
    queryKey: ['countries', deferredQuery, deferredContinent, deferredPage, deferredSortBy, deferredSortOrder],
    queryFn: async () => {
      const params = new URLSearchParams({
        q: deferredQuery,
        continent: deferredContinent,
        page: deferredPage.toString(),
        limit: '12',
        sortBy: deferredSortBy,
        sortOrder: deferredSortOrder
      });
      
      const response = await fetch(`/api/countries/search?${params}`);
      if (!response.ok) throw new Error('Failed to fetch countries');
      return response.json();
    },
    staleTime: 30000, // 30 seconds
  });

  const handleSortChange = (newSortBy: string, newSortOrder: string) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('sortBy', newSortBy);
      params.set('sortOrder', newSortOrder);
      params.set('page', '1'); // Reset to first page when sorting
      router.push(`/search?${params}`);
    });
  };

  const handlePageChange = (newPage: number) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('page', newPage.toString());
      router.push(`/search?${params}`);
    });
  };

  const isSearching = isPending || isLoading;
  const countries = data?.countries || [];
  const pagination = data?.pagination;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Country Search</h1>
            <div></div>
          </div>
          
          <SearchBar 
            compact 
            initialQuery={query} 
            initialContinent={continent}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="mb-4 sm:mb-0">
            {pagination && (
              <p className="text-gray-600">
                Showing {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} countries
                {query && (
                  <span className="ml-1">
                    for "<span className="font-medium">{query}</span>"
                  </span>
                )}
              </p>
            )}
          </div>
          
          <SortControls
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
            disabled={isSearching}
          />
        </div>

        {error && (
          <div className="text-center py-12">
            <div className="text-red-600 mb-2">Error loading countries</div>
            <p className="text-gray-500">Please try again later</p>
          </div>
        )}

        {isSearching && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <CountryCardSkeleton key={index} />
            ))}
          </div>
        )}

        {!isSearching && !error && (
          <>
            {countries.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-500 mb-2">No countries found</div>
                <p className="text-gray-400">Try adjusting your search terms or filters</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {countries.map((country) => (
                    <CountryCard key={country.cca3} country={country} />
                  ))}
                </div>
                
                {pagination && pagination.totalPages > 1 && (
                  <Pagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    onPageChange={handlePageChange}
                    hasNext={pagination.hasNext}
                    hasPrev={pagination.hasPrev}
                  />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading search...</p>
        </div>
      </div>
    }>
      <SearchResults />
    </Suspense>
  );
}