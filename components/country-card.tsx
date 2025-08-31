'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Users, DollarSign } from 'lucide-react';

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

interface CountryCardProps {
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(() => {
      router.push(`/country/${country.cca3.toLowerCase()}`);
    });
  };

  const formatPopulation = (population: number) => {
    if (population >= 1000000) {
      return `${(population / 1000000).toFixed(1)}M`;
    } else if (population >= 1000) {
      return `${(population / 1000).toFixed(0)}K`;
    }
    return population.toLocaleString();
  };

  const getCurrencyName = () => {
    if (!country.currencies) return 'N/A';
    const currencyKeys = Object.keys(country.currencies);
    if (currencyKeys.length === 0) return 'N/A';
    return country.currencies[currencyKeys[0]].name;
  };

  return (
    <div 
      onClick={handleClick}
      className={`
        bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer
        transform  border border-gray-200 overflow-hidden
        ${isPending ? 'opacity-50 pointer-events-none' : ''}
      `}
    >
      <div className="relative h-32 bg-gray-100">
        {country.flag ? (
          <img
            src={country.flag}
            alt={`${country.name} flag`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No flag available
          </div>
        )}
        
        <div className="absolute top-2 right-2">
          <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full">
            {country.region}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">
          {country.name}
        </h3>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <span className="line-clamp-1">
              {country.capital || 'No capital'}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <span>{formatPopulation(country.population)}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <span className="line-clamp-1">{getCurrencyName()}</span>
          </div>
        </div>
        
        {country.languages && country.languages.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex flex-wrap gap-1">
              {country.languages.slice(0, 2).map((language, index) => (
                <span 
                  key={index}
                  className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full"
                >
                  {language}
                </span>
              ))}
              {country.languages.length > 2 && (
                <span className="bg-gray-50 text-gray-600 text-xs px-2 py-1 rounded-full">
                  +{country.languages.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}