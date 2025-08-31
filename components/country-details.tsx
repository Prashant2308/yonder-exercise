'use client';

import { ArrowLeft, MapPin, Users, Globe, DollarSign, Clock, Map } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
  timezones?: string[];
  borders?: string[];
  area?: number;
  maps?: {
    googleMaps: string;
    openStreetMaps: string;
  };
}

interface CountryDetailsProps {
  country: Country;
}

export function CountryDetails({ country }: CountryDetailsProps) {
  const formatPopulation = (population: number) => {
    return population.toLocaleString();
  };

  const formatArea = (area: number) => {
    return `${area.toLocaleString()} km²`;
  };

  const getCurrencies = () => {
    if (!country.currencies) return [];
    return Object.entries(country.currencies).map(([code, currency]) => ({
      code,
      name: currency.name,
      symbol: currency.symbol
    }));
  };

  const currencies = getCurrencies();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/search" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Link>
            <div className="h-6 w-px bg-gray-300" />
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative h-64 sm:h-80 bg-gradient-to-r from-blue-500 to-purple-600">
            {country.flag && (
              <img
                src={country.flag}
                alt={`${country.name} flag`}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">{country.name}</h1>
              <p className="text-lg opacity-90">{country.officialName}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  {country.region}
                </span>
                {country.subregion && (
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                    {country.subregion}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Basic Info</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900">Capital</div>
                      <div className="text-gray-600">{country.capital || 'No capital'}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900">Population</div>
                      <div className="text-gray-600">{formatPopulation(country.population)}</div>
                    </div>
                  </div>

                  {country.area && (
                    <div className="flex items-start gap-3">
                      <Map className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900">Area</div>
                        <div className="text-gray-600">{formatArea(country.area)}</div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-medium text-gray-900">Region</div>
                      <div className="text-gray-600">
                        {country.region}
                        {country.subregion && ` (${country.subregion})`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-5 w-5 flex items-center justify-center mt-0.5">
                      <div className="w-3 h-3 bg-gray-400 rounded" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Country Codes</div>
                      <div className="text-gray-600">
                        {country.cca2} / {country.cca3}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cultural & Economic</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-2">Languages</div>
                      {country.languages && country.languages.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {country.languages.map((language, index) => (
                            <span 
                              key={index}
                              className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                            >
                              {language}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="text-gray-600">No languages found</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-2">Currencies</div>
                      {currencies.length > 0 ? (
                        <div className="space-y-2">
                          {currencies.map((currency, index) => (
                            <div key={index} className="bg-green-50 text-green-700 px-3 py-2 rounded-lg">
                              <div className="font-medium">{currency.name}</div>
                              <div className="text-sm opacity-80">
                                {currency.code} ({currency.symbol})
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-gray-600">No currency data</div>
                      )}
                    </div>
                  </div>

                  {country.timezones && country.timezones.length > 0 && (
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 mb-2">Timezones</div>
                        <div className="flex flex-wrap gap-2">
                          {country.timezones.slice(0, 3).map((timezone, index) => (
                            <span 
                              key={index}
                              className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm"
                            >
                              {timezone}
                            </span>
                          ))}
                          {country.timezones.length > 3 && (
                            <span className="bg-gray-50 text-gray-600 px-3 py-1 rounded-full text-sm">
                              +{country.timezones.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {country.maps && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Maps</h2>
                <div className="flex flex-wrap gap-4">
                  {country.maps.googleMaps && (
                    <Button asChild variant="outline">
                      <a 
                        href={country.maps.googleMaps} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Map className="h-4 w-4" />
                        View on Google Maps
                      </a>
                    </Button>
                  )}
                  {country.maps.openStreetMaps && (
                    <Button asChild variant="outline">
                      <a 
                        href={country.maps.openStreetMaps} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Map className="h-4 w-4" />
                        View on OpenStreetMap
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}