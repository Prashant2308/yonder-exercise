'use client';

import { useState, useDeferredValue, useTransition, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { useQuery } from '@tanstack/react-query';

const CONTINENTS = [
  'Africa',
  'Antarctica',
  'Asia',
  'Europe',
  'North America',
  'Oceania',
  'South America'
] as const;

interface SearchBarProps {
  compact?: boolean;
  initialQuery?: string;
  initialContinent?: string;
}

interface Suggestion {
  name: string;
  capital?: string;
  flag?: string;
  region: string;
  cca3: string;
}

export function SearchBar({ compact = false, initialQuery = '', initialContinent = 'all' }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [continent, setContinent] = useState(initialContinent);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isPending, startTransition] = useTransition();

  const deferredQuery = useDeferredValue(query);

  // suggestion fetch
  const { data: suggestionsData } = useQuery({
    queryKey: ['suggestions', deferredQuery, continent],
    queryFn: async () => {
      if (!deferredQuery.trim()) return { suggestions: [] };

      const params = new URLSearchParams({
        q: deferredQuery,
        continent: continent,
        limit: '5'
      });

      const response = await fetch(`/api/countries/suggestions?${params}`);
      if (!response.ok) throw new Error('Failed to fetch suggestions');
      return response.json();
    },
    enabled: deferredQuery.trim().length > 0,
    staleTime: 30000, // 30 seconds
  });

  const suggestions: Suggestion[] = suggestionsData?.suggestions || [];

  const handleSearch = () => {
    if (!query.trim()) return;

    startTransition(() => {
      const params = new URLSearchParams({
        q: query,
        continent: continent,
        page: '1'
      });
      router.push(`/search?${params}`);
      setShowSuggestions(false);
    });
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setQuery(suggestion.name);
    setShowSuggestions(false);

    startTransition(() => {
      const params = new URLSearchParams({
        q: suggestion.name,
        continent: continent,
        page: '1'
      });
      router.push(`/search?${params}`);
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  useEffect(() => {
    if (deferredQuery.trim()) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [deferredQuery]);

  return (
    <div className={`relative ${compact ? 'w-full max-w-md' : 'w-full max-w-2xl'}`}>
      <div className={`flex flex-col sm:flex-row gap-2 ${compact ? 'text-sm' : ''}`}>
        <div className="flex gap-3 w-full">
          <Select value={continent} onValueChange={setContinent}>
            <SelectTrigger className={compact ? "px-3 py-2 text-sm min-w-[140px]" : "px-4 py-3 min-w-[160px]"}>
              <SelectValue placeholder="All Continents" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Continents</SelectItem>
              {CONTINENTS.map((cont) => (
                <SelectItem key={cont} value={cont}>
                  {cont}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="relative flex-1">
            <div className="relative">
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyPress}
                onFocus={() => deferredQuery.trim() && setShowSuggestions(true)}
                placeholder="Search for a country..."
                className={`${compact ? "px-3 py-2 text-sm pr-8" : "px-4 py-3 pr-12"} text-gray-700`}
              />
              <Search className={`absolute right-3 top-1/2 -translate-y-1/2 ${compact ? "h-4 w-4" : "h-5 w-5"} text-gray-400`} />
           {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-50 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
                {suggestions.map((suggestion) => (
                  <div
                    key={suggestion.cca3}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-gray-100"
                  >
                    {suggestion.flag && (
                      <img
                        src={suggestion.flag}
                        alt={`${suggestion.name} flag`}
                        className="w-6 h-4 object-cover rounded"
                      />
                    )}
                    <div>
                      <div className="font-medium">{suggestion.name}</div>
                      {suggestion.capital && (
                        <div className="text-sm text-gray-500">Capital: {suggestion.capital}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            </div>

          
          </div>
        </div>

        <Button
          onClick={handleSearch}
          disabled={!query.trim() || isPending}
          className={`
            bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg
            ${compact ? 'px-4 py-2 text-sm' : 'px-6 py-3'}
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors duration-200
          `}
        >
          {isPending ? 'Searching...' : 'Search'}
        </Button>
      </div>
    </div>
  );
}