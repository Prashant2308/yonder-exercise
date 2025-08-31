import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Country, getCountriesCollection } from '@/lib/mongodb';
import { CountryDetails } from '@/components/country-details';
import { CountryDetailsSkeleton } from '@/components/country-details-skeleton';

interface CountryPageProps {
  params: {
    code: string;
  };
}

// Revalidate cache hourly
export const revalidate = 3600;

async function getCountry(code: string): Promise<Country | null> {
  try {
    const collection = await getCountriesCollection();
    
    const country = await collection.findOne<Country>({ 
      $or: [
        { cca2: code.toUpperCase() },
        { cca3: code.toUpperCase() },
        { name: { $regex: `^${code}$`, $options: 'i' } }
      ]
    });

    return country;
  } catch (error) {
    console.error('Error fetching country:', error);
    return null;
  }
}

export async function generateMetadata({ params }: CountryPageProps) {
  const code = params.code;
  const country = await getCountry(code);
  
  if (!country) {
    return {
      title: 'Country Not Found | Country Explorer',
      description: 'The requested country could not be found.'
    };
  }

  return {
    title: `${country.name} | Country Explorer`,
    description: `Info about ${country.name} - population, capital, languages and more`,
    openGraph: {
      title: `${country.name} | Country Explorer`,
      description: `Check out ${country.name} - Capital: ${country.capital || 'N/A'}, Pop: ${country.population?.toLocaleString() || 'N/A'}`,
      images: country.flag ? [{ url: country.flag }] : [],
    },
  };
}

// Pre-generate pages for popular countries
export async function generateStaticParams() {
  try {
    const collection = await getCountriesCollection();
    
    // Get top 50 by population
    const countries = await collection
      .find({}, { projection: { cca3: 1 } })
      .sort({ population: -1 })
      .limit(50)
      .toArray();

    return countries.map((country) => ({
      code: country.cca3.toLowerCase(),
    }));
  } catch (error) {
    console.error('Failed to generate params:', error);
    return [];
  }
}

export default async function CountryPage({ params }: CountryPageProps) {
  const code = params.code;
  const country = await getCountry(code);

  if (!country) {
    notFound();
  }

  // Fix serialization issue with MongoDB ObjectId
  const serializableCountry = {
    name: country.name,
    officialName: country.officialName,
    cca2: country.cca2,
    cca3: country.cca3,
    region: country.region,
    subregion: country.subregion,
    capital: country.capital,
    population: country.population,
    languages: country.languages,
    flag: country.flag,
    currencies: country.currencies,
    timezones: country.timezones,
    borders: country.borders,
    area: country.area,
    maps: country.maps
  };

  return (
    <Suspense fallback={<CountryDetailsSkeleton />}>
      <CountryDetails country={serializableCountry} />
    </Suspense>
  );
}